(() => {
  'use strict';
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const progress = document.querySelector('.reading-progress');
  const links = [...document.querySelectorAll('.project-index a')];
  let frame = 0;
  function updateProgress() {
    frame = 0;
    const range = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0})`;
  }
  addEventListener('scroll', () => { if (!frame) frame = requestAnimationFrame(updateProgress); }, { passive: true });
  addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
  let heroVisible = true;
  const updateMotion = () => root.classList.toggle('ambient-paused', document.hidden || !heroVisible);
  document.addEventListener('visibilitychange', updateMotion);
  if ('IntersectionObserver' in window) {
    if (hero) new IntersectionObserver(entries => { heroVisible = entries[0].isIntersecting; updateMotion(); }).observe(hero);
    const visible = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target);
      const current = [...visible].sort((a, b) => Math.abs(a.getBoundingClientRect().top - 100) - Math.abs(b.getBoundingClientRect().top - 100))[0];
      for (const link of links) {
        if (current && link.hash === `#${current.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      }
    }, { rootMargin: '-90px 0px -35% 0px', threshold: 0 });
    document.querySelectorAll('article.project').forEach(project => observer.observe(project));
  }
  updateMotion();
})();
