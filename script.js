// script.js - Complete Interactive Portfolio for Nathaniel Kung'u Ng'ang'a
// All rights reserved - Professional Web App Developer Portfolio

// Wait for DOM to be fully loaded before executing
document.addEventListener('DOMContentLoaded', () => {
  
  // ============================================
  // 1. TYPING ANIMATION FOR DYNAMIC TEXT
  // ============================================
  const dynamicTextEl = document.getElementById('dynamicText');
  if (dynamicTextEl) {
    const roles = [
      'Web Applications',
      'Full-Stack Solutions',
      'Interactive Experiences',
      'JavaScript Mastery',
      'Responsive Interfaces',
      'Modern Web Apps'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let currentText = '';

    function typeEffect() {
      const fullText = roles[roleIndex];
      if (isDeleting) {
        currentText = fullText.substring(0, charIndex - 1);
        charIndex--;
      } else {
        currentText = fullText.substring(0, charIndex + 1);
        charIndex++;
      }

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
      const speed = isDeleting ? 60 : 120;
      setTimeout(typeEffect, speed);
    }
    typeEffect();
  }

  // ============================================
  // 2. SKILLS DATA - Dynamic rendering
  // ============================================
  const skillsData = [
    { name: 'JavaScript (ES6+)', icon: 'fab fa-js', color: '#f7df1e' },
    { name: 'React.js', icon: 'fab fa-react', color: '#61dafb' },
    { name: 'Node.js', icon: 'fab fa-node-js', color: '#339933' },
    { name: 'HTML5', icon: 'fab fa-html5', color: '#e34f26' },
    { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#1572b6' },
    { name: 'Tailwind CSS', icon: 'fas fa-wind', color: '#06b6d4' },
    { name: 'Git & GitHub', icon: 'fab fa-github', color: '#181717' },
    { name: 'Express.js', icon: 'fas fa-server', color: '#000000' },
    { name: 'MongoDB', icon: 'fas fa-database', color: '#47a248' },
    { name: 'Responsive Design', icon: 'fas fa-mobile-alt', color: '#2563eb' },
    { name: 'TypeScript', icon: 'fab fa-js', color: '#3178c6' },
    { name: 'RESTful APIs', icon: 'fas fa-plug', color: '#3b82f6' }
  ];

  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) {
    skillsGrid.innerHTML = '';
    skillsData.forEach(skill => {
      const skillCard = document.createElement('div');
      skillCard.className = 'skill-card';
      skillCard.setAttribute('data-skill', skill.name);
      skillCard.innerHTML = `
        <i class="${skill.icon}" style="color: ${skill.color};"></i>
        <span>${skill.name}</span>
      `;
      skillsGrid.appendChild(skillCard);
    });
  }

  // ============================================
  // 3. PROJECTS DATA - Dynamic portfolio showcase
  // ============================================
  const projectsData = [
    {
      id: 1,
      title: 'TaskFlow Pro Manager',
      description: 'Enterprise-grade task management web app with drag-drop boards, real-time updates, user authentication, and team collaboration features.',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'JWT'],
      icon: 'fas fa-tasks',
      gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)'
    },
    {
      id: 2,
      title: 'WeatherWise Dashboard',
      description: 'Advanced weather forecasting application with interactive maps, hourly predictions, air quality index, and customizable alerts using OpenWeather API.',
      tech: ['JavaScript', 'Chart.js', 'Leaflet', 'REST API', 'CSS Grid'],
      icon: 'fas fa-cloud-sun',
      gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)'
    },
    {
      id: 3,
      title: 'DevConnect Social Hub',
      description: 'Full-stack social platform for developers featuring code snippets sharing, real-time messaging, profile portfolios, and project collaboration spaces.',
      tech: ['React', 'Firebase', 'Tailwind CSS', 'Express', 'Cloudinary'],
      icon: 'fas fa-users',
      gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)'
    },
    {
      id: 4,
      title: 'EcoTrack Carbon Calculator',
      description: 'Sustainability web app that calculates carbon footprint based on lifestyle habits, provides actionable insights, and tracks progress over time.',
      tech: ['JavaScript', 'D3.js', 'LocalStorage', 'HTML/CSS', 'Chart.js'],
      icon: 'fas fa-leaf',
      gradient: 'linear-gradient(135deg, #10b981, #059669)'
    },
    {
      id: 5,
      title: 'AI Image Gallery',
      description: 'Smart image gallery with AI-powered search, automatic tagging, and facial recognition capabilities using TensorFlow.js and modern web APIs.',
      tech: ['TensorFlow.js', 'React', 'Node.js', 'MongoDB', 'WebRTC'],
      icon: 'fas fa-image',
      gradient: 'linear-gradient(135deg, #6366f1, #a855f7)'
    },
    {
      id: 6,
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce web app with shopping cart, payment integration, admin dashboard, product reviews, and order tracking system.',
      tech: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind', 'Redux'],
      icon: 'fas fa-shopping-cart',
      gradient: 'linear-gradient(135deg, #f97316, #ea580c)'
    }
  ];

  const projectsGrid = document.getElementById('projectsGrid');
  if (projectsGrid) {
    projectsGrid.innerHTML = '';
    projectsData.forEach(project => {
      const projectCard = document.createElement('div');
      projectCard.className = 'project-card';
      projectCard.setAttribute('data-project-id', project.id);
      
      // Generate tech stack spans
      const techSpans = project.tech.map(t => `<span>${t}</span>`).join('');
      
      projectCard.innerHTML = `
        <div class="project-img" style="background: ${project.gradient};">
          <i class="${project.icon}"></i>
        </div>
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="tech-stack">
            ${techSpans}
          </div>
          <a href="#" class="project-link demo-project-link" data-project="${project.title}">
            View Project Demo <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      `;
      projectsGrid.appendChild(projectCard);
    });

    // Add click handlers for project demo links
    document.querySelectorAll('.demo-project-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const projectName = link.getAttribute('data-project');
        showToast(`✨ "${projectName}" demo preview ✨\nNathaniel builds production-ready web apps. Contact for live demo!`, 'info');
      });
    });
  }

  // ============================================
  // 4. INTERACTIVE COUNTER WIDGET
  // ============================================
  let impactCount = 42; // Projects delivered count
  const impactCounterSpan = document.getElementById('impactCounter');
  const incrementBtn = document.getElementById('incrementCounter');
  
  if (impactCounterSpan && incrementBtn) {
    impactCounterSpan.textContent = impactCount;
    
    incrementBtn.addEventListener('click', () => {
      impactCount += 1;
      impactCounterSpan.textContent = impactCount;
      
      // Animation effect
      impactCounterSpan.style.transform = 'scale(1.3)';
      impactCounterSpan.style.color = '#3b82f6';
      setTimeout(() => {
        impactCounterSpan.style.transform = 'scale(1)';
        impactCounterSpan.style.color = '#0f172a';
      }, 200);
      
      // Optional haptic feedback
      showToast(`🎉 Project count updated! Total: ${impactCount} projects delivered`, 'success');
    });
  }

  // ============================================
  // 5. FORM HANDLING WITH VALIDATION
  // ============================================
  const contactForm = document.getElementById('demoContactForm');
  const formFeedback = document.getElementById('formFeedback');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('visitorName');
      const emailInput = document.getElementById('visitorEmail');
      const msgInput = document.getElementById('visitorMsg');
      
      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = msgInput ? msgInput.value.trim() : '';
      
      // Validation
      if (!name || name.length < 2) {
        showFormFeedback('❌ Please enter your full name (at least 2 characters).', 'error');
        return;
      }
      
      if (!email || !isValidEmail(email)) {
        showFormFeedback('❌ Please enter a valid email address (e.g., name@example.com).', 'error');
        return;
      }
      
      if (message && message.length > 500) {
        showFormFeedback('⚠️ Message is too long! Maximum 500 characters.', 'error');
        return;
      }
      
      // Success simulation
      showFormFeedback(`✅ Thank you ${name}! Your message has been sent. Nathaniel will respond within 24 hours.`, 'success');
      
      // Reset form
      if (nameInput) nameInput.value = '';
      if (emailInput) emailInput.value = '';
      if (msgInput) msgInput.value = '';
      
      // Log to console for demonstration
      console.log(`📨 Contact Form Submission from ${name} (${email}): ${message || 'No message'}`);
    });
  }
  
  // Helper function for email validation
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
    return emailRegex.test(email);
  }
  
  // Helper function for form feedback
  function showFormFeedback(message, type) {
    if (formFeedback) {
      const color = type === 'error' ? '#dc2626' : (type === 'success' ? '#10b981' : '#3b82f6');
      const icon = type === 'error' ? 'fa-exclamation-circle' : (type === 'success' ? 'fa-check-circle' : 'fa-info-circle');
      formFeedback.innerHTML = `<span style="color: ${color};"><i class="fas ${icon}"></i> ${message}</span>`;
      formFeedback.style.opacity = '1';
      
      setTimeout(() => {
        formFeedback.style.opacity = '0';
      }, 4000);
    }
  }
  
  // Toast notification system
  function showToast(message, type = 'info') {
    // Create toast element if it doesn't exist
    let toast = document.querySelector('.custom-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'custom-toast';
      document.body.appendChild(toast);
      
      // Add styles for toast
      toast.style.position = 'fixed';
      toast.style.bottom = '20px';
      toast.style.right = '20px';
      toast.style.backgroundColor = '#1f2937';
      toast.style.color = 'white';
      toast.style.padding = '12px 20px';
      toast.style.borderRadius = '12px';
      toast.style.fontSize = '0.9rem';
      toast.style.zIndex = '9999';
      toast.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.2)';
      toast.style.transition = 'opacity 0.3s ease';
      toast.style.opacity = '0';
    }
    
    toast.innerHTML = message;
    toast.style.opacity = '1';
    
    setTimeout(() => {
      toast.style.opacity = '0';
    }, 3000);
  }

  // ============================================
  // 6. MOBILE MENU TOGGLE
  // ============================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('active');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        if (mobileNav.classList.contains('active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });
    
    // Close mobile menu when clicking on links
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // ============================================
  // 7. SMOOTH SCROLLING FOR NAVIGATION
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Update URL hash without jumping
        history.pushState(null, null, targetId);
        
        // Close mobile nav if open
        if (mobileNav && mobileNav.classList.contains('active')) {
          mobileNav.classList.remove('active');
          const icon = mobileMenuBtn?.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        }
      }
    });
  });

  // ============================================
  // 8. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
  // ============================================
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe skill cards
  document.querySelectorAll('.skill-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.6s ease';
    fadeObserver.observe(el);
  });
  
  // Observe project cards
  document.querySelectorAll('.project-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.2, 0.9, 0.4, 1.1), transform 0.6s ease';
    fadeObserver.observe(el);
  });
  
  // Observe contact sections
  const contactCard = document.querySelector('.contact-info-card');
  if (contactCard) {
    contactCard.style.opacity = '0';
    contactCard.style.transform = 'translateY(30px)';
    contactCard.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeObserver.observe(contactCard);
  }
  
  const formWrapper = document.querySelector('.contact-form-wrapper');
  if (formWrapper) {
    formWrapper.style.opacity = '0';
    formWrapper.style.transform = 'translateY(30px)';
    formWrapper.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    fadeObserver.observe(formWrapper);
  }
  
  // Trigger initial check for visible elements
  setTimeout(() => {
    document.querySelectorAll('.skill-card, .project-card, .contact-info-card, .contact-form-wrapper').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }
    });
  }, 200);

  // ============================================
  // 9. NAVBAR SCROLL EFFECT
  // ============================================
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 100) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
      navbar.style.background = 'rgba(255,255,255,0.98)';
    } else {
      navbar.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
      navbar.style.background = 'rgba(255,255,255,0.96)';
    }
    lastScroll = currentScroll;
  });

  // ============================================
  // 10. DYNAMIC YEAR IN FOOTER
  // ============================================
  const footer = document.querySelector('.footer');
  if (footer) {
    const currentYear = new Date().getFullYear();
    const footerParagraph = footer.querySelector('p');
    if (footerParagraph && footerParagraph.innerHTML.includes('2025')) {
      footerParagraph.innerHTML = `© ${currentYear} Nathaniel Kung'u Ng'ang'a — Built with <i class="fas fa-heart"></i> using HTML, CSS, and JavaScript`;
    }
  }

  // ============================================
  // 11. ADD SKILL CLICK INTERACTION
  // ============================================
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('click', () => {
      const skillName = card.querySelector('span')?.textContent || 'this skill';
      showToast(`💡 ${skillName} — Core competency in Nathaniel's tech stack`, 'info');
    });
  });

  // ============================================
  // 12. CONSOLE GREETING FOR DEVELOPERS
  // ============================================
  console.log('%c🚀 Nathaniel Kung\'u Ng\'ang\'a — Web App Development Portfolio', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
  console.log('%c📧 nathaniel.kungu@dev.me | 📞 +254768341645', 'color: #10b981; font-size: 14px;');
  console.log('%c✨ Interactive portfolio loaded successfully. Explore the projects and skills!', 'color: #8b5cf6; font-size: 12px;');
  
  // Optional: Add keyboard shortcut for fun
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'h') {
      e.preventDefault();
      showToast('👋 Hi there! Thanks for checking out my portfolio. Let\'s build something amazing together!', 'info');
    }
  });
});