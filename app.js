const imagePath = (name) => 'assets/' + name + '.jpg';
const currency = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  currencyDisplay: 'code',
});

const filters = document.querySelector('#filtros');
const menu = document.querySelector('#platillos');
const status = document.querySelector('#menu-estado');
const categories = Object.entries({ todos: 'Todos', ...cafeData.categories });

function makeText(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

function makeDish(dish) {
  const card = document.createElement('article');
  card.className = 'dish';
  const photo = new Image(356, 265);
  photo.src = imagePath(dish.image);
  photo.alt = '';
  photo.loading = 'lazy';
  photo.decoding = 'async';
  const content = document.createElement('div');
  content.className = 'dish-content';
  content.append(
    makeText('p', 'dish-category', cafeData.categories[dish.category]),
    makeText('h3', 'dish-name', dish.name),
    makeText('p', 'dish-description', dish.description)
  );
  if (Number.isFinite(dish.price)) {
    content.append(makeText('p', 'dish-price', currency.format(dish.price)));
  }
  card.append(photo, content);
  return card;
}

function showMenu(category) {
  const dishes = category === 'todos'
    ? cafeData.menu
    : cafeData.menu.filter((dish) => dish.category === category);
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.value === category));
  }
  menu.dataset.filtered = String(category !== 'todos');
  menu.replaceChildren(...dishes.map(makeDish));
  status.textContent = dishes.length + (dishes.length === 1 ? ' producto' : ' productos');
}

for (const [category, label] of categories) {
  const button = makeText('button', 'filter', label);
  button.type = 'button';
  button.value = category;
  button.setAttribute('aria-controls', 'platillos');
  button.addEventListener('click', () => showMenu(category));
  filters.append(button);
}
showMenu('todos');

const nav = document.querySelector('#navegacion');
const navToggle = document.querySelector('.nav-toggle');

function toggleNav(open) {
  nav.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
}

navToggle.addEventListener('click', () => toggleNav(!nav.classList.contains('open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) toggleNav(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false);
    navToggle.focus();
  }
});
matchMedia('(min-width: 930px)').addEventListener('change', () => toggleNav(false));

const gallery = document.querySelector('#fotos');
const lightbox = document.querySelector('#visor');
const fullPhoto = lightbox.querySelector('img');
const caption = lightbox.querySelector('figcaption');
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + cafeData.gallery.length) % cafeData.gallery.length;
  const photo = cafeData.gallery[currentPhoto];
  fullPhoto.src = imagePath(photo.image);
  fullPhoto.alt = photo.caption;
  caption.textContent = photo.caption;
}

for (const [index, photo] of cafeData.gallery.entries()) {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Ampliar imagen: ' + photo.caption);
  const image = new Image(356, 265);
  image.src = imagePath(photo.image);
  image.alt = photo.caption;
  image.loading = 'lazy';
  image.decoding = 'async';
  button.append(image);
  button.insertAdjacentHTML('beforeend', '<svg aria-hidden="true"><use href="#i-plus"/></svg>');
  button.addEventListener('click', () => {
    showPhoto(index);
    lightbox.showModal();
    lightbox.querySelector('[data-close]').focus();
  });
  gallery.append(button);
}

lightbox.querySelector('[data-close]').addEventListener('click', () => lightbox.close());
lightbox.querySelector('[data-prev]').addEventListener('click', () => showPhoto(currentPhoto - 1));
lightbox.querySelector('[data-next]').addEventListener('click', () => showPhoto(currentPhoto + 1));
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});
lightbox.addEventListener('click', (event) => {
  if (event.target !== lightbox) return;
  const bounds = lightbox.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
});

if (cafeData.hours.length) {
  const hours = document.querySelector('#horarios p');
  hours.replaceChildren();
  for (const line of cafeData.hours) {
    const row = makeText('span', 'hour-row', line);
    hours.append(row, document.createElement('br'));
  }
}

if (cafeData.socials.length) {
  const socials = document.querySelector('#redes');
  const list = socials.querySelector('ul');
  for (const profile of cafeData.socials) {
    const item = document.createElement('li');
    const link = makeText('a', 'social-link', profile.name);
    link.href = profile.url;
    link.target = '_blank';
    link.rel = 'noopener';
    item.append(link);
    list.append(item);
  }
  socials.hidden = false;
}

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('pending');
      observer.unobserve(entry.target);
    }
  });
  for (const section of document.querySelectorAll('.reveal')) {
    section.classList.add('pending');
    observer.observe(section);
  }
}
