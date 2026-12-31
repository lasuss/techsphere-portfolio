const routes = {
  home: { title: 'TECHNOLOGY, MADE HUMAN', heading: 'HIGHLIGHTED POSTS', intro: 'A calmer way to keep up with technology.' },
  trending: { title: 'TRENDING', heading: 'WHAT IS MOVING NOW', intro: 'The ideas, devices and conversations shaping the moment.' },
  news: { title: 'NEWS', heading: 'LATEST NEWS', intro: 'Breaking technology news, without the noise.' },
  reviews: { title: 'REVIEWS', heading: 'HONEST REVIEWS', intro: 'Real-world opinions to help you choose better.' },
  tutorials: { title: 'TUTORIALS & TIPS', heading: 'HIGHLIGHTED POSTS', intro: 'Practical ideas, clear steps and useful tools.' },
  community: { title: 'COMMUNITY & FORUM', heading: 'JOIN THE CONVERSATION', intro: 'Ask questions, share discoveries and learn together.' },
  contact: { title: 'CONTACT', heading: 'LET’S TALK TECH', intro: 'Have a question, idea or collaboration in mind?' }
};

const pageTitle = document.querySelector('.page-hero h1');
const featuredTitle = document.querySelector('.featured-section .red-heading');
const featureHeading = document.querySelector('.feature-caption h3');
const featureCopy = document.querySelector('.feature-caption p:last-child');
const allPostTitle = document.querySelector('.all-posts .red-heading');

function routeName() {
  const route = window.location.hash.replace('#', '').split('-')[0];
  return routes[route] ? route : 'tutorials';
}

function applyRoute(route = routeName()) {
  const page = routes[route];
  pageTitle.textContent = page.title;
  featuredTitle.textContent = page.heading;
  featureHeading.textContent = page.intro;
  featureCopy.textContent = 'Explore stories, reviews and guides curated by the TechSphere community.';
  allPostTitle.textContent = route === 'contact' ? 'GET IN TOUCH' : 'ALL POST';
  document.body.dataset.route = route;
  document.querySelectorAll('.main-nav a').forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${route}`));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.hash = link.getAttribute('href').slice(1);
    applyRoute();
  });
});

function openModal(content) {
  const root = document.querySelector('#modal-root');
  root.innerHTML = `<div class="modal-backdrop"><div class="modal" role="dialog" aria-modal="true"><button class="modal-close" aria-label="Close">×</button>${content}</div></div>`;
  root.querySelector('.modal-close').addEventListener('click', closeModal);
  root.querySelector('.modal-backdrop').addEventListener('click', (event) => { if (event.target.classList.contains('modal-backdrop')) closeModal(); });
}

function closeModal() { document.querySelector('#modal-root').innerHTML = ''; }

document.querySelectorAll('.post-card, .side-post, .featured-large').forEach((card) => {
  card.addEventListener('click', () => {
    const heading = card.querySelector('h3')?.textContent || 'TechSphere story';
    const image = card.querySelector('img')?.getAttribute('src') || '';
    openModal(`<img class="modal-image" src="${image}" alt=""><p class="eyebrow">TECHSPHERE / FEATURED</p><h2>${heading}</h2><p>Read the full story, see the key takeaways and join the discussion around this topic.</p><a class="black-button" href="#contact">Discuss this story <span>→</span></a>`);
  });
});

document.querySelector('.login-button')?.addEventListener('click', (event) => {
  event.preventDefault();
  openModal('<p class="eyebrow">TECHSPHERE COMMUNITY</p><h2>Welcome back.</h2><p>Login and community accounts are part of the original WordPress experience. This static demo keeps the interaction ready for a future backend.</p><a class="black-button" href="https://github.com/lasuss/techsphere-portfolio" target="_blank" rel="noreferrer">View the project <span>↗</span></a>');
});

document.querySelector('.search-button')?.addEventListener('click', () => {
  openModal('<p class="eyebrow">SEARCH TECHSPHERE</p><h2>What are you curious about?</h2><input class="search-input" autofocus placeholder="Try “AI”, “coding” or “reviews”"><p class="search-hint">Press Enter to jump to the latest stories.</p>');
  const input = document.querySelector('.search-input');
  input.addEventListener('keydown', (event) => { if (event.key === 'Enter' && input.value.trim()) { closeModal(); window.location.hash = `news-${encodeURIComponent(input.value.trim())}`; applyRoute('news'); } });
});

window.addEventListener('hashchange', () => applyRoute());
applyRoute();
