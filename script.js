const slides = [
  {
    desktop: './images/desktop-image-hero-1.jpg',
    mobile: './images/mobile-image-hero-1.jpg',
    title: 'Discover innovative ways to decorate',
    desc: `We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.`
  },
  {
    desktop: './images/desktop-image-hero-2.jpg',
    mobile: './images/mobile-image-hero-2.jpg',
    title: 'We are available all across the globe',
    desc: `With stores all over the world, it's easy for you to find furniture for your home or place of business. Locally, we’re in most major cities throughout the country. Find the branch nearest you using our store locator. Any questions? Don't hesitate to contact us today.`
  },
  {
    desktop: './images/desktop-image-hero-3.jpg',
    mobile: './images/mobile-image-hero-3.jpg',
    title: 'Manufactured with the best materials',
    desc: `Our modern furniture store provides a high level of quality. Each of our products is crafted with precision and care. Durable materials and timeless designs combine to bring lasting beauty and function to your space.`
  }
];

let currentIndex = 0;
const hero = document.querySelector('.hero');
const title = document.querySelector('.d-head');
const para = document.querySelector('.d-para');
const buttons = document.querySelectorAll('.btn button');

function updateSlide(index) {
  const screenWidth = window.innerWidth;
  const bgImage = screenWidth <= 768 ? slides[index].mobile : slides[index].desktop;
  hero.style.backgroundImage = `url(${bgImage})`;
  title.textContent = slides[index].title;
  para.textContent = slides[index].desc;
}

buttons[0].addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  updateSlide(currentIndex);
});

buttons[1].addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlide(currentIndex);
});

window.addEventListener('resize', () => {
  updateSlide(currentIndex);
});

const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const closeBtn = document.querySelector('.close-btn');

hamburger.addEventListener('click', () => {
  mobileNav.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  mobileNav.style.display = 'none';
});

updateSlide(currentIndex);