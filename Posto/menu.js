const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.getElementById('site-nav');
if (menuButton && siteNav) {
  const setOpen = (open) => {
    siteNav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton.addEventListener('click', () => setOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      menuButton.focus();
    }
  });
  window.matchMedia('(max-width: 850px)').addEventListener('change', () => setOpen(false));
  menuButton.closest('header').classList.add('menu-ready');
}
