// === ТВОИ ФОТО ===
const images = [
  '2024-02-29_19-25-55.png',
  '20210209_231220A.jpg',
  'image12.png',
  'imagew.png',
  'IMG_0699.jpg',
  'IMG_8045.jpg',
  'IMG_8421.jpg',
  'IMG_8809.png',
  'liza_ghoul.png',
  'photo_2025-11-24_23-38-28.jpg',
  'photo_2025-11-24_23-38-45.jpg',
  'photo_2025-11-24_23-38-46.jpg',
  'photo_2025-11-24_23-38-47.jpg',
  'photo_2025-11-24_23-38-50.jpg',
  'photo_2025-12-31_21-41-47.jpg',
  'tFSqBnkgLoU.jpg',
  'WhatsApp Image 2022-08-31 at 18.03.40.png',
  'WhatsApp Image 2024-04-11 at 18.01.32.jpeg',
  'WhatsApp Image 2024-04-11 at 18.03.03.jpeg',
  'WhatsApp Image 2024-04-11 at 18.03.54.jpeg',
  'WhatsApp Image 2024-04-11 at 18.04.38.jpeg'
];
// === КОНЕЦ ===

let current = 0;
const img = document.getElementById('slide');

if (!img) {
  console.error("Элемент #slide не найден!");
} else {
  img.src = images[current];
  img.onload = () => console.log("Загружено:", images[current]);
  img.onerror = () => console.error("Не загрузилось:", images[current]);
}

function nextSlide() {
  // Анимация: уход влево + затухание
  img.style.transform = 'translateX(-100%)';
  img.style.opacity = '0';

  setTimeout(() => {
    current = (current + 1) % images.length;
    img.src = images[current];
    // Новое фото появляется справа, потом возвращается в центр
    img.style.transform = 'translateX(100%)';
    img.style.opacity = '0';
    setTimeout(() => {
      img.style.transition = 'transform 0.6s ease-out, opacity 0.6s ease-out';
      img.style.transform = 'translateX(0)';
      img.style.opacity = '1';
    }, 50);
  }, 600); // синхронизировано с длительностью анимации
}

// Меняем фото каждые 4 секунды
setInterval(nextSlide, 2500);

// === ПАДАЮЩИЕ СНЕЖИНКИ ===
function createSnowflake() {
  const snowflake = document.createElement('div');
  snowflake.innerHTML = '❄';
  snowflake.classList.add('snowflake');
  snowflake.style.left = Math.random() * 100 + 'vw';
  snowflake.style.opacity = Math.random() * 0.6 + 0.3;
  snowflake.style.fontSize = (Math.random() * 0.8 + 0.7) + 'rem';
  snowflake.style.animationDuration = (Math.random() * 5 + 5) + 's';
  document.body.appendChild(snowflake);

  setTimeout(() => {
    snowflake.remove();
  }, 10000);
}

const isMobile = /Mobi|Android/i.test(navigator.userAgent);
const snowInterval = isMobile ? 700 : 350;

setInterval(createSnowflake, snowInterval);
