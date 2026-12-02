/*
  E-Portfolio JavaScript
  Handles typewriter effect, technical skill rendering & filtering,
  project detail modals, scroll navigation highlight, mobile menu,
  contact form validation, and footer year.
*/

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. TYPEWRITER EFFECT ---
  const typewriterElement = document.getElementById('typewriter');
  const phrases = [
    'AI & Machine Learning Engineering Student',
    'B.Tech AIML @ REVA University',
    'C, Python & SQL Developer',
    'Web & Intelligent Systems Builder'
  ];
  let phraseIndex = 0;
  let characterIndex = 0;
  let isDeleting = false;

  function type() {
    if (!typewriterElement) return;
    const currentPhrase = phrases[phraseIndex];
    let delay = 105;

    if (isDeleting) {
      characterIndex--;
      typewriterElement.textContent = currentPhrase.substring(0, characterIndex);
      delay = 50;
    } else {
      characterIndex++;
      typewriterElement.textContent = currentPhrase.substring(0, characterIndex);
      delay = 105;
    }

    if (!isDeleting && characterIndex === currentPhrase.length) {
      isDeleting = true;
      delay = 1800;
    } else if (isDeleting && characterIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 450;
    }

    setTimeout(type, delay);
  }

  if (typewriterElement) {
    type();
  }

  // --- 2. TECHNICAL SKILLS RENDERING & FILTERING ---
  const skillsData = [
    {
      name: 'C',
      category: 'languages',
      level: 85,
      label: 'Proficient',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M14.5 9.5a3.5 3.5 0 1 0 0 5"/></svg>`
    },
    {
      name: 'Python',
      category: 'languages',
      level: 90,
      label: 'Strong',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><path d="M12 22v-3m0-8V8m-8 6h16M8 8a4 4 0 1 1 8 0M8 16a4 4 0 1 0 8 0"/></svg>`
    },
    {
      name: 'SQL',
      category: 'languages',
      level: 85,
      label: 'Proficient',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>`
    },
    {
      name: 'MySQL',
      category: 'languages',
      level: 82,
      label: 'Proficient',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><path d="M4 6h16M4 12h16M4 18h10"/><circle cx="18" cy="18" r="2.5"/></svg>`
    },
    {
      name: 'HTML',
      category: 'web',
      level: 90,
      label: 'Strong',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><path d="M16 18l6-6-6-6M8 6l-6 6 6 6"/></svg>`
    },
    {
      name: 'CSS',
      category: 'web',
      level: 86,
      label: 'Strong',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`
    },
    {
      name: 'JavaScript',
      category: 'web',
      level: 80,
      label: 'Proficient',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
    },
    {
      name: 'GitHub',
      category: 'web',
      level: 84,
      label: 'Proficient',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`
    },
    {
      name: 'Data Structures & Algorithms',
      category: 'ai',
      level: 80,
      label: 'Core CS',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M12 7.5v4l-5 4.2M12 11.5l5 4.2"/></svg>`
    },
    {
      name: 'AI & Machine Learning',
      category: 'ai',
      level: 78,
      label: 'Focused',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="12" r="3"/><line x1="9" y1="6" x2="15" y2="12"/><line x1="9" y1="18" x2="15" y2="12"/></svg>`
    },
    {
      name: 'Problem Solving & Logic',
      category: 'ai',
      level: 86,
      label: 'Strong',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
    },
    {
      name: 'Teamwork & Communication',
      category: 'ai',
      level: 88,
      label: 'Strong',
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
    }
  ];

  const skillsDisplay = document.getElementById('skills-display');
  const tabButtons = document.querySelectorAll('.tab-btn');

  function triggerProgressBarsAnimation() {
    const bars = document.querySelectorAll('.skill-progress-bar');
    bars.forEach(bar => {
      const card = bar.closest('.skill-card');
      if (!card) return;
      const targetLevel = card.getAttribute('data-level');
      bar.style.width = `${targetLevel}%`;
    });
  }

  function renderSkills(category = 'all') {
    if (!skillsDisplay) return;

    skillsDisplay.innerHTML = '';
    const filteredSkills = category === 'all'
      ? skillsData
      : skillsData.filter(skill => skill.category === category);

    filteredSkills.forEach(skill => {
      const card = document.createElement('div');
      card.className = 'surface-card skill-card';
      card.setAttribute('data-level', skill.level);

      card.innerHTML = `
        <div class="skill-icon-wrap" aria-hidden="true">
          ${skill.icon}
        </div>
        <div class="skill-details">
          <div class="skill-header-row">
            <h3>${skill.name}</h3>
            <span class="skill-level-label">${skill.label}</span>
          </div>
          <div class="skill-progress-container">
            <div class="skill-progress-bar" style="width: 0%"></div>
          </div>
        </div>
      `;

      skillsDisplay.appendChild(card);
    });

    requestAnimationFrame(() => {
      setTimeout(triggerProgressBarsAnimation, 60);
    });
  }

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-category');
      renderSkills(category);
    });
  });

  renderSkills();

  // --- 3. INTERACTIVE PROJECT DETAILS MODALS ---
  const projectDetails = {
    ipl: {
      title: 'IPL Ticket Booking System',
      subtitle: 'Interactive Web & MySQL Reservation Platform',
      description: `
        <p>A full-featured stadium ticket booking interface built to streamline match discovery, stand/seat tier selection, live fare estimation, and reservation confirmation backed by relational database records.</p>

        <div class="modal-graphic-placeholder">
          <svg viewBox="0 0 380 130" fill="none" stroke="#14533c" stroke-width="1.5" style="width:90%; height:90%;">
            <rect x="16" y="34" width="88" height="62" rx="6" fill="rgba(20, 83, 60, 0.08)"/>
            <text x="60" y="69" fill="#13281e" font-size="10" font-weight="600" text-anchor="middle" stroke="none">Match &amp; Stand</text>
            <path d="M104 65h34" stroke-dasharray="3 3"/>
            <rect x="138" y="34" width="104" height="62" rx="6" fill="rgba(46, 139, 103, 0.14)"/>
            <text x="190" y="69" fill="#13281e" font-size="10" font-weight="600" text-anchor="middle" stroke="none">Seat Selection</text>
            <path d="M242 65h34" stroke-dasharray="3 3"/>
            <rect x="276" y="34" width="88" height="62" rx="6" fill="rgba(20, 83, 60, 0.08)"/>
            <text x="320" y="69" fill="#13281e" font-size="10" font-weight="600" text-anchor="middle" stroke="none">E-Ticket Saved</text>
          </svg>
        </div>

        <h4>Key Highlights &amp; Implementation:</h4>
        <ul>
          <li><strong>Interactive UI:</strong> Responsive match schedule cards and dynamic seat tier pricing using HTML, CSS, and JavaScript.</li>
          <li><strong>Relational Database Design:</strong> Structured MySQL tables for matches, stadium stands, users, and ticket bookings.</li>
          <li><strong>Validation &amp; Summary:</strong> Prevents double booking and generates instant confirmation summaries.</li>
        </ul>
      `
    },
    library: {
      title: 'Library Management System',
      subtitle: 'Catalog Inventory & Circulation System',
      description: `
        <p>An organized library administration tool designed to digitize book cataloging, member management, issue/return tracking, and fine calculation using structured SQL queries.</p>

        <div class="modal-graphic-placeholder">
          <svg viewBox="0 0 380 130" fill="none" stroke="#14533c" stroke-width="1.5" style="width:90%; height:90%;">
            <rect x="24" y="30" width="90" height="70" rx="6" fill="rgba(20, 83, 60, 0.08)"/>
            <text x="69" y="69" fill="#13281e" font-size="10" font-weight="600" text-anchor="middle" stroke="none">Book Catalog</text>
            <path d="M114 65h32"/>
            <rect x="146" y="30" width="90" height="70" rx="6" fill="rgba(46, 139, 103, 0.16)"/>
            <text x="191" y="69" fill="#13281e" font-size="10" font-weight="600" text-anchor="middle" stroke="none">MySQL Engine</text>
            <path d="M236 65h32"/>
            <rect x="268" y="30" width="90" height="70" rx="6" fill="rgba(20, 83, 60, 0.08)"/>
            <text x="313" y="69" fill="#13281e" font-size="10" font-weight="600" text-anchor="middle" stroke="none">Issue / Return</text>
          </svg>
        </div>

        <h4>Key Highlights &amp; Implementation:</h4>
        <ul>
          <li><strong>CRUD Operations:</strong> Add, update, search, and remove book records and member profiles seamlessly.</li>
          <li><strong>Transaction Tracking:</strong> Logs borrow dates, return deadlines, and overdue status accurately.</li>
          <li><strong>Normalized SQL Schema:</strong> Built with foreign-key relationships in MySQL for reliable data integrity.</li>
        </ul>
      `
    },
    satquery: {
      title: 'SatQuery AI',
      subtitle: 'AI-Assisted Natural Language Query System',
      description: `
        <p>An intelligent query assistant aimed at making satellite and structured datasets easier to explore by interpreting natural-language questions and returning structured query outputs and clear summaries.</p>

        <div class="modal-graphic-placeholder">
          <svg viewBox="0 0 380 130" fill="none" stroke="#14533c" stroke-width="1.5" style="width:90%; height:90%;">
            <rect x="20" y="34" width="92" height="62" rx="6" fill="rgba(20, 83, 60, 0.08)"/>
            <text x="66" y="69" fill="#13281e" font-size="10" font-weight="600" text-anchor="middle" stroke="none">User Prompt</text>
            <path d="M112 65h30"/>
            <rect x="142" y="30" width="98" height="70" rx="6" fill="rgba(46, 139, 103, 0.16)"/>
            <text x="191" y="63" fill="#13281e" font-size="10" font-weight="700" text-anchor="middle" stroke="none">SatQuery AI</text>
            <text x="191" y="77" fill="#2e8b67" font-size="8.5" text-anchor="middle" stroke="none">(NLP + SQL)</text>
            <path d="M240 65h30"/>
            <rect x="270" y="34" width="90" height="62" rx="6" fill="rgba(20, 83, 60, 0.08)"/>
            <text x="315" y="69" fill="#13281e" font-size="10" font-weight="600" text-anchor="middle" stroke="none">Data Insights</text>
          </svg>
        </div>

        <h4>Key Highlights &amp; Implementation:</h4>
        <ul>
          <li><strong>Natural Language Understanding:</strong> Translates plain-English user intent into structured data queries.</li>
          <li><strong>Python &amp; SQL Pipeline:</strong> Combines Python logic with structured database lookups for fast retrieval.</li>
          <li><strong>Accessible Presentation:</strong> Formats technical telemetry and query responses into readable insights.</li>
        </ul>
      `
    }
  };

  const modalOverlay = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalContentArea = document.getElementById('modal-content-area');
  const projectCards = document.querySelectorAll('.project-card');

  function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data || !modalOverlay || !modalContentArea) return;

    modalContentArea.innerHTML = `
      <div class="modal-header">
        <span class="modal-subtitle">${data.subtitle}</span>
        <h2 id="modal-title">${data.title}</h2>
      </div>
      <div class="modal-body">
        ${data.description}
      </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const proj = card.getAttribute('data-project');
      openProjectModal(proj);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const proj = card.getAttribute('data-project');
        openProjectModal(proj);
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // --- 4. SCROLL HANDLING & NAVIGATION ACTIVE STATES ---
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  const observerOptions = {
    root: null,
    rootMargin: '-28% 0px -60% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(sec => sectionObserver.observe(sec));

  // --- 5. MOBILE MENU NAV TOGGLE ---
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksList = document.getElementById('nav-links');

  function setMenuState(isOpen) {
    if (!menuToggle || !navLinksList) return;
    navLinksList.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.innerHTML = isOpen
      ? `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>`
      : `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
  }

  if (menuToggle && navLinksList) {
    menuToggle.addEventListener('click', () => {
      const nextState = !navLinksList.classList.contains('active');
      setMenuState(nextState);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  // --- 6. CONTACT FORM VALIDATION & SUBMISSION ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  let statusResetTimer = null;

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameVal = contactForm.querySelector('#name').value.trim();
      const emailVal = contactForm.querySelector('#email').value.trim();
      const subjectVal = contactForm.querySelector('#subject').value.trim();
      const messageVal = contactForm.querySelector('#message').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (statusResetTimer) {
        clearTimeout(statusResetTimer);
      }

      if (!nameVal || !emailVal || !subjectVal || !messageVal) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please fill in all fields before sending your message.';
        return;
      }

      if (!emailPattern.test(emailVal)) {
        formStatus.className = 'form-status error';
        formStatus.textContent = 'Please enter a valid email address.';
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;

        formStatus.className = 'form-status success';
        formStatus.textContent = `Thank you, ${nameVal}! Your message has been recorded. You can also reach me directly at monishashivanna153@gmail.com.`;

        contactForm.reset();

        statusResetTimer = setTimeout(() => {
          formStatus.className = 'form-status';
          formStatus.textContent = '';
        }, 6000);
      }, 900);
    });
  }

  // --- 7. FOOTER YEAR UPDATE ---
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
