// Mahalakshmi's Digital Universe — interactions and optional Three.js starfield
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Pointer glow
const glow = $('.cursor-glow');
window.addEventListener('pointermove', (event) => {
  if (!reducedMotion && glow) {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }
}, { passive: true });

// Reading progress
const progressLine = $('#progressLine');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressLine.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

// Mobile navigation
const nav = $('#nav');
const menuToggle = $('#menuToggle');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
$$('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Reveal sections when they enter view
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(el => revealObserver.observe(el));

// Highlight active navigation section
const sections = $$('main section[id]');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$('.nav-link').forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => navObserver.observe(section));

// Rotating hero copy
const roleText = $('#roleText');
const roles = ['digital experiences', 'responsive websites', 'useful web tools', 'ideas into interfaces'];
let roleIndex = 0;
if (!reducedMotion) {
  setInterval(() => {
    roleText.animate([{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-5px)' }], { duration: 220, fill: 'forwards' }).onfinish = () => {
      roleIndex = (roleIndex + 1) % roles.length;
      roleText.textContent = roles[roleIndex];
      roleText.animate([{ opacity: 0, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 250, fill: 'forwards' });
    };
  }, 2600);
}

// Skills: interactive orbit modules
const skillData = {
  HTML: { title: 'HTML & CSS', description: 'The foundation of accessible, responsive interfaces — semantic structure, layouts, visual systems, and reusable styling.', tags: ['Responsive UI', 'Flexbox / Grid', 'Accessibility basics'], code: 'MOD_001' },
  CSS: { title: 'CSS & Bootstrap', description: 'Styling interfaces with responsive layouts, spacing systems, reusable components, and mobile-first patterns.', tags: ['Responsive layouts', 'Bootstrap', 'UI consistency'], code: 'MOD_002' },
  JavaScript: { title: 'JavaScript', description: 'Adding behavior to web pages with DOM interactions, input validation, navigation, and small user-focused features.', tags: ['DOM', 'Form validation', 'Interactions'], code: 'MOD_003' },
  Python: { title: 'Python', description: 'Writing clear application logic, including a command-line MCQ quiz with a question bank, grading, and instant feedback.', tags: ['Application logic', 'CLI', 'Problem solving'], code: 'MOD_004' },
  Django: { title: 'Django', description: 'Building data-driven web applications with CRUD workflows, authentication, admin tools, and role-based access.', tags: ['CRUD', 'Authentication', 'Templates'], code: 'MOD_005' },
  MySQL: { title: 'MySQL', description: 'Structuring and managing relational data for a Django study management application.', tags: ['Relational data', 'Queries', 'Data management'], code: 'MOD_006' }
};
const skillTitle = $('#skillTitle'), skillDescription = $('#skillDescription'), skillTags = $('#skillTags');
$$('.orbit-skill').forEach(button => button.addEventListener('click', () => {
  const data = skillData[button.dataset.skill];
  if (!data) return;
  $$('.orbit-skill').forEach(item => item.classList.toggle('selected', item === button));
  skillTitle.textContent = data.title;
  skillDescription.textContent = data.description;
  $('#skillTags').innerHTML = data.tags.map(tag => `<span>${tag}</span>`).join('');
  $('.module-code').textContent = data.code;
}));

// Project filtering
$$('.filter-btn').forEach(button => button.addEventListener('click', () => {
  $$('.filter-btn').forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  $$('.project-card').forEach(card => {
    card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
  });
}));

// Project detail modal
const projects = {
  athletica: { title: 'Athletica Net', type: 'FRONT-END EXPERIENCE', description: 'A responsive athlete-focused website built with HTML, CSS, and JavaScript to showcase projects, skills, and professional experience. Smooth navigation and interactive elements help keep the experience usable across devices.', tags: ['HTML', 'CSS', 'JavaScript'] },
  study: { title: 'Study Management System', type: 'BACK-END APPLICATION', description: 'A Django-based Study Management System for managing clinical studies. Features include CRUD operations, user authentication, an admin interface, role-based access control, Django templates, and MySQL data management. Keep only the features that match your actual implementation.', tags: ['Python', 'Django', 'MySQL', 'CRUD'] },
  quiz: { title: 'MCQ Quiz Application', type: 'CLI APPLICATION', description: 'A Python command-line quiz application with a structured question bank, grading logic, and instant feedback. Designed for straightforward navigation and interaction in the terminal.', tags: ['Python', 'CLI', 'Logic'] },
  wordpress: { title: 'UK Security Websites', type: 'CLIENT WEBSITE BUILD', description: 'Professional business websites built and customized with WordPress and Elementor. Work includes responsive pages, navigation menus, service sections, contact forms, and calls to action. Add individual live URLs only after confirming they are public and shareable.', tags: ['WordPress', 'Elementor', 'Responsive UI'] }
};
const modal = $('#projectModal');
$$('.project-open').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project];
  if (!project) return;
  $('#modalEyebrow').textContent = project.type;
  $('#modalTitle').textContent = project.title;
  $('#modalDescription').textContent = project.description;
  $('#modalTags').innerHTML = project.tags.map(tag => `<span>${tag}</span>`).join('');
  modal.showModal();
  document.body.classList.add('modal-open');
}));
function closeModal() { modal.close(); document.body.classList.remove('modal-open'); }
$('#modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
modal.addEventListener('close', () => document.body.classList.remove('modal-open'));

// A subtle Three.js starfield, with a CSS fallback if Three.js cannot load
(function initSpace() {
  const canvas = $('#starfield');
  if (!canvas || !window.THREE || reducedMotion) return;
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 85;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.setSize(window.innerWidth, window.innerHeight);
    const count = window.innerWidth < 650 ? 650 : 1250;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 190;
      positions[i * 3 + 1] = (Math.random() - .5) * 120;
      positions[i * 3 + 2] = (Math.random() - .5) * 100;
      const cyan = Math.random() > .72;
      colors[i * 3] = cyan ? .45 : .65;
      colors[i * 3 + 1] = cyan ? .95 : .72;
      colors[i * 3 + 2] = cyan ? 1 : 1;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const material = new THREE.PointsMaterial({ size: .23, vertexColors: true, transparent: true, opacity: .8, sizeAttenuation: true });
    const stars = new THREE.Points(geometry, material);
    scene.add(stars);
    let pointerX = 0, pointerY = 0;
    window.addEventListener('pointermove', e => {
      pointerX = (e.clientX / window.innerWidth - .5) * .8;
      pointerY = (e.clientY / window.innerHeight - .5) * .5;
    }, { passive: true });
    const resize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', resize);
    const animate = () => {
      requestAnimationFrame(animate);
      stars.rotation.y += .00025;
      stars.rotation.x += .0001;
      stars.rotation.y += (pointerX * .08 - stars.rotation.y) * .001;
      camera.position.x += (pointerX * 3 - camera.position.x) * .01;
      camera.position.y += (-pointerY * 3 - camera.position.y) * .01;
      renderer.render(scene, camera);
    };
    animate();
  } catch (error) {
    console.info('Starfield disabled; CSS visuals remain active.', error);
  }
})();

// Gentle tilt on the orbital illustration for pointer devices
const stage = $('#universeStage');
if (stage && !reducedMotion && window.matchMedia('(pointer:fine)').matches) {
  stage.addEventListener('pointermove', event => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    stage.style.transform = `rotateY(${x * 4}deg) rotateX(${-y * 3}deg)`;
  });
  stage.addEventListener('pointerleave', () => { stage.style.transform = ''; });
}
