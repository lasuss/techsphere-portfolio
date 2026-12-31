const searchButton = document.querySelector('.search-button');
searchButton?.addEventListener('click', () => {
  const query = window.prompt('Search TechSphere');
  if (query) window.location.hash = `news-${encodeURIComponent(query)}`;
});
