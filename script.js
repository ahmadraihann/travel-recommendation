async function loadDestinations() {
  const response = await fetch('data.json?v=2');
  const data = await response.json();
  return data.destinations;
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function renderResults(destinations) {
  const container = document.getElementById('results');
  container.innerHTML = '';
  destinations.forEach(dest => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${dest.image}" alt="${dest.name}" />
      <div class="card-content">
        <h3>${dest.name}</h3>
        <p>${dest.description}</p>
      </div>`;
    container.appendChild(card);
  });
}

async function search() {
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  if (!query) return;
  const destinations = await loadDestinations();
  const matches = destinations.filter(d =>
    d.category.toLowerCase().includes(query) ||
    d.name.toLowerCase().includes(query) ||
    d.description.toLowerCase().includes(query)
  );
  showPage('home');
  renderResults(matches);
}

document.getElementById('search-btn').addEventListener('click', search);
document.getElementById('search-input').addEventListener('keydown', e => { if (e.key === 'Enter') search(); });
document.getElementById('clear-btn').addEventListener('click', () => {
  document.getElementById('search-input').value = '';
  document.getElementById('results').innerHTML = '';
});
document.getElementById('nav-home').addEventListener('click', e => { e.preventDefault(); showPage('home'); });
document.getElementById('nav-about').addEventListener('click', e => { e.preventDefault(); showPage('about'); });
document.getElementById('nav-contact').addEventListener('click', e => { e.preventDefault(); showPage('contact'); });
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('form-status').textContent = 'Thank you! Your message has been sent.';
  e.target.reset();
});
setTimeout(() => { document.querySelectorAll('.card img').forEach(img => { img.onerror = () => { img.src = 'https://picsum.photos/600/400'; }; }); }, 100);
