const links = [...document.querySelectorAll('nav a[href^="#"]')];
const sections = links.map((link) => document.querySelector(link.hash));
function updateNavigation() {
  const current = sections.findLast((section) => section.getBoundingClientRect().top <= 125) || sections[0];
  for (const link of links) {
    const active = link.hash === `#${current.id}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

history.scrollRestoration = 'manual';
function restoreSection() {
  const section = document.getElementById(location.hash.slice(1)) || sections[0];
  section.scrollIntoView({ behavior: 'instant', block: 'start' });
  updateNavigation();
}
window.addEventListener('popstate', restoreSection);
window.addEventListener('pageshow', () => {
  if (location.hash) restoreSection();
});

document.querySelectorAll('.site-header a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    document.querySelector(link.hash).scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      block: 'start',
    });
  });
});

const imagePreview = document.querySelector('.image-preview');
const previewImage = imagePreview.querySelector('img');

document.querySelectorAll('.figure-button').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    previewImage.src = image.src;
    previewImage.alt = image.alt;
    imagePreview.showModal();
    document.body.classList.add('image-preview-open');
  });
});
imagePreview.addEventListener('click', () => imagePreview.close());
imagePreview.addEventListener('close', () => document.body.classList.remove('image-preview-open'));
