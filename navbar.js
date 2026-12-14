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

async function loadFooter() {
  let mount = document.querySelector('[data-footer]');
  const oldFooter = document.querySelector('footer');

  if (!mount && oldFooter) {
    mount = document.createElement('div');
    oldFooter.before(mount);
  }
  if (!mount) return;

  try {
    const response = await fetch('footer.html');
    if (!response.ok) throw new Error(`Footer request failed: ${response.status}`);
    if (oldFooter) oldFooter.remove();
    mount.outerHTML = await response.text();
    const year = document.querySelector('#year');
    if (year) year.textContent = new Date().getFullYear();
  } catch (error) {
    console.warn('Footer import failed. Use a local server or GitHub Pages to enable HTML partial imports.', error);
  }
}

loadNavbar();
loadFooter();
