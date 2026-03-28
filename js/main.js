/**
 * The Garden Table — Main JavaScript
 * Handles scroll animations, mobile menu, and interactions
 */

(function() {
  'use strict';

  // ========================================
  // Mobile Menu
  // ========================================
  
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileMenuClose = document.querySelector('.mobile-menu-close');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    mobileMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', openMobileMenu);
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // ========================================
  // Navbar Scroll Effect
  // ========================================
  
  const navbar = document.querySelector('.navbar');
  let lastScrollY = 0;

  function handleNavbarScroll() {
    const scrollY = window.scrollY;
    
    if (scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScrollY = scrollY;
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  // ========================================
  // Scroll Reveal Animations
  // ========================================
  
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ========================================
  // Parallax Background Effect
  // ========================================
  
  const parallaxSections = document.querySelectorAll('.section-pinned');
  
  function handleParallax() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    
    parallaxSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const bg = section.querySelector('[class$="-bg"] img');
      
      if (bg && rect.top < windowHeight && rect.bottom > 0) {
        const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
        const scale = 1 + (progress * 0.06);
        bg.style.transform = `scale(${scale})`;
      }
    });
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleParallax();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ========================================
  // Smooth Scroll for Anchor Links
  // ========================================
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // ========================================
  // Pinned Section Scroll Animations
  // ========================================
  
  const pinnedSections = document.querySelectorAll('.section-pinned');
  
  pinnedSections.forEach((section, index) => {
    const porthole = section.querySelector('[class$="-porthole"]');
    const headlines = section.querySelectorAll('[class$="-headline"]');
    const bodies = section.querySelectorAll('[class$="-body"]');
    const dishes = section.querySelectorAll('.menu-dish');
    
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Entrance animations
          if (porthole) {
            porthole.style.opacity = '1';
            porthole.style.transform = 'translate(-50%, -50%) scale(1)';
          }
          
          headlines.forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(-50%) translateX(0)';
            }, 100 + (i * 50));
          });
          
          bodies.forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              el.style.transform = 'translateY(-50%) translateX(0)';
            }, 150 + (i * 50));
          });
          
          dishes.forEach((el, i) => {
            setTimeout(() => {
              el.style.opacity = '1';
              if (el.classList.contains('menu-dish-3')) {
                el.style.transform = 'translateX(0)';
              } else {
                el.style.transform = 'translateX(0)';
              }
            }, 200 + (i * 80));
          });
        }
      });
    }, {
      threshold: 0.3
    });
    
    sectionObserver.observe(section);
    
    // Set initial states for animation
    if (porthole) {
      porthole.style.opacity = '0';
      porthole.style.transform = 'translate(-50%, -50%) scale(0.85)';
      porthole.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
    }
    
    headlines.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-50%) translateX(-50px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    bodies.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-50%) translateX(50px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    dishes.forEach(el => {
      el.style.opacity = '0';
      if (el.classList.contains('menu-dish-3')) {
        el.style.transform = 'translateX(50px)';
      } else {
        el.style.transform = 'translateX(-50px)';
      }
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
  });

  // ========================================
  // Flowing Section Animations
  // ========================================
  
  const flowingSections = document.querySelectorAll('.section-flowing');
  
  flowingSections.forEach(section => {
    const porthole = section.querySelector('[class$="-porthole"]');
    const content = section.querySelector('[class$="-content"]');
    
    const flowingObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (porthole) {
            porthole.style.opacity = '1';
            porthole.style.transform = 'scale(1)';
          }
          if (content) {
            content.style.opacity = '1';
            content.style.transform = 'translateY(0)';
          }
        }
      });
    }, {
      threshold: 0.2
    });
    
    flowingObserver.observe(section);
    
    if (porthole) {
      porthole.style.opacity = '0';
      porthole.style.transform = 'scale(0.85)';
      porthole.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    }
    
    if (content) {
      content.style.opacity = '0';
      content.style.transform = 'translateY(40px)';
      content.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    }
  });

  // ========================================
  // Form Handling
  // ========================================
  
  const forms = document.querySelectorAll('form');
  
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Show a simple alert for demo purposes
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      
      btn.textContent = 'Sent!';
      btn.disabled = true;
      
      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
        form.reset();
      }, 2000);
    });
  });

  // ========================================
  // Button Click Handlers for Demo
  // ========================================
  
  document.querySelectorAll('.btn-primary, .link-underline').forEach(btn => {
    if (!btn.getAttribute('href') || btn.getAttribute('href') === '#') {
      btn.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#') {
          e.preventDefault();
          // Show coming soon notification
          showNotification('Coming soon!');
        }
      });
    }
  });

  function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%) translateY(100px);
      background: var(--color-accent);
      color: white;
      padding: 1rem 2rem;
      border-radius: 4px;
      font-family: var(--font-mono);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.12em;
      z-index: 10000;
      transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);
    
    setTimeout(() => {
      notification.style.transform = 'translateX(-50%) translateY(100px)';
      setTimeout(() => notification.remove(), 300);
    }, 2000);
  }

  // ========================================
  // Initialize on DOM Ready
  // ========================================
  
  document.addEventListener('DOMContentLoaded', function() {
    // Set today's date in reservation form
    const dateInput = document.querySelector('input[type="date"]');
    if (dateInput) {
      const today = new Date();
      dateInput.valueAsDate = today;
      dateInput.min = today.toISOString().split('T')[0];
    }
  });

})();
