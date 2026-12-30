const header = document.querySelector('.site-header');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  header.classList.toggle('is-scrolling', current > 12);
  header.classList.toggle('is-hidden', current > lastScroll && current > 180);
  lastScroll = current;
});
