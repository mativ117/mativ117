'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { validateProjects } = require('../scripts/validate-projects.cjs');

function fixture() {
  return {
    projects: [{ id: 'my-project', name: 'Project', category: 'Tool', status: 'try', description: 'A useful project.', alt: 'An illustration.', caption: 'An illustration.', source: 'https://github.com/mativ117/my-project', demo: 'https://mativ117.github.io/my-project/docs/scene/?v=2.0-sequence-1', primaryLabel: 'Ouvrir' }],
    english: { 'my-project': { category: 'Tool', description: 'A useful project.', alt: 'An illustration.', caption: 'An illustration.', primaryLabel: 'Open', demo: 'https://mativ117.github.io/my-project/?lang=en' } },
    statuses: Object.fromEntries(['building', 'try', 'ready'].map(code => [code, { fr: { label: code }, en: { label: code } }]))
  };
}
function validate(f) { return validateProjects(f.projects, f.english, f.statuses); }
function rejected(change) {
  const f = fixture(); change(f);
  assert.throws(() => validate(f));
}
assert.equal(validate(fixture()), true);
for (const url of [
  'javascript:alert(1)', 'http://mativ117.github.io/my-project/',
  'https://mativ117.github.io.evil.test/my-project/',
  'https://mativ117.github.io/my-project/../other-project/',
  'https://mativ117.github.io/my-project/%2e%2e/other-project/',
  'https://mativ117.github.io/my-project/%252e%252e/other-project/',
  'https://mativ117.github.io/my-project/docs%2fother/',
  'https://mativ117.github.io/my-project/\\other/',
  'https://mativ117.github.io:444/my-project/',
  'https://mativ117.github.io/other-project/',
  'https://mativ117.github.io/my-project/?redirect=https://example.test',
  'https://mativ117.github.io/my-project/?lang=en&lang=fr',
  'https://mativ117.github.io/my-project/?v=../../private',
  'https://mativ117.github.io/my-project/#unexpected'
]) rejected(f => { f.projects[0].demo = url; });
for (const id of ['../private', 'my-project/other', 'my-project%2fother', 'my project', 'x" onclick="alert(1)']) rejected(f => { f.projects[0].id = id; });
rejected(f => { f.projects.push({ ...f.projects[0] }); });
rejected(f => { f.projects[0].source = 'https://github.com/another-owner/my-project'; });
rejected(f => { f.english['my-project'].demo = 'https://example.test/'; });
rejected(f => { f.english['my-project'].status = 'ready'; });
rejected(f => { f.english['my-project'].description = ' '; });
rejected(f => { f.projects[0].status = 'candidate'; });
rejected(f => { f.statuses.extra = { fr: { label: 'extra' }, en: { label: 'extra' } }; });
const credentials = fixture();
credentials.projects[0].source = 'https://private:do-not-print@github.com/mativ117/my-project';
assert.throws(() => validate(credentials), error => !error.message.includes('do-not-print') && !error.message.includes('private:'));

// Exercise the real multilingual catalogue as well as hostile fixtures.
const root = path.join(__dirname, '..', 'docs');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'projects.js'), 'utf8'), context);
validateProjects(context.window.projects, JSON.parse(fs.readFileSync(path.join(root, 'projects.en.json'), 'utf8')), JSON.parse(fs.readFileSync(path.join(root, 'statuses.json'), 'utf8')));
console.log('Project safety checks passed: multilingual catalogue, restricted destinations, traversal, status validation and redacted errors.');
