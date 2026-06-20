/* 
================================================================
  INTELLIGENT DENTAL ACADEMY - INTERACTIVE CORE SCRIPT (2026)
================================================================
*/

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initSmoothScroll();
  initScrollAnimations();
  initStatCounters();
  initButtonRipples();
  initModalSystem();
  initFormSubmissions();
});

/* --- 1. Sticky Header --- */
function initStickyHeader() {
  const header = document.querySelector('.header');
  const backToTop = document.querySelector('.back-to-top');

  const checkScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
      backToTop?.classList.add('show');
    } else {
      backToTop?.classList.remove('show');
    }
  };

  backToTop?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('scroll', checkScroll);
  checkScroll(); // Initial invocation on load
}

/* --- 2. Mobile Navigation Menu --- */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  // Create overlay if not present
  let overlay = document.querySelector('.nav-menu-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'nav-menu-overlay';
    document.body.appendChild(overlay);
  }

  const toggleMenu = () => {
    toggleBtn.classList.toggle('open');
    navMenu.classList.toggle('open');
    overlay.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  };

  const closeMenu = () => {
    toggleBtn.classList.remove('open');
    navMenu.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn?.addEventListener('click', toggleMenu);
  overlay?.addEventListener('click', closeMenu);

  // Close menu when clicking nav links
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* --- 3. Smooth Scrolling & Active State Update --- */
function initSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section, header');

  // Smooth scroll logic for anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // Highlight nav link matching the current scroll section
  const updateActiveNavLink = () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 200; // Offset for accuracy

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink);
  updateActiveNavLink();
}

/* --- 4. IntersectionObserver Scroll Animations --- */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.reveal');

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once animation is triggered
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  animatedElements.forEach(el => {
    animationObserver.observe(el);
  });
}

/* --- 5. Statistic Counters Animation --- */
function initStatCounters() {
  const counterElements = document.querySelectorAll('.achievement-number');
  
  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000; // Animation duration in milliseconds
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    let currentFrame = 0;

    const countUp = () => {
      currentFrame++;
      const progress = currentFrame / totalFrames;
      // Ease out quad formula for smooth decelerating animation
      const easeProgress = progress * (2 - progress);
      const currentValue = Math.round(easeProgress * target);

      el.textContent = currentValue + suffix;

      if (currentFrame < totalFrames) {
        requestAnimationFrame(countUp);
      } else {
        el.textContent = target + suffix;
      }
    };

    countUp();
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.5
  });

  counterElements.forEach(el => {
    counterObserver.observe(el);
  });
}

/* --- 6. Button Dynamic Ripple Effect --- */
function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      this.appendChild(ripple);

      // Remove ripple after transition ends
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
}

/* --- 7. Custom Premium Modal System --- */
function initModalSystem() {
  // Modal DOM setup
  let modalOverlay = document.querySelector('.modal-overlay');
  
  if (!modalOverlay) {
    modalOverlay = document.createElement('div');
    modalOverlay.className = 'modal-overlay';
    modalOverlay.innerHTML = `
      <div class="modal-content">
        <button class="modal-close" aria-label="Close modal">
          <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        <div id="modal-body"></div>
      </div>
    `;
    document.body.appendChild(modalOverlay);
  }

  const modalClose = modalOverlay.querySelector('.modal-close');
  const modalBody = modalOverlay.querySelector('#modal-body');

  const openModal = (htmlContent) => {
    modalBody.innerHTML = htmlContent;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    initButtonRipples(); // Bind ripple to new buttons in modal
  };

  const closeModal = () => {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  modalClose?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  // Attach event triggers for "Apply Now" and "Enroll Now"
  const applyButtons = document.querySelectorAll('.trigger-apply');
  applyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openApplyModal();
    });
  });

  // Expose internationally for dynamic usage
  window.openCustomModal = openModal;
  window.closeCustomModal = closeModal;
}

function openApplyModal() {
  const formHtml = `
    <h3>Apply for Admission</h3>
    <p>Join Intelligent Dental Academy and fast-track your clinical career.</p>
    <form class="contact-form" id="modal-apply-form">
      <div class="form-group">
        <label for="modal-name">Full Name</label>
        <input type="text" id="modal-name" class="form-input" placeholder="Your Name" required>
      </div>
      <div class="form-group-row" style="margin-bottom: 0px;">
        <div class="form-group">
          <label for="modal-email">Email Address</label>
          <input type="email" id="modal-email" class="form-input" placeholder="you@domain.com" required>
        </div>
        <div class="form-group">
          <label for="modal-phone">Phone Number</label>
          <input type="tel" id="modal-phone" class="form-input" placeholder="e.g. +91 84004 00318" required>
        </div>
      </div>
      <div class="form-group">
        <label for="modal-qualification">Qualification</label>
        <select id="modal-qualification" class="form-input" style="-webkit-appearance: none; background-image: url('data:image/svg+xml;utf8,<svg fill=%22%232d3748%22 height=%2224%22 viewBox=%220 0 24 24%22 width=%2224%22 xmlns=%22http://www.w3.org/2000/svg%22><path d=%22M7 10l5 5 5-5z%22/></svg>'); background-repeat: no-repeat; background-position: right 15px center;" required>
          <option value="Higher-Secondary">Plus Two / Higher Secondary</option>
          <option value="other">Other</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary" style="width: 100%;">Submit Application</button>
    </form>
  `;

  window.openCustomModal(formHtml);

  // Bind Form Submit Inside Modal
  const modalForm = document.getElementById('modal-apply-form');
  modalForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('modal-name').value;
    
    // Animate Success State
    const successHtml = `
      <div class="form-success-message">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <h4>Application Submitted!</h4>
        <p>Thank you, <strong>${name}</strong>. Our admissions officer will contact you within 24 hours with the next steps.</p>
        <button class="btn btn-primary" onclick="window.closeCustomModal()">Close Window</button>
      </div>
    `;
    
    // Update modal content with success animation
    const modalContent = document.querySelector('.modal-content #modal-body');
    if (modalContent) {
      modalContent.style.opacity = 0;
      setTimeout(() => {
        modalContent.innerHTML = successHtml;
        modalContent.style.opacity = 1;
        initButtonRipples();
      }, 300);
    }
  });
}

/* --- 8. Contact Form & Newsletter Actions --- */
function initFormSubmissions() {
  const contactForm = document.getElementById('academy-contact-form');
  const newsletterForm = document.getElementById('newsletter-form');

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contact-name').value;
    
    // Open a premium modal to show success instead of a basic alert
    const successHtml = `
      <div class="form-success-message">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <h4>Message Received!</h4>
        <p>Dear <strong>${name}</strong>, thank you for reaching out to Intelligent Dental Academy. We will get back to you shortly.</p>
        <button class="btn btn-primary" onclick="window.closeCustomModal()">Got it</button>
      </div>
    `;
    
    window.openCustomModal(successHtml);
    contactForm.reset();
  });

  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector('input');
    const email = emailInput?.value;
    
    const successHtml = `
      <div class="form-success-message">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <h4>Subscription Successful!</h4>
        <p>You have successfully subscribed to our newsletter using: <br><strong>${email}</strong></p>
        <button class="btn btn-primary" onclick="window.closeCustomModal()">Close</button>
      </div>
    `;
    
    window.openCustomModal(successHtml);
    if (emailInput) emailInput.value = '';
  });
}
