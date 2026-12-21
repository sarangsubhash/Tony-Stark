/* ==================== DATA GROUNDED IN TONY STARK CV ==================== */
const HERO_SLIDES = [
  {
    display: 'IRON MAN',
    tag: 'MK-85',
    badge: 'Profile',
    text: 'Tony Stark — visionary engineer, inventor, and CTO of Stark Industries pioneering clean energy, powered armor, robotics, and intelligent systems from Malibu, California.',
    actionLabel: 'View Full CV',
    actionType: 'cv',
  },
  {
    display: 'REACTOR',
    tag: 'PWR-01',
    badge: 'Innovation',
    text: 'Compact energy-generation technology developed as a high-output clean-power source, driving Stark Industries’ transition toward cleaner energy solutions.',
    actionLabel: 'Inspect Reactor',
    actionType: 'project',
    projectId: 'arc-reactor',
  },
  {
    display: 'LEGION',
    tag: 'AI-OS',
    badge: 'Systems',
    text: 'J.A.R.V.I.S. AI assistance paired with Iron Legion robotic platforms — built for analysis, system control, engineering workflows, and coordinated support.',
    actionLabel: 'Launch J.A.R.V.I.S.',
    actionType: 'jarvis',
  },
];

const PROJECT_DETAILS = {
  'arc-reactor': {
    badge: 'ENERGY // 01',
    title: 'Arc Reactor',
    img: 'assets/project-arc-reactor.png',
    overview:
      'Compact energy-generation technology developed as a high-output power source. Serves as the flagship pillar of Stark’s shift toward cleaner energy and compact power-management engineering.',
    capabilities: [
      'High-output compact energy-generation concept.',
      'Supporting power-management systems designed for sustained loads.',
      'Enables mobile wearable platforms and clean-energy company transition initiatives.',
      'Built at the intersection of applied physics, materials science, and systems testing.',
    ],
    source:
      'CV Section — Selected Projects & Innovations: "Arc Reactor — Compact energy-generation technology developed as a high-output power source." Also referenced in Independent Inventor & Systems Engineer experience.',
  },
  'armor-systems': {
    badge: 'ARMOR // 02',
    title: 'Iron Man Armor Systems',
    img: 'assets/project-armor-bay.png',
    overview:
      'A series of integrated wearable engineering platforms combining propulsion, materials science, sensors, and computing. Represents iterative, hands-on mechanical design and rapid prototyping.',
    capabilities: [
      'Integrated flight, protection, and onboard computing architectures.',
      'Cross-disciplinary fusion of mechanical engineering and applied physics.',
      'Iterative testing cycles under demanding operational conditions.',
      'Human-computer interaction interfaces connecting pilot intent to system response.',
    ],
    source:
      'CV Section — Selected Projects & Innovations: "Iron Man Armor Systems — A series of integrated wearable engineering platforms combining propulsion, materials science, sensors, and computing."',
  },
  jarvis: {
    badge: 'AI & OS // 03',
    title: 'J.A.R.V.I.S.',
    img: 'assets/project-jarvis.png',
    overview:
      'An advanced AI assistant designed to support analysis, system control, and engineering workflows. Bridges human-computer interaction with real-time prototyping and multi-system coordination.',
    capabilities: [
      'AI-assisted analysis and diagnostic feedback during engineering workflows.',
      'Centralized system control across armor, lab, and robotics platforms.',
      'Advanced computing interfaces built for rapid decision-making.',
      'Core proof point for software and intelligent systems expertise.',
    ],
    source:
      'CV Section — Selected Projects & Innovations: "J.A.R.V.I.S. — An advanced AI assistant designed to support analysis, system control, and engineering workflows."',
  },
  'iron-legion': {
    badge: 'ROBOTICS // 04',
    title: 'Iron Legion',
    img: 'assets/project-iron-legion.png',
    overview:
      'Robotic platforms developed for coordinated support and specialized operations. Demonstrates scalable automation extending beyond a single wearable platform.',
    capabilities: [
      'Coordinated autonomous robotic support architecture.',
      'Specialized operational configurations built from shared engineering foundations.',
      'Integrated with AI-assisted telemetry and command systems.',
      'Exemplifies systems integration, testing, and robotics automation.',
    ],
    source:
      'CV Section — Selected Projects & Innovations: "Iron Legion — Robotic platforms developed for coordinated support and specialized operations."',
  },
};

const STRENGTH_NOTES = {
  'Strategic leadership':
    'Directing global R&D teams and pivoting Stark Industries toward clean energy and advanced engineering platforms.',
  'Creative problem-solving':
    'Approaching complex physics, energy, and mechanical constraints with inventive first-principles solutions.',
  'Rapid prototyping':
    'Turning ambitious concepts into testable hardware and software iterations at high speed.',
  'Technical communication':
    'Aligning engineers, scientists, and technical specialists around clear architectural goals.',
  'Innovation under pressure':
    'Maintaining precision, composure, and inventive momentum during high-stakes engineering challenges.',
  'Cross-disciplinary collaboration':
    'Integrating mechanical design, applied physics, clean energy, robotics, and AI across multidisciplinary teams.',
};

const EVOLUTION_STAGES = [
  {
    badge: 'STAGE 01 / 04',
    title: 'Rapid Mechanical Prototyping',
    desc: 'First-principles fabrication integrating compact power delivery, protective plating, and hands-on structural iteration.',
    propulsion: 45,
    power: 60,
    compute: 35,
  },
  {
    badge: 'STAGE 02 / 04',
    title: 'Stabilized Flight Platform',
    desc: 'Refined propulsion integration, balanced energy distribution, and streamlined structural materials for agile mobility.',
    propulsion: 76,
    power: 72,
    compute: 64,
  },
  {
    badge: 'STAGE 03 / 04',
    title: 'Integrated Sensors & Computing',
    desc: 'Deep human-computer interaction, AI-assisted analysis, and advanced onboard telemetry across wearable systems.',
    propulsion: 88,
    power: 86,
    compute: 92,
  },
  {
    badge: 'STAGE 04 / 04',
    title: 'Coordinated Platform Ecosystem',
    desc: 'Seamless orchestration spanning powered armor, clean-power architecture, J.A.R.V.I.S. control, and Iron Legion robotics.',
    propulsion: 96,
    power: 98,
    compute: 98,
  },
];

const REACTOR_MODES = {
  standby: { code: 'ARC // MK-CLEAN', concept: 'Clean Power', output: '32%', stability: '99.9%' },
  flight: { code: 'ARC // PROPULSION', concept: 'Flight Load', output: '74%', stability: '99.4%' },
  overdrive: { code: 'ARC // MAX DEMO', concept: 'Peak Output', output: '98%', stability: '96.8%' },
};

/* ==================== HERO CAROUSEL & PARALLAX ==================== */
let currentSlide = 0;
let heroTimer = null;

const heroFrame = document.getElementById('heroFrame');
const heroBgLayer = document.getElementById('heroBgLayer');
const heroTitleBack = document.getElementById('heroTitleBack');
const heroTitleFront = document.getElementById('heroTitleFront');
const heroSubjectLayer = document.getElementById('heroSubjectLayer');
const heroDisplayBack = document.getElementById('heroDisplayBack');
const heroDisplayFront = document.getElementById('heroDisplayFront');
const heroTag = document.getElementById('heroTag');
const heroMiniBadge = document.getElementById('heroMiniBadge');
const heroInfoText = document.getElementById('heroInfoText');
const heroPrimaryAction = document.getElementById('heroPrimaryAction');
const bgSlides = document.querySelectorAll('.hero-bg-img');
const subjectSlides = document.querySelectorAll('.hero-subject-img');
const indicatorSegs = document.querySelectorAll('.indicator-seg');

function setHeroSlide(index) {
  currentSlide = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
  const slide = HERO_SLIDES[currentSlide];

  heroDisplayBack.classList.add('switching');
  heroDisplayFront.classList.add('switching');

  setTimeout(() => {
    heroDisplayBack.textContent = slide.display;
    heroDisplayFront.textContent = slide.display;
    heroTag.textContent = slide.tag;
    heroMiniBadge.textContent = slide.badge;
    heroInfoText.textContent = slide.text;
    heroPrimaryAction.textContent = slide.actionLabel;
    heroDisplayBack.classList.remove('switching');
    heroDisplayFront.classList.remove('switching');
  }, 190);

  bgSlides.forEach((img, i) => img.classList.toggle('active', i === currentSlide));
  subjectSlides.forEach((img, i) => img.classList.toggle('active', i === currentSlide));
  indicatorSegs.forEach((seg, i) => seg.classList.toggle('active', i === currentSlide));
}

function startHeroAutoplay() {
  stopHeroAutoplay();
  heroTimer = setInterval(() => setHeroSlide(currentSlide + 1), 6500);
}

function stopHeroAutoplay() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

document.getElementById('heroPrevBtn').addEventListener('click', () => {
  setHeroSlide(currentSlide - 1);
  startHeroAutoplay();
});

document.getElementById('heroNextBtn').addEventListener('click', () => {
  setHeroSlide(currentSlide + 1);
  startHeroAutoplay();
});

indicatorSegs.forEach((seg) => {
  seg.addEventListener('click', () => {
    setHeroSlide(Number(seg.dataset.goto));
    startHeroAutoplay();
  });
});

heroPrimaryAction.addEventListener('click', () => {
  const slide = HERO_SLIDES[currentSlide];
  if (slide.actionType === 'cv') openCvModal();
  else if (slide.actionType === 'jarvis') openJarvisModal();
  else if (slide.actionType === 'project') openProjectModal(slide.projectId);
});

heroFrame.addEventListener('mouseenter', stopHeroAutoplay);
heroFrame.addEventListener('mouseleave', startHeroAutoplay);
startHeroAutoplay();

/* 3D Mouse Parallax on Hero Layers */
const cursorGlow = document.querySelector('.cursor-glow');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
    cursorGlow.classList.add('visible');

    if (window.scrollY < window.innerHeight) {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      heroBgLayer.style.transform = `translate3d(${nx * -18}px, ${ny * -14}px, 0)`;
      heroTitleBack.style.transform = `translate3d(${nx * -26}px, ${ny * -12}px, 0)`;
      heroSubjectLayer.style.transform = `translate3d(${nx * 16}px, ${ny * 8}px, 0)`;
      heroTitleFront.style.transform = `translate3d(${nx * -10}px, ${ny * -6}px, 0)`;
    }
  });
}

/* ==================== NAVBAR & SCROLL STATE ==================== */
const siteHeader = document.getElementById('siteHeader');
const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  const expanded = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(expanded));
});

navAnchors.forEach((a) => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('scrolled', window.scrollY > 56);

  let activeId = 'home';
  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 160 && rect.bottom >= 160) {
      activeId = sec.id;
    }
  });
  navAnchors.forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
  });
});

/* ==================== SCROLL REVEAL ==================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

/* ==================== ABOUT: STRENGTHS & REACTOR ==================== */
const strengthDetail = document.getElementById('strengthDetail');
document.querySelectorAll('.strength-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.strength-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    strengthDetail.textContent = STRENGTH_NOTES[chip.dataset.strength] || '';
  });
});

const reactorPanel = document.getElementById('reactorPanel');
const reactorCode = document.getElementById('reactorCode');
const metricConcept = document.getElementById('metricConcept');
const metricOutput = document.getElementById('metricOutput');
const metricStability = document.getElementById('metricStability');

document.querySelectorAll('.mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.reactorMode;
    const info = REACTOR_MODES[mode];
    reactorPanel.dataset.mode = mode;
    reactorCode.textContent = info.code;
    metricConcept.textContent = info.concept;
    metricOutput.textContent = info.output;
    metricStability.textContent = info.stability;
    document.querySelectorAll('.mode-btn').forEach((b) => b.classList.toggle('active', b === btn));
  });
});

/* ==================== PROJECTS FILTER & SKILLS LINKING ==================== */
const projectCards = document.querySelectorAll('.project-card');
const filterBtns = document.querySelectorAll('.filter-btn');
const activeSkillBanner = document.getElementById('activeSkillBanner');
const activeSkillName = document.getElementById('activeSkillName');

function clearSkillFilter() {
  activeSkillBanner.hidden = true;
  projectCards.forEach((card) => card.classList.remove('dimmed'));
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    clearSkillFilter();
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
    projectCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden-card', !show);
    });
  });
});

document.querySelectorAll('.skill-row').forEach((row) => {
  row.addEventListener('click', () => {
    const key = row.dataset.skillKey;
    const label = row.dataset.skillLabel;
    filterBtns.forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));
    projectCards.forEach((card) => {
      card.classList.remove('hidden-card');
      const skills = (card.dataset.skills || '').split(',');
      card.classList.toggle('dimmed', !skills.includes(key));
    });
    activeSkillName.textContent = label;
    activeSkillBanner.hidden = false;
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  });
});

document.getElementById('clearSkillFilter').addEventListener('click', clearSkillFilter);

/* Armor Concept Evolution Tabs */
const evoStageBadge = document.getElementById('evoStageBadge');
const evoTitle = document.getElementById('evoTitle');
const evoDesc = document.getElementById('evoDesc');
const barPropulsion = document.getElementById('barPropulsion');
const barPower = document.getElementById('barPower');
const barCompute = document.getElementById('barCompute');

document.querySelectorAll('.evo-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const stage = EVOLUTION_STAGES[Number(tab.dataset.evo)];
    document.querySelectorAll('.evo-tab').forEach((t) => t.classList.toggle('active', t === tab));
    evoStageBadge.textContent = stage.badge;
    evoTitle.textContent = stage.title;
    evoDesc.textContent = stage.desc;
    barPropulsion.style.width = `${stage.propulsion}%`;
    barPower.style.width = `${stage.power}%`;
    barCompute.style.width = `${stage.compute}%`;
  });
});

/* ==================== PROJECT BLUEPRINT MODAL ==================== */
const projectModal = document.getElementById('projectModal');
const modalProjectImg = document.getElementById('modalProjectImg');
const modalProjectBadge = document.getElementById('modalProjectBadge');
const modalProjectTitle = document.getElementById('modalProjectTitle');
const modalTabPanel = document.getElementById('modalTabPanel');
let activeProjectId = null;

function renderModalTab(tab) {
  const data = PROJECT_DETAILS[activeProjectId];
  if (!data) return;

  if (tab === 'overview') {
    modalTabPanel.innerHTML = `<p>${data.overview}</p>`;
  } else if (tab === 'architecture') {
    modalTabPanel.innerHTML = `<ul>${data.capabilities.map((c) => `<li>${c}</li>`).join('')}</ul>`;
  } else {
    modalTabPanel.innerHTML = `<p>${data.source}</p>`;
  }
}

function openProjectModal(projectId) {
  const data = PROJECT_DETAILS[projectId];
  if (!data) return;
  activeProjectId = projectId;
  modalProjectImg.src = data.img;
  modalProjectImg.alt = data.title;
  modalProjectBadge.textContent = data.badge;
  modalProjectTitle.textContent = data.title;
  document.querySelectorAll('.modal-tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  renderModalTab('overview');
  projectModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('[data-open-project]').forEach((btn) => {
  btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
});

document.querySelectorAll('.modal-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.modal-tab').forEach((t) => t.classList.toggle('active', t === tab));
    renderModalTab(tab.dataset.mtab);
  });
});

document.getElementById('closeProjectModal').addEventListener('click', () => {
  projectModal.hidden = true;
  document.body.style.overflow = '';
});

/* ==================== J.A.R.V.I.S. CONSOLE MODAL ==================== */
const jarvisModal = document.getElementById('jarvisModal');
const jarvisLog = document.getElementById('jarvisLog');
const jarvisForm = document.getElementById('jarvisForm');
const jarvisInput = document.getElementById('jarvisInput');
let jarvisBooted = false;

function appendJarvisMsg(text, role = 'bot') {
  const div = document.createElement('div');
  div.className = `j-msg ${role === 'bot' ? 'j-msg-bot' : 'j-msg-user'}`;
  div.textContent = text;
  jarvisLog.appendChild(div);
  jarvisLog.scrollTop = jarvisLog.scrollHeight;
}

function getJarvisReply(raw) {
  const q = raw.trim().toLowerCase();
  if (!q) return 'At your service, sir. Try asking about projects, experience, skills, education, or type "help".';
  if (q === 'clear') {
    jarvisLog.innerHTML = '';
    return 'Console buffer cleared. How may I assist you next?';
  }
  if (q.includes('help')) {
    return 'Available topics: projects, experience, skills, education, strengths, arc reactor, armor, jarvis, iron legion, location, cv, clear.';
  }
  if (q.includes('arc') || q.includes('reactor') || q.includes('energy')) {
    return 'Arc Reactor: Compact energy-generation technology developed as a high-output power source, supporting Mr. Stark’s transition toward cleaner energy and mobile platforms.';
  }
  if (q.includes('armor') || q.includes('iron man') || q.includes('suit')) {
    return 'Iron Man Armor Systems: A series of integrated wearable engineering platforms combining propulsion, materials science, sensors, and onboard computing.';
  }
  if (q.includes('legion') || q.includes('robot')) {
    return 'Iron Legion: Robotic platforms developed for coordinated support and specialized operations.';
  }
  if (q.includes('jarvis') || q.includes('who are you')) {
    return 'I am J.A.R.V.I.S. — an AI assistant designed to support analysis, system control, and engineering workflows. This interactive terminal runs strictly on Mr. Stark’s CV data.';
  }
  if (q.includes('project') || q.includes('innovation')) {
    return 'Selected Projects & Innovations:\n• Arc Reactor\n• Iron Man Armor Systems\n• J.A.R.V.I.S.\n• Iron Legion';
  }
  if (q.includes('experience') || q.includes('work') || q.includes('stark industries')) {
    return 'Experience:\n1. Founder & CTO — Stark Industries (Malibu / New York • Various years): Directed R&D, led multidisciplinary teams, and advanced cleaner energy solutions.\n2. Independent Inventor & Systems Engineer: Built powered-armor systems, compact energy concepts, robotics, and J.A.R.V.I.S.';
  }
  if (q.includes('skill') || q.includes('tech')) {
    return 'Engineering & Science: Mechanical design & prototyping, Applied physics & materials science, Energy systems & power management, Systems integration & testing.\nSoftware & Intelligent Systems: AI concepts, Human-computer interaction, Robotics & automation, Advanced computing interfaces.';
  }
  if (q.includes('edu') || q.includes('mit') || q.includes('school')) {
    return 'Education: Massachusetts Institute of Technology (MIT) — Engineering studies. (Fictional character profile; specific degree details are not stated here.)';
  }
  if (q.includes('strength')) {
    return 'Notable Strengths: Strategic leadership • Creative problem-solving • Rapid prototyping • Technical communication • Innovation under pressure • Cross-disciplinary collaboration.';
  }
  if (q.includes('location') || q.includes('where') || q.includes('malibu')) {
    return 'Location: Malibu, California | Nationality: American.';
  }
  if (q.includes('cv') || q.includes('resume')) {
    openCvModal();
    return 'Opening the print-ready CV dossier for you now.';
  }
  return `Query "${raw}" logged. I can brief you on Mr. Stark's projects, experience, skills, education, strengths, or open his printable CV. Type "help" for the full command list.`;
}

function openJarvisModal() {
  jarvisModal.hidden = false;
  document.body.style.overflow = 'hidden';
  if (!jarvisBooted) {
    jarvisBooted = true;
    appendJarvisMsg('J.A.R.V.I.S. online. Good day — ask me anything about Tony Stark’s CV, innovations, experience, or technical capabilities.');
  }
  setTimeout(() => jarvisInput.focus(), 80);
}

document.getElementById('openJarvisBtn').addEventListener('click', openJarvisModal);
document.getElementById('openJarvisBtn2').addEventListener('click', openJarvisModal);
document.getElementById('closeJarvisModal').addEventListener('click', () => {
  jarvisModal.hidden = true;
  document.body.style.overflow = '';
});

document.querySelectorAll('.j-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const cmd = chip.dataset.cmd;
    appendJarvisMsg(cmd, 'user');
    setTimeout(() => appendJarvisMsg(getJarvisReply(cmd), 'bot'), 180);
  });
});

jarvisForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = jarvisInput.value.trim();
  if (!value) return;
  appendJarvisMsg(value, 'user');
  jarvisInput.value = '';
  setTimeout(() => appendJarvisMsg(getJarvisReply(value), 'bot'), 180);
});

/* ==================== PRINTABLE CV MODAL ==================== */
const cvModal = document.getElementById('cvModal');

function openCvModal() {
  jarvisModal.hidden = true;
  cvModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

document.getElementById('openCvBtn').addEventListener('click', openCvModal);
document.getElementById('closeCvModal').addEventListener('click', () => {
  cvModal.hidden = true;
  document.body.style.overflow = '';
});
document.getElementById('printCvBtn').addEventListener('click', () => window.print());

/* ==================== MODAL BACKDROP & KEYBOARD SHORTCUTS ==================== */
[projectModal, jarvisModal, cvModal].forEach((backdrop) => {
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      backdrop.hidden = true;
      document.body.style.overflow = '';
    }
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    projectModal.hidden = true;
    jarvisModal.hidden = true;
    cvModal.hidden = true;
    document.body.style.overflow = '';
  }
  const tag = document.activeElement?.tagName;
  if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
    e.preventDefault();
    openJarvisModal();
  }
  if (e.key === 'ArrowRight' && window.scrollY < window.innerHeight && projectModal.hidden && jarvisModal.hidden && cvModal.hidden) {
    setHeroSlide(currentSlide + 1);
  }
  if (e.key === 'ArrowLeft' && window.scrollY < window.innerHeight && projectModal.hidden && jarvisModal.hidden && cvModal.hidden) {
    setHeroSlide(currentSlide - 1);
  }
});

/* ==================== CONTACT FORM (DEMO VALIDATION) ==================== */
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const message = document.getElementById('senderMessage').value.trim();

  if (!name || !email || !email.includes('@') || !message) {
    formFeedback.textContent = 'Please complete your name, a valid email address, and briefing summary.';
    formFeedback.classList.add('error');
    return;
  }

  formFeedback.classList.remove('error');
  formFeedback.textContent = `Demo transmission logged for ${name} — routed to Stark Industries R&D briefing queue.`;
  contactForm.reset();
});
