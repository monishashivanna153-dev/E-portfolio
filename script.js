/* 
  E-Portfolio Javascript
  Handles typewriter effect, skill rendering & filtering, project modals, navbar sticky & highlight, and contact validation.
*/

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. TYPEWRITER EFFECT ---
  const typewriterElement = document.getElementById('typewriter');
  const phrases = [
    'BTech AIML Student',
    'Machine Learning Enthusiast',
    'Python & Java Developer',
    'Problem Solver & Tech Explorer'
  ];
  let phraseIndex = 0;
  let characterIndex = 0;
  let isDeleting = false;
  let delay = 120; // Typing speed

  function type() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
      typewriterElement.textContent = currentPhrase.substring(0, characterIndex - 1);
      characterIndex--;
      delay = 60; // Deleting speed
    } else {
      typewriterElement.textContent = currentPhrase.substring(0, characterIndex + 1);
      characterIndex++;
      delay = 120; // Regular typing speed
    }

    if (!isDeleting && characterIndex === currentPhrase.length) {
      isDeleting = true;
      delay = 1800; // Pause at full phrase
    } else if (isDeleting && characterIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 500; // Pause before typing next phrase
    }

    setTimeout(type, delay);
  }
  
  if (typewriterElement) {
    type();
  }


  // --- 2. DYNAMIC SKILLS RENDERING ---
  const skillsData = [
    // AI & Machine Learning Category
    {
      name: 'Python Programming',
      category: 'engineering',
      level: 90,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M12 22v-3m0-8V8m-8 6h16M8 8a4 4 0 1 1 8 0M8 16a4 4 0 1 0 8 0"/></svg>`
    },
    {
      name: 'Machine Learning (Scikit-Learn)',
      category: 'engineering',
      level: 75,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><rect x="3" y="3" width="18" height="18" rx="2" stroke-width="2"/><path d="M9 17v-5M15 17V7M21 17H3"/></svg>`
    },
    {
      name: 'Neural Networks (Keras/TF)',
      category: 'engineering',
      level: 70,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="12" r="3"/><line x1="9" y1="6" x2="15" y2="12"/><line x1="9" y1="18" x2="15" y2="12"/></svg>`
    },
    {
      name: 'Data Structures & Algorithms',
      category: 'engineering',
      level: 80,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M4 6h16M4 12h16M4 18h16M10 6v12M14 6v12"/></svg>`
    },
    
    // Tech & Coding Category
    {
      name: 'C++ & Java Core',
      category: 'tech',
      level: 75,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M16.5 9.4 7.55 4.24a1.79 1.79 0 0 0-2.5 1.55v12.42a1.79 1.79 0 0 0 2.5 1.55L16.5 14.6a1.79 1.79 0 0 0 0-3.2Z"/></svg>`
    },
    {
      name: 'Web Design (HTML/CSS/JS)',
      category: 'tech',
      level: 80,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`
    },
    {
      name: 'Problem Solving & Logic',
      category: 'tech',
      level: 85,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3.02 3.02 0 0 0 0-3.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3.02 3.02 0 0 1 0-3.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2Z"/></svg>`
    },
    
    // Soft & Professional Category
    {
      name: 'Teamwork & Collaboration',
      category: 'soft',
      level: 90,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm14 10v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75"/></svg>`
    },
    {
      name: 'Communication Skills',
      category: 'soft',
      level: 85,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
    },
    {
      name: 'Time Management',
      category: 'soft',
      level: 80,
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`
    }
  ];

  const skillsDisplay = document.getElementById('skills-display');
  const tabButtons = document.querySelectorAll('.tab-btn');

  function renderSkills(category = 'all') {
    if (!skillsDisplay) return;
    
    skillsDisplay.innerHTML = '';
    const filteredSkills = category === 'all' 
      ? skillsData 
      : skillsData.filter(s => s.category === category);
      
    filteredSkills.forEach(skill => {
      const card = document.createElement('div');
      card.className = 'glass-card skill-card';
      card.setAttribute('data-level', skill.level);
      
      card.innerHTML = `
        <div class="skill-icon-wrap">
          ${skill.icon}
        </div>
        <div class="skill-details">
          <h3>${skill.name}</h3>
          <div class="skill-progress-container">
            <div class="skill-progress-bar" style="width: 0%"></div>
          </div>
        </div>
      `;
      
      skillsDisplay.appendChild(card);
    });

    // Animate the progress bars inside the viewport view check
    setTimeout(triggerProgressBarsAnimation, 100);
  }

  function triggerProgressBarsAnimation() {
    const bars = document.querySelectorAll('.skill-progress-bar');
    bars.forEach(bar => {
      const card = bar.closest('.skill-card');
      const targetLevel = card.getAttribute('data-level');
      bar.style.width = `${targetLevel}%`;
    });
  }

  // Handle Tab Switch Filter
  tabButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      tabButtons.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const cat = e.target.getAttribute('data-category');
      renderSkills(cat);
    });
  });

  // Initial Render
  renderSkills();


  // --- 3. INTERACTIVE PROJECT DETAILS MODALS ---
  const projectDetails = {
    stp: {
      title: 'Student Grade Predictor',
      subtitle: 'Machine Learning Regression Model',
      description: `
        <p>A supervised machine learning model designed to analyze and predict student performance based on multiple academic and behavioral inputs. The model uses linear regression and random forest algorithms to identify key factors influencing academic success.</p>
        
        <div class="modal-graphic-placeholder">
          <svg viewBox="0 0 400 150" fill="none" stroke="#3b82f6" stroke-width="1.5" style="width:90%; height:90%;">
            <rect x="10" y="45" width="70" height="60" rx="3" fill="rgba(59,130,246,0.05)"/>
            <text x="45" y="80" fill="#f8fafc" font-size="9" text-anchor="middle" font-family="Outfit">Data Input</text>
            <path d="M80 75h30" stroke-dasharray="3 3"/>
            
            <rect x="110" y="45" width="100" height="60" rx="3" fill="rgba(245,158,11,0.05)" stroke="#f59e0b"/>
            <text x="160" y="75" fill="#f8fafc" font-size="9" text-anchor="middle" font-family="Outfit">Regression Model</text>
            <text x="160" y="88" fill="#f59e0b" font-size="8" text-anchor="middle" font-family="Outfit">(Scikit-Learn)</text>
            <path d="M210 75h30" stroke-dasharray="3 3"/>
            
            <rect x="240" y="45" width="80" height="60" rx="3" fill="rgba(16,185,129,0.05)" stroke="#10b981"/>
            <text x="280" y="80" fill="#f8fafc" font-size="9" text-anchor="middle" font-family="Outfit">Grade Output</text>
          </svg>
        </div>

        <h4>Key Features & Technical Scope:</h4>
        <ul>
          <li><strong>Data Preprocessing:</strong> Handled missing values, standardized numeric features, and encoded categorical variables such as study habits and attendance patterns.</li>
          <li><strong>Model Training:</strong> Compared Linear Regression, Decision Trees, and Random Forest Regressors to find the most accurate model.</li>
          <li><strong>Feature Analysis:</strong> Identified study time and attendance as the most highly correlated indicators of final performance.</li>
          <li><strong>Performance Evaluation:</strong> Achieved an R-squared score of 0.88, indicating high prediction accuracy on unseen test data.</li>
        </ul>
      `
    },
    gis: {
      title: 'Handwritten Digit Recognition',
      subtitle: 'Deep Learning & Computer Vision System',
      description: `
        <p>A computer vision system that classifies handwritten digits (0-9) drawn by users. It uses a Convolutional Neural Network (CNN) trained on the MNIST dataset, integrated into a web interface for real-time predictions.</p>

        <div class="modal-graphic-placeholder">
          <svg viewBox="0 0 400 150" fill="none" stroke="#f59e0b" stroke-width="1.2" style="width:90%; height:90%;">
            <g opacity="0.8">
              <circle cx="100" cy="45" r="5" fill="#3b82f6"/>
              <circle cx="100" cy="75" r="5" fill="#3b82f6"/>
              <circle cx="100" cy="105" r="5" fill="#3b82f6"/>
              <circle cx="200" cy="60" r="5" fill="#f59e0b"/>
              <circle cx="200" cy="90" r="5" fill="#f59e0b"/>
              <circle cx="300" cy="75" r="5" fill="#10b981"/>
              <line x1="105" y1="45" x2="195" y2="60" stroke="#f8fafc" opacity="0.3"/>
              <line x1="105" y1="45" x2="195" y2="90" stroke="#f8fafc" opacity="0.3"/>
              <line x1="105" y1="75" x2="195" y2="60" stroke="#f8fafc" opacity="0.3"/>
              <line x1="105" y1="75" x2="195" y2="90" stroke="#f8fafc" opacity="0.3"/>
              <line x1="105" y1="105" x2="195" y2="60" stroke="#f8fafc" opacity="0.3"/>
              <line x1="105" y1="105" x2="195" y2="90" stroke="#f8fafc" opacity="0.3"/>
              <line x1="205" y1="60" x2="295" y2="75" stroke="#f8fafc" opacity="0.3"/>
              <line x1="205" y1="90" x2="295" y2="75" stroke="#f8fafc" opacity="0.3"/>
            </g>
          </svg>
        </div>

        <h4>Technical Highlights:</h4>
        <ul>
          <li><strong>CNN Architecture:</strong> Designed with convolutional layers, max-pooling layers, and dense fully connected layers using Keras.</li>
          <li><strong>Dataset:</strong> Trained on 60,000 training images from the MNIST database.</li>
          <li><strong>Real-time Canvas:</strong> Built an interactive HTML5 canvas allowing users to draw digits and get predictions in less than 50ms.</li>
          <li><strong>Accuracy:</strong> Achieved a validation accuracy of over 98.2% on testing data.</li>
        </ul>
      `
    },
    portfolio: {
      title: 'Portfolio Website Development',
      subtitle: 'Sleek, Responsive Portfolio Coding & Design',
      description: `
        <p>A personal project detailing the structural design and modern responsive grid aesthetic of this portfolio website. Developed using pure HTML5, CSS3, and JavaScript, the goal was to craft a lightweight page built upon custom design variables and rich micro-interactions.</p>

        <div class="modal-graphic-placeholder">
          <!-- Responsive layout mockup -->
          <svg viewBox="0 0 400 150" fill="none" stroke="#3b82f6" stroke-width="1.5" style="width:90%; height:90%;">
            <!-- Desktop Layout -->
            <rect x="20" y="30" width="160" height="90" rx="4" stroke="#3b82f6"/>
            <rect x="30" y="40" width="40" height="15" rx="1"/>
            <rect x="75" y="40" width="95" height="55" rx="1" stroke-dasharray="2 2"/>
            <line x1="30" y1="65" x2="65" y2="65"/>
            <line x1="30" y1="75" x2="55" y2="75"/>
            
            <!-- Mobile Layout -->
            <rect x="250" y="20" width="55" height="110" rx="6" stroke="#f59e0b"/>
            <circle cx="277" cy="122" r="3" stroke="#f59e0b"/>
            <rect x="258" y="32" width="39" height="80" rx="2" fill="rgba(245,158,11,0.05)" stroke="#f59e0b" stroke-dasharray="1 1"/>
          </svg>
        </div>

        <h4>Aesthetics & Technical Milestones:</h4>
        <ul>
          <li><strong>Glassmorphic Cards:</strong> Leveraged standard CSS backdrop filters and radial transparent gradients to build glass layers reflecting structural elements.</li>
          <li><strong>Modern Design:</strong> Hand-crafted linear background gradients drawing a tech grid layout.</li>
          <li><strong>Vanilla Implementation:</strong> Completed the coding architecture without bulky external libraries, maintaining rapid load times and optimal SEO index weights.</li>
          <li><strong>Adaptive Responsive Breakpoints:</strong> Optimized layout shifts using flexible grid matrices to ensure seamless readability on tablets, laptops, and mobile screens.</li>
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
        <h2>${data.title}</h2>
      </div>
      <div class="modal-body">
        ${data.description}
      </div>
    `;

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
  }

  function closeProjectModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = ''; // Resume background scrolling
  }

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const proj = card.getAttribute('data-project');
      openProjectModal(proj);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  // Click outside modal container closes it
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeProjectModal();
      }
    });
  }

  // Escape key closes modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
    }
  });


  // --- 4. SCROLL HANDLING & NAVIGATION ACTIVE STATES ---
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // Add background tint on scroll down
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Track active section to style the corresponding navbar link
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Matches the centered view area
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

  sections.forEach(sec => {
    sectionObserver.observe(sec);
  });


  // --- 5. MOBILE MENU NAV TOGGLE ---
  const menuToggle = document.getElementById('menu-toggle');
  const navLinksList = document.getElementById('nav-links');

  if (menuToggle && navLinksList) {
    menuToggle.addEventListener('click', () => {
      navLinksList.classList.toggle('active');
      
      // Update menu icon between bars & close mark
      const isActive = navLinksList.classList.contains('active');
      menuToggle.innerHTML = isActive 
        ? `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12"/></svg>`
        : `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
    });

    // Close mobile menu on clicking any navigation link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinksList.classList.remove('active');
        menuToggle.innerHTML = `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
      });
    });
  }


  // --- 6. CONTACT FORM SUBMISSION SIMULATION ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      // Show loading status inside button
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        Sending Message...
        <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="animation: rotate-slow 1s linear infinite;">
          <circle cx="12" cy="12" r="10" stroke-dasharray="4 4"/>
        </svg>
      `;
      
      formStatus.className = 'form-status';
      formStatus.textContent = '';

      // Simulate network request delay
      setTimeout(() => {
        // Mock Success
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        
        formStatus.classList.add('success');
        formStatus.textContent = 'Thank you, Monisha received your message successfully! (Simulated response)';
        
        // Reset form inputs
        contactForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 5000);
        
      }, 1500);
    });
  }


  // --- 7. FOOTER YEAR UPDATE ---
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
