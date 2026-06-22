/**
 * Hoor Mahal by Dil Luxury Beauty Saloon - Main Script
 * Pure Vanilla JavaScript 
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initScrollEffects();
  initTestimonialsCarousel();
  initContactForm();
  initNewsletterForm();
});

/**
 * Mobile Drawer Menu and Header style change on window scroll
 */
function initNavigation() {
  const header = document.querySelector('.header');
  const btnMenuOpen = document.getElementById('btnMenuOpen');
  const btnMenuClose = document.getElementById('btnMenuClose');
  const mobileNav = document.getElementById('mobileNav');
  const navOverlay = document.getElementById('navOverlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const desktopLinks = document.querySelectorAll('.nav-link');

  // Add shadow class to header when user scrolls down
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    updateActiveSectionOnScroll();
  });

  // Open mobile overlay navigation drawer
  if (btnMenuOpen) {
    btnMenuOpen.addEventListener('click', () => {
      mobileNav.classList.add('open');
      navOverlay.classList.add('show');
      document.body.style.overflow = 'hidden'; // Lock webpage scroll
    });
  }

  // Close mobile drawer helper
  const closeMenu = () => {
    mobileNav.classList.remove('open');
    navOverlay.classList.remove('show');
    document.body.style.overflow = ''; // Unlock webpage scroll
  };

  if (btnMenuClose) btnMenuClose.addEventListener('click', closeMenu);
  if (navOverlay) navOverlay.addEventListener('click', closeMenu);

  // Close menus instantly on hitting any navigation line
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Custom offset smooth movement logic
  const allLinks = [...desktopLinks, ...mobileNavLinks];
  allLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          const headerHeight = 90; // matches nav-container ht
          const targetOffset = targetSection.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetOffset,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Highlight active link based on viewport scroll position
  const sections = document.querySelectorAll('section, header');
  function updateActiveSectionOnScroll() {
    const scrollPos = window.scrollY + 140; // scroll offset padding
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        desktopLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }
}

/**
 * Reveal CSS animations sequentially using standard IntersectionObserver
 */
function initScrollEffects() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // trigger animation only once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });
    
    revealElements.forEach(element => observer.observe(element));
  } else {
    // Fallback if browser does not support standard implementation
    revealElements.forEach(element => element.classList.add('visible'));
  }

  // Back to Top button actions
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 800) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
      } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/**
 * Slide-based Carousel for Customer Testimonials
 */
function initTestimonialsCarousel() {
  const track = document.getElementById('carouselTrack');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dotsContainer = document.getElementById('carouselDots');
  const btnPrev = document.getElementById('carouselPrev');
  const btnNext = document.getElementById('carouselNext');
  
  if (!track || slides.length === 0) return;
  
  let currentIndex = 0;
  const slideCount = slides.length;
  let autoPlayInterval;

  // Render index markers
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Go to testimonial slide ${index + 1}`);
    dot.addEventListener('click', () => {
      changeSlide(index);
      resetAutoPlay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = document.querySelectorAll('.carousel-dot');

  function updateCarousel() {
    // Offset standard percentage movement
    track.style.transform = `translateX(-${currentIndex * 33.3333}%)`;
    
    // Toggle active marker states
    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function changeSlide(index) {
    if (index < 0) {
      currentIndex = slideCount - 1;
    } else if (index >= slideCount) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }
    updateCarousel();
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      changeSlide(currentIndex + 1);
      resetAutoPlay();
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      changeSlide(currentIndex - 1);
      resetAutoPlay();
    });
  }

  function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
      changeSlide(currentIndex + 1);
    }, 5500); // Transitions automatically after 5.5 seconds
  }

  function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
  }

  startAutoPlay();
}

/**
 * Luxury Booking Contact Form handler (Simulates network processing delays)
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccessMsg');
  
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nameStr = document.getElementById('name').value.trim();
    const emailStr = document.getElementById('email').value.trim();
    const serviceVal = document.getElementById('service').value;
    const descStr = document.getElementById('message').value.trim();
    
    if (!nameStr || !emailStr || !descStr) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const defaultText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="animate-spin" style="animation: spin 1s linear infinite; margin-right: 8px; display: inline-block; vertical-align: middle;"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
      Reserving Slot...
    `;

    // Process beautiful simulation delay
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = defaultText;

      if (successMsg) {
        successMsg.style.display = 'flex';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      form.reset();

      // Automatically strip alert state after 8 seconds
      setTimeout(() => {
        if (successMsg) successMsg.style.display = 'none';
      }, 7000);

    }, 1200);
  });
}

/**
 * Newsletter Form simulator
 */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  const successBadge = document.getElementById('newsletterSuccess');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const emailVal = document.getElementById('newsletterEmail').value.trim();
    if (!emailVal) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    const defaultText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = 'Joining...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = defaultText;
      
      if (successBadge) {
        successBadge.style.display = 'block';
      }
      form.reset();

      setTimeout(() => {
        if (successBadge) successBadge.style.display = 'none';
      }, 5000);

    }, 1000);
  });
}

// Global keyframe styles for animated loaders
const dynamicStyle = document.createElement('style');
dynamicStyle.textContent = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  .animate-spin {
    animation: spin 0.8s linear infinite;
  }
`;
document.head.appendChild(dynamicStyle);
