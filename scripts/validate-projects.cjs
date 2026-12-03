'use strict';

const STATUS_CODES = ['building', 'try', 'ready'];
const LANGUAGES = new Set(['fr', 'en', 'nl', 'es', 'zh', 'hi']);
const SLUG = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const REPO = /^[A-Za-z0-9][A-Za-z0-9_.-]*$/;
const TEXT_FIELDS = ['name', 'category', 'description', 'alt', 'caption'];
const TRANSLATED_FIELDS = ['category', 'description', 'alt', 'caption'];
const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string' && value.trim().length > 0;

function fail(where, field) {
  // Never interpolate a supplied URL or value: it may contain a credential.
  throw new Error(`${where}: invalid ${field}`);
}

function checkedURL(value, kind, where) {
  const field = `${kind} URL`;
  if (!text(value) || value !== value.trim() || /[\u0000-\u0020\u007f\\]/.test(value)) fail(where, field);
  const raw = /^https:\/\/([^/?#]+)(\/[^?#]*)?(?:\?[^#]*)?$/.exec(value);
  if (!raw) fail(where, field);
  const rawPath = raw[2] || '/';
  // Reject traversal before URL() can silently normalize it. None of the
  // published destinations needs encoded paths or a doubled path separator.
  if (rawPath.includes('%') || rawPath.includes('//') || rawPath.split('/').some(s => s === '.' || s === '..')) fail(where, field);
  let url;
  try { url = new URL(value); } catch { fail(where, field); }
  if (url.protocol !== 'https:' || url.username || url.password || url.port || url.hash) fail(where, field);
  const segments = url.pathname.split('/').filter(Boolean);
  if (kind === 'source') {
    if (url.hostname !== 'github.com' || segments.length !== 2 || segments[0] !== 'mativ117' || !REPO.test(segments[1]) || url.search) fail(where, field);
    return segments[1];
  }
  if (url.hostname !== 'mativ117.github.io' || !segments.length || segments.some(s => !REPO.test(s))) fail(where, field);
  const seen = new Set();
  for (const [key, val] of url.searchParams) {
    if (seen.has(key)) fail(where, field);
    seen.add(key);
    if (key === 'lang' && LANGUAGES.has(val)) continue;
    if (key === 'v' && /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}$/.test(val)) continue;
    fail(where, field);
  }
  return segments[0];
}

function validateProjects(projects, english, statuses) {
  if (!Array.isArray(projects) || !projects.length) fail('Catalogue', 'project list');
  if (!record(english)) fail('Catalogue', 'English translations');
  if (!record(statuses) || Object.keys(statuses).length !== STATUS_CODES.length || STATUS_CODES.some(code => !own(statuses, code))) fail('Catalogue', 'status catalogue');
  for (const code of STATUS_CODES) {
    for (const lang of ['fr', 'en']) {
      if (!record(statuses[code]) || !record(statuses[code][lang]) || !text(statuses[code][lang].label)) fail('Catalogue', 'status labels');
    }
  }
  const ids = new Set();
  projects.forEach((project, index) => {
    const where = `Project ${index + 1}`;
    if (!record(project) || !text(project.id) || !SLUG.test(project.id) || ids.has(project.id)) fail(where, 'unique project slug');
    ids.add(project.id);
    if (!STATUS_CODES.includes(project.status)) fail(where, 'status code');
    for (const field of TEXT_FIELDS) if (!text(project[field])) fail(where, `French ${field}`);
    const repo = checkedURL(project.source, 'source', where);
    if (!own(english, project.id) || !record(english[project.id])) fail(where, 'English translation');
    const translated = english[project.id];
    for (const field of ['status', 'id', 'source']) if (own(translated, field)) fail(where, `English ${field} override`);
    for (const field of TRANSLATED_FIELDS) if (!text(translated[field])) fail(where, `English ${field}`);
    if (own(translated, 'name') && !text(translated.name)) fail(where, 'English name');
    if (own(project, 'demo')) {
      if (checkedURL(project.demo, 'demo', where) !== repo) fail(where, 'demo repository');
      if (!text(project.primaryLabel) || !text(translated.primaryLabel)) fail(where, 'translated application label');
    }
    if (own(translated, 'demo')) {
      if (!own(project, 'demo') || checkedURL(translated.demo, 'demo', where) !== repo) fail(where, 'English demo repository');
    }
  });
  if (Object.keys(english).length !== ids.size || Object.keys(english).some(id => !ids.has(id))) fail('Catalogue', 'translation project IDs');
  return true;
}

module.exports = { validateProjects };
