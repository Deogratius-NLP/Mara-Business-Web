const menuButton = document.querySelector('.menu-toggle');
if (menuButton) {
  const menu = document.getElementById(menuButton.getAttribute('aria-controls'));
  const mobile = matchMedia('(max-width: 900px)');
  const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';
  const setOpen = open => menuButton.setAttribute('aria-expanded', String(open));

  menuButton.hidden = false;
  menuButton.addEventListener('click', () => setOpen(!isOpen()));
  menu.addEventListener('click', event => {
    if (mobile.matches && event.target.closest('a')) {
      if (document.activeElement === event.target.closest('a')) menuButton.focus();
      setOpen(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      menuButton.focus();
    }
  });
  mobile.addEventListener('change', () => setOpen(false));
}

const video = document.querySelector('.hero-media video');
const control = document.querySelector('.play');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if (video && control && video.querySelector('source')) {
  control.hidden = false;
  const syncControl = () => { control.textContent = video.paused ? 'Play video' : 'Pause video'; };
  const play = () => video.play().catch(syncControl);
  video.addEventListener('play', syncControl);
  video.addEventListener('pause', syncControl);
  control.addEventListener('click', () => video.paused ? play() : video.pause());
  motion.addEventListener('change', () => motion.matches ? video.pause() : play());
  if (!motion.matches) play();
}
if (!motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.filter(entry => entry.isIntersecting).forEach(entry => {
      entry.target.classList.add('reveal');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.18 });
  const productHeading = document.querySelector('.products-heading');
  if (productHeading && matchMedia('(max-width: 760px)').matches) observer.observe(productHeading);
  const desktopCatalog = matchMedia('(min-width: 761px)').matches;
  document.querySelectorAll('#products .catalog article').forEach((card, index) => {
    card.style.setProperty('--delay', desktopCatalog ? index * 90 + 'ms' : '0ms');
    observer.observe(card);
  });
}
const form = document.querySelector('#quote');
if (form) {
  const product = new URLSearchParams(location.search).get('product');
  const productField = form.elements.namedItem('product');
  if ([...productField.options].some(option => option.value === product)) productField.value = product;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = new FormData(form);
    const labels = {company:'Company',email:'Work email',product:'Product',quantity:'Estimated quantity',destination:'Destination country or port',notes:'Notes'};
    const lines = Object.entries(labels).map(([key, label]) => label + ': ' + fields.get(key).trim());
    const message = ['MARA BUSINESS GROUP — quote request', '', ...lines].join('\n');
    const whatsapp = new URL('https://wa.me/255651728851');
    whatsapp.searchParams.set('text', message);
    window.location.assign(whatsapp.href);
  });
}

const journey = document.querySelector('.journey');
if (journey) {
  const toggle = journey.querySelector('.journey-toggle');
  const syncMotion = () => journey.classList.toggle('is-looping', !motion.matches);
  syncMotion();
  motion.addEventListener('change', syncMotion);
  toggle.addEventListener('click', () => {
    const paused = journey.classList.toggle('is-paused');
    toggle.textContent = paused ? 'Play process' : 'Pause process';
  });
}
