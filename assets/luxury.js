/**
 * Luxury Theme JavaScript
 * Premium animations and interactions
 */

(function() {
  'use strict';

  // Wait for DOM to be ready
  document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initHeaderScroll();
    initSmoothScroll();
    initParallaxEffects();
    initLazyLoading();
  });

  /**
   * Scroll-triggered animations using Intersection Observer
   */
  function initScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Optionally stop observing after animation
          // observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all elements with data-animate attribute
    const animatedElements = document.querySelectorAll('[data-animate]');
    animatedElements.forEach(function(el) {
      observer.observe(el);
    });

    // Add animation classes to sections
    const sections = document.querySelectorAll('.shopify-section');
    sections.forEach(function(section) {
      const children = section.querySelectorAll('h2, h3, p, .button, .button-secondary');
      children.forEach(function(child, index) {
        child.setAttribute('data-animate', 'fade-up');
        child.style.transitionDelay = (index * 0.1) + 's';
        observer.observe(child);
      });
    });
  }

  /**
   * Header scroll behavior - transparent to solid
   */
  function initHeaderScroll() {
    const header = document.querySelector('header-component');
    if (!header) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateHeader() {
      const scrollY = window.scrollY;
      const headerHeight = header.offsetHeight;

      if (scrollY > 100) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }

      lastScrollY = scrollY;
      ticking = false;
    }

    window.addEventListener('scroll', function() {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });

    // Initial check
    updateHeader();
  }

  /**
   * Smooth scroll for anchor links
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const headerHeight = document.querySelector('header-component')?.offsetHeight || 0;
          const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  /**
   * Parallax effects for hero and sections
   */
  function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    if (parallaxElements.length === 0) return;

    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;

      parallaxElements.forEach(function(el) {
        const speed = parseFloat(el.dataset.parallax) || 0.5;
        const rect = el.getBoundingClientRect();
        const elementTop = rect.top + scrollY;
        const offset = (scrollY - elementTop) * speed;

        el.style.transform = 'translateY(' + offset + 'px)';
      });

      ticking = false;
    }

    window.addEventListener('scroll', function() {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  /**
   * Lazy loading for images
   */
  function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
      // Native lazy loading supported
      const images = document.querySelectorAll('img[loading="lazy"]');
      images.forEach(function(img) {
        if (img.dataset.src) {
          img.src = img.dataset.src;
        }
      });
    } else {
      // Fallback for browsers without native lazy loading
      const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            imageObserver.unobserve(img);
          }
        });
      });

      const lazyImages = document.querySelectorAll('img[loading="lazy"]');
      lazyImages.forEach(function(img) {
        imageObserver.observe(img);
      });
    }
  }

  /**
   * Product card hover effects
   */
  document.addEventListener('mouseenter', function(e) {
    const card = e.target.closest('.luxury-product-card');
    if (card) {
      const image = card.querySelector('.luxury-product-card__image');
      if (image) {
        image.style.transform = 'scale(1.05)';
      }
    }
  }, true);

  document.addEventListener('mouseleave', function(e) {
    const card = e.target.closest('.luxury-product-card');
    if (card) {
      const image = card.querySelector('.luxury-product-card__image');
      if (image) {
        image.style.transform = 'scale(1)';
      }
    }
  }, true);

  /**
   * Collection card hover effects
   */
  document.addEventListener('mouseenter', function(e) {
    const card = e.target.closest('.luxury-collection-grid__item');
    if (card) {
      const arrow = card.querySelector('.luxury-collection-grid__arrow');
      if (arrow) {
        arrow.style.opacity = '1';
        arrow.style.transform = 'translateX(0)';
      }
    }
  }, true);

  document.addEventListener('mouseleave', function(e) {
    const card = e.target.closest('.luxury-collection-grid__item');
    if (card) {
      const arrow = card.querySelector('.luxury-collection-grid__arrow');
      if (arrow) {
        arrow.style.opacity = '0';
        arrow.style.transform = 'translateX(-10px)';
      }
    }
  }, true);

  /**
   * Quick add button functionality
   */
  document.addEventListener('click', function(e) {
    const quickAddBtn = e.target.closest('.luxury-product-card__quick-add');
    if (quickAddBtn) {
      e.preventDefault();
      e.stopPropagation();

      const productUrl = quickAddBtn.dataset.productUrl;
      if (productUrl) {
        window.location.href = productUrl;
      }
    }
  });

  /**
   * Newsletter form submission
   */
  const newsletterForm = document.getElementById('LuxuryNewsletter');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      const button = this.querySelector('.luxury-newsletter__button');
      if (button) {
        button.textContent = 'SUBSCRIBING...';
        button.disabled = true;
      }
    });
  }

  /**
   * Image reveal animation on scroll
   */
  function initImageReveal() {
    const revealImages = document.querySelectorAll('.luxury-about__image, .luxury-promotional-banner__image');

    const imageObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.style.clipPath = 'inset(0 0 0 0)';
          imageObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    revealImages.forEach(function(img) {
      img.style.clipPath = 'inset(100% 0 0 0)';
      img.style.transition = 'clip-path 1s cubic-bezier(0.16, 1, 0.3, 1)';
      imageObserver.observe(img);
    });
  }

  // Initialize image reveal after DOM is ready
  document.addEventListener('DOMContentLoaded', initImageReveal);

})();
