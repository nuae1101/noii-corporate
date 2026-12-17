(() => {
  const header = document.querySelector('.ed-header');
  const grow = document.querySelector('.ed-grow');
  const frame = document.querySelector('.ed-grow-frame');
  let ticking = false;

  function render() {
    header.classList.toggle('scrolled', scrollY > innerHeight * 0.7);
    if (grow && frame) {
      const range = Math.max(1, grow.offsetHeight - innerHeight);
      const progress = Math.max(0, Math.min(1, -grow.getBoundingClientRect().top / range));
      const easedProgress = progress * progress * (3 - 2 * progress);
      frame.style.setProperty('--grow-progress', easedProgress);
    }
    ticking = false;
  }

  addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(render);
      ticking = true;
    }
  }, { passive: true });
  addEventListener('resize', render);
  render();
})();
