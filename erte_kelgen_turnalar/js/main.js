// Вкладкаларды которуу (#about, #characters, #quiz)
function showTab() {
  const id = (location.hash || '#about').slice(1);
  const name = ['about', 'characters', 'quiz'].includes(id) ? id : 'about';
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === name));
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('active', a.dataset.tab === name));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', showTab);
showTab();
