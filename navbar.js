async function loadNavbar() {
  let mount = document.querySelector('[data-navbar]');
  const oldNavbar = document.querySelector('.site-header');

  if (!mount && oldNavbar) {
    mount = document.createElement('div');
    oldNavbar.before(mount);
  }
  if (!mount) return;

  try {
    const response = await fetch('navbar.html');
    if (!response.ok) throw new Error(`Navbar request failed: ${response.status}`);
    if (oldNavbar) oldNavbar.remove();
    mount.outerHTML = await response.text();

    const menu = document.querySelector('.menu');
    const links = document.querySelector('#nav-links');
    if (!menu || !links) return;
    menu.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      menu.setAttribute('aria-expanded', open);
      menu.textContent = open ? 'Close ×' : 'Menu +';
    });
    links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.textContent = 'Menu +';
    }));
  } catch (error) {
    console.warn('Navbar import failed. Use a local server or GitHub Pages to enable HTML partial imports.', error);
  }
}
loadNavbar();
