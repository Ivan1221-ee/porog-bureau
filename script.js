const body = document.body;
const menu = document.querySelector('.menu');
const menuButton = document.querySelector('.menu-button');
const homeButton = document.querySelector('.menu-home');
const projectsButton = document.querySelector('.menu-projects');
const subMenu = document.querySelector('.menu-secondary');
const project = document.querySelector('.project-scroll');
const topButton = document.querySelector('.scroll-top');

function updateMenuShade() {
  const darkness = Math.min(project.scrollTop / 240, 1);
  menu.style.setProperty('--shade', 0.7 + 0.3 * darkness);
}

function setView(view) {
  const previous = body.dataset.view;
  if (previous === view) return;

  if (view === 'project') {
    project.scrollTop = 0;
    updateMenuShade();
  }

  body.dataset.view = view;
  const menuOpen = view !== 'home';
  const projectOpen = view === 'project';
  menu.inert = !menuOpen;
  subMenu.inert = !projectOpen;
  project.inert = !projectOpen;
  menuButton.inert = menuOpen;
  menuButton.setAttribute('aria-expanded', String(menuOpen));
  projectsButton.setAttribute('aria-expanded', String(projectOpen));

  if (!projectOpen) {
    menu.style.setProperty('--shade', 0.7);
  }
  if (view === 'home') menuButton.focus({ preventScroll: true });
  if (view === 'menu') projectsButton.focus({ preventScroll: true });
}

menuButton.addEventListener('click', () => setView('menu'));
homeButton.addEventListener('click', () => setView('home'));
projectsButton.addEventListener('click', () => {
  if (body.dataset.view === 'project') {
    project.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    setView('project');
  }
});
project.addEventListener('scroll', () => {
  if (body.dataset.view === 'project') updateMenuShade();
}, { passive: true });

topButton.addEventListener('click', () => {
  project.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    setView(body.dataset.view === 'project' ? 'menu' : 'home');
  }
});
