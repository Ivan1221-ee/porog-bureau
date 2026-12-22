const body = document.body;
const menu = document.querySelector('.menu');
const menuButton = document.querySelector('.menu-button');
const homeButton = document.querySelector('.home-button');
const projectsButton = document.querySelector('.menu-projects');
const catalog = document.querySelector('.catalog');
const openProject = document.querySelector('.open-project');
const project = document.querySelector('.project-scroll');
const neighbors = document.querySelector('.project-neighbors');
const topButton = document.querySelector('.scroll-top');

function setView(view) {
  if (body.dataset.view === view) return;

  const menuOpen = view === 'menu' || view === 'catalog';
  const catalogOpen = view === 'catalog';
  const projectOpen = view === 'project';

  if (projectOpen) project.scrollTop = 0;
  body.dataset.view = view;
  menu.inert = !menuOpen;
  catalog.inert = !catalogOpen;
  project.inert = !projectOpen;
  neighbors.inert = !projectOpen;
  menuButton.setAttribute('aria-expanded', String(menuOpen));
  menuButton.setAttribute('aria-label', menuOpen ? 'Закрыть меню' : 'Открыть меню');
  projectsButton.setAttribute('aria-expanded', String(catalogOpen));
}

menuButton.addEventListener('click', () => {
  const menuOpen = body.dataset.view === 'menu' || body.dataset.view === 'catalog';
  setView(menuOpen ? 'home' : 'menu');
});
homeButton.addEventListener('click', () => setView('home'));
projectsButton.addEventListener('click', () => {
  setView(body.dataset.view === 'catalog' ? 'menu' : 'catalog');
});
openProject.addEventListener('click', () => setView('project'));
topButton.addEventListener('click', () => {
  project.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (body.dataset.view === 'project') setView('catalog');
  else if (body.dataset.view === 'catalog') setView('menu');
  else setView('home');
});
