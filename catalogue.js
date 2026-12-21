async function loadCatalogue() {
  const root = document.getElementById('catalogue');
  try {
    const response = await fetch('products.json', { cache: 'no-store' });
    if (!response.ok) throw new Error('products.json not found');
    const products = await response.json();
    if (!products.length) {
      root.innerHTML = '<div class="empty">В папке Tovar пока нет товаров.</div>';
      return;
    }
    root.replaceChildren(...products.map(createProduct));
  } catch (error) {
    root.innerHTML = '<div class="empty">Не удалось загрузить каталог. Запустите run_local.bat или обновите каталог через build_catalog.py.</div>';
    console.error(error);
  }
}
function createProduct(product) {
  const card = document.createElement('article');
  card.className = 'product';
  const gallery = document.createElement('div');
  gallery.className = 'gallery';
  const hero = document.createElement('img');
  hero.className = 'hero';
  hero.alt = product.name;
  const thumbs = document.createElement('div');
  thumbs.className = 'thumbnails';
  const images = (product.images || []).slice(0, 5);
  if (images.length) {
    hero.src = images[0];
    images.forEach((src, index) => {
      const button = document.createElement('button');
      button.className = 'thumb';
      button.type = 'button';
      button.setAttribute('aria-label', `Фото ${index + 1}`);
      button.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
      const image = document.createElement('img');
      image.src = src; image.alt = '';
      button.append(image);
      button.addEventListener('click', () => {
        hero.src = src;
        thumbs.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', 'false'));
        button.setAttribute('aria-pressed', 'true');
      });
      thumbs.append(button);
    });
  } else {
    hero.alt = 'Изображение отсутствует';
    hero.src = 'placeholder.svg';
  }
  gallery.append(hero, thumbs);
  const info = document.createElement('div');
  info.className = 'product-info';
  const name = document.createElement('h2');
  name.className = 'product-name'; name.textContent = product.name;
  const details = document.createElement('div');
  details.className = 'details'; details.textContent = product.details || '';
  const price = document.createElement('div');
  price.className = 'price';
  const raw = String(product.price ?? '').trim().replace(/[£,\s]/g, '');
  const amount = Number(raw);
  price.textContent = raw && Number.isFinite(amount)
    ? '£' + amount.toLocaleString('en-GB', { minimumFractionDigits: 0, maximumFractionDigits: 2 })
    : '£' + String(product.price ?? '').trim();
  info.append(name, details, price);
  card.append(gallery, info);
  return card;
}
loadCatalogue();
