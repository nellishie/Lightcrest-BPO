document.addEventListener('DOMContentLoaded', () => {
  const updateNavState = () => {
    document.body.classList.toggle('nav-scrolled', window.scrollY > 24);
  };

  updateNavState();
  window.addEventListener('scroll', updateNavState, { passive: true });
});
