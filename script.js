const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? '✕' : '☰';
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();

let activeFilter = 'Todas';
const searchInput = document.getElementById('searchInput');
const cards = [...document.querySelectorAll('.publication-card')];
const emptyState = document.getElementById('emptyState');
function updatePublications() {
  const term = searchInput.value.trim().toLocaleLowerCase('es');
  let visible = 0;
  cards.forEach(card => {
    const categoryMatch = activeFilter === 'Todas' || card.dataset.category === activeFilter;
    const textMatch = card.textContent.toLocaleLowerCase('es').includes(term);
    card.hidden = !(categoryMatch && textMatch);
    if (!card.hidden) visible++;
  });
  emptyState.hidden = visible !== 0;
}
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  updatePublications();
}));
searchInput.addEventListener('input', updatePublications);
