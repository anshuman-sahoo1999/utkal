/**
 * UTKAL AUTELIERS — NAVIGATION & HEADER CONTROLLER
 * Handles transparent-to-solid transitions, mobile menu open/close cross buttons, and active links.
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const mobileNav = document.querySelector('.mobile-nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileCloseBtn = document.querySelector('.mobile-nav-close-btn');

  // 1. Transparent to Solid Header on Scroll (for hero-enabled pages)
  if (header && header.classList.contains('header-transparent')) {
    const handleScroll = () => {
      const scrollPos = window.scrollY || window.pageYOffset;
      if (scrollPos > 60) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check on load
  }

  // 2. Mobile Menu Toggle & Close Controls
  if (mobileNav) {
    const openMobileMenu = () => {
      if (hamburgerBtn) {
        hamburgerBtn.classList.add('active');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
      }
      mobileNav.classList.add('open');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    };

    const closeMobileMenu = () => {
      if (hamburgerBtn) {
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };

    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mobileNav.classList.contains('open');
        if (isOpen) {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      });
    }

    // Dedicated Mobile Close Cross Button
    if (mobileCloseBtn) {
      mobileCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMobileMenu();
      });
    }

    // Close when clicking any nav link
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        closeMobileMenu();
      }
    });
  }

  // 3. Highlight Current Page Link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  
  const setActiveLink = (elements) => {
    elements.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  setActiveLink(navLinks);
  setActiveLink(mobileLinks);
});
