document.addEventListener('DOMContentLoaded', () => {
  const dynamicTextEl = document.getElementById('dynamicText');
  const skillsGrid = document.getElementById('skillsGrid');
  const projectsGrid = document.getElementById('projectsGrid');
  const impactCounterSpan = document.getElementById('impactCounter');
  const incrementBtn = document.getElementById('incrementCounter');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const navbar = document.querySelector('.navbar');

  const roles = [
    'Web Applications',
    'Full-Stack Solutions',
    'Interactive Experiences',
    'JavaScript Mastery',
    'Responsive Interfaces',
    'Modern Web Apps'
  ];

  const skillsData = [
    { name: 'JavaScript (ES6+)', icon: 'fab fa-js', color: '#f7df1e' },
    { name: 'React.js', icon: 'fab fa-react', color: '#61dafb' },
    { name: 'Node.js', icon: 'fab fa-node-js', color: '#339933' },
    { name: 'Spring Boot', icon: 'fas fa-leaf', color: '#6db33f' },
    { name: 'Angular', icon: 'fab fa-angular', color: '#dd0031' },
    { name: 'Docker', icon: 'fab fa-docker', color: '#2496ed' },
    { name: 'PostgreSQL', icon: 'fas fa-database', color: '#336791' },
    { name: 'PHP', icon: 'fab fa-php', color: '#777bb4' },
    { name: 'MySQL', icon: 'fas fa-database', color: '#4479a1' },
    { name: 'Bootstrap', icon: 'fab fa-bootstrap', color: '#7952b3' },
    { name: 'TypeScript', icon: 'fab fa-js', color: '#3178c6' },
    { name: 'RESTful APIs', icon: 'fas fa-plug', color: '#3b82f6' }
  ];

  const projectsData = [
    {
      id: 1,
      title: 'Rentflow',
      description: 'Enterprise-grade house hunting platform with property listings, search filters, user authentication, and landlord-tenant communication.',
      tech: ['Docker', 'Spring Boot', 'PostgreSQL', 'MinIO', 'Angular'],
      icon: 'fas fa-home',
      gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
      link: 'https://github.com/kungunathan/rentflow'
    },
    {
      id: 2,
      title: 'Rufaa – P2P Doctor Referral System',
      description: 'Web platform enabling healthcare professionals to initiate and track medical patient referrals with a secure admin dashboard for system monitoring and user role management.',
      tech: ['PHP', 'MySQL', 'XAMPP', 'Bootstrap'],
      icon: 'fas fa-user-md',
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      link: 'https://github.com/kungunathan/rufaa'
    }
  ];

  let impactCount = 42;
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let currentText = '';

  function typeEffect() {
    const fullText = roles[roleIndex];
    currentText = isDeleting
      ? fullText.substring(0, charIndex - 1)
      : fullText.substring(0, charIndex + 1);
    charIndex += isDeleting ? -1 : 1;
    dynamicTextEl.textContent = currentText;

    if (!isDeleting && charIndex === fullText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 2000);
      return;
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeEffect, 300);
      return;
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
  }

  function renderSkills() {
    skillsGrid.innerHTML = skillsData.map(skill => `
      <article class="skill-card" data-skill="${skill.name}">
        <i class="${skill.icon}" style="color: ${skill.color};" aria-hidden="true"></i>
        <span>${skill.name}</span>
      </article>
    `).join('');
  }

  function renderProjects() {
    projectsGrid.innerHTML = projectsData.map(project => `
      <article class="project-card" data-project-id="${project.id}">
        <div class="project-img" style="background: ${project.gradient};" aria-hidden="true">
          <i class="${project.icon}"></i>
        </div>
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="tech-stack">
            ${project.tech.map(tech => `<span>${tech}</span>`).join('')}
          </div>
          <a href="${project.link}" class="project-link" target="_blank" rel="noopener noreferrer">
            View Project Demo <i class="fas fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </article>
    `).join('');
  }

  function isValidEmail(email) {
    return /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(email);
  }

  function showToast(message) {
    let toast = document.querySelector('.custom-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'custom-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = message;
    toast.style.opacity = '1';
    setTimeout(() => { toast.style.opacity = '0'; }, 3000);
  }

  function updateImpactCount() {
    impactCount += 1;
    impactCounterSpan.textContent = impactCount;
    impactCounterSpan.style.transform = 'scale(1.3)';
    impactCounterSpan.style.color = '#3b82f6';
    setTimeout(() => {
      impactCounterSpan.style.transform = 'scale(1)';
      impactCounterSpan.style.color = '#0f172a';
    }, 200);
    showToast(`🎉 Project count updated! Total: ${impactCount} projects delivered`);
  }

  function toggleMobileMenu() {
    const isActive = mobileNav.classList.toggle('active');
    mobileMenuBtn.setAttribute('aria-expanded', isActive);
    const icon = mobileMenuBtn.querySelector('i');
    icon?.classList.toggle('fa-bars', !isActive);
    icon?.classList.toggle('fa-times', isActive);
  }

  function closeMobileMenu() {
    mobileNav.classList.remove('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    const icon = mobileMenuBtn.querySelector('i');
    icon?.classList.add('fa-bars');
    icon?.classList.remove('fa-times');
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('visitorName').value.trim();
    const email = document.getElementById('visitorEmail').value.trim();
    const message = document.getElementById('visitorMsg').value.trim();

    if (name.length < 2) {
      formFeedback.innerHTML = '<span style="color: #dc2626;"><i class="fas fa-exclamation-circle"></i> Please enter your full name (at least 2 characters).</span>';
      return;
    }

    if (!isValidEmail(email)) {
      formFeedback.innerHTML = '<span style="color: #dc2626;"><i class="fas fa-exclamation-circle"></i> Please enter a valid email address (e.g., name@example.com).</span>';
      return;
    }

    if (message.length > 500) {
      formFeedback.innerHTML = '<span style="color: #dc2626;"><i class="fas fa-exclamation-circle"></i> Message is too long! Maximum 500 characters.</span>';
      return;
    }

    formFeedback.innerHTML = `<span style="color: #10b981;"><i class="fas fa-check-circle"></i> Thank you ${name}! Your message has been sent. Nathaniel will respond within 24 hours.</span>`;
    contactForm.reset();
    console.log(`Contact Form Submission from ${name} (${email}): ${message || 'No message'}`);
  }

  function handleScroll() {
    const scrolled = window.pageYOffset > 100;
    navbar.classList.toggle('scrolled', scrolled);
  }

  function updateFooterYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
  }

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  function initScrollAnimations() {
    document.querySelectorAll('.skill-card, .project-card, .contact-info-card, .contact-form-wrapper').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.6s ease';
      fadeObserver.observe(el);

      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  }

  if (dynamicTextEl) typeEffect();
  if (skillsGrid) renderSkills();
  if (projectsGrid) renderProjects();

  if (impactCounterSpan && incrementBtn) {
    impactCounterSpan.textContent = impactCount;
    incrementBtn.addEventListener('click', updateImpactCount);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
  }

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(event) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;
      event.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, null, targetId);
      closeMobileMenu();
    });
  });

  skillsGrid?.addEventListener('click', (event) => {
    const skillCard = event.target.closest('.skill-card');
    if (!skillCard) return;
    const skillName = skillCard.querySelector('span')?.textContent || 'this skill';
    showToast(` ${skillName} — Core competency in Nathaniel's tech stack`);
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
  updateFooterYear();
  initScrollAnimations();

  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey && event.key === 'h') {
      event.preventDefault();
      showToast("Hi there! Thanks for checking out my portfolio. Let's build something amazing together!");
    }
  });

  console.log(' Nathaniel Kung\'u Ng\'ang\'a — Web App Development Portfolio', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
  console.log(' kungun78@gmail.com | +254768341645', 'color: #10b981; font-size: 14px;');
  console.log(' Interactive portfolio loaded successfully. Explore the projects and skills!', 'color: #8b5cf6; font-size: 12px;');
});