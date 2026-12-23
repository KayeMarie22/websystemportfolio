const menu = document.getElementById('menu');
const nav = document.getElementById('nav');

menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
});

nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
});

document.getElementById('copy').addEventListener('click', async () => {
  const status = document.getElementById('status');
  try {
    await navigator.clipboard.writeText('kayemarie667@gmail.com');
    status.textContent = 'Email copied';
  } catch {
    status.textContent = 'Could not copy. Please select the email above.';
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
