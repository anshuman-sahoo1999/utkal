/**
 * UTKAL ATELIERS — NAVIGATION, HEADER & CLIENT PORTAL CONTROLLER
 * Handles transparent-to-solid transitions, mobile menu open/close cross buttons,
 * active link states, and the Client & Partner Login Modal.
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
    handleScroll();
  }

  // 2. Mobile Menu Toggle & Close Controls
  const openMobileMenu = () => {
    if (!mobileNav) return;
    if (hamburgerBtn) {
      hamburgerBtn.classList.add('active');
      hamburgerBtn.setAttribute('aria-expanded', 'true');
    }
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  };

  const closeMobileMenu = () => {
    if (!mobileNav) return;
    if (hamburgerBtn) {
      hamburgerBtn.classList.remove('active');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    }
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
  };

  if (mobileNav) {
    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (mobileNav.classList.contains('open')) {
          closeMobileMenu();
        } else {
          openMobileMenu();
        }
      });
    }

    if (mobileCloseBtn) {
      mobileCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeMobileMenu();
      });
    }

    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMobileMenu);
    });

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

  // 4. Client & Partner Login Modal (Injected Once Shared Across All Pages)
  const loginTriggers = document.querySelectorAll('.header-login-trigger, .mobile-login-trigger');
  if (loginTriggers.length > 0) {
    let loginModal = document.getElementById('loginModal');

    if (!loginModal) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = `
        <div class="modal-backdrop" id="loginModal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="loginModalTitle">
          <div class="modal-container login-modal-container">
            <button type="button" class="modal-close-btn" id="loginModalCloseBtn" aria-label="Close Client Login">
              <i class="fa-solid fa-xmark"></i>
            </button>

            <span class="eyebrow">Client &amp; Partner Portal</span>
            <h2 id="loginModalTitle" style="font-size: 2rem; margin-bottom: 0.65rem;">Atelier Access</h2>
            <p class="text-secondary" style="font-size: 0.9rem; margin-bottom: 1.85rem; line-height: 1.65;">
              Sign in with your project dossier ID or email to preview architectural timelines, material schedules, and studio dispatches.
            </p>

            <form id="clientLoginForm" novalidate>
              <div class="form-group" style="margin-bottom: 1.25rem;">
                <label for="loginIdentifier" class="form-label">Email or Project Code <span class="req">*</span></label>
                <input type="text" id="loginIdentifier" class="form-input" placeholder="e.g. client@utkalateliers.com" required>
                <span id="loginIdError" class="form-error-msg" role="alert"></span>
              </div>

              <div class="form-group" style="margin-bottom: 1.5rem;">
                <label for="loginPassword" class="form-label">Passcode <span class="req">*</span></label>
                <div class="password-field-wrap">
                  <input type="password" id="loginPassword" class="form-input" placeholder="Enter studio passcode" style="padding-right: 2.75rem;" required>
                  <button type="button" class="password-toggle-btn" id="toggleLoginPass" aria-label="Toggle Password Visibility">
                    <i class="fa-regular fa-eye"></i>
                  </button>
                </div>
                <span id="loginPassError" class="form-error-msg" role="alert"></span>
              </div>

              <button type="submit" class="btn btn-primary" style="width: 100%;">
                Access Portal <i class="fa-solid fa-arrow-right"></i>
              </button>

              <p class="form-notice" style="margin-top: 1rem;">
                Frontend demonstration interface: no server authentication or credential storage is connected on this static site.
              </p>
            </form>

            <div id="loginDemoNotice" class="demo-notification" role="region" aria-live="polite" style="margin-top: 1.25rem;"></div>
          </div>
        </div>
      `;
      document.body.appendChild(wrapper.firstElementChild);
      loginModal = document.getElementById('loginModal');
    }

    const loginCloseBtn = document.getElementById('loginModalCloseBtn');
    const loginForm = document.getElementById('clientLoginForm');
    const loginDemoNotice = document.getElementById('loginDemoNotice');
    const passToggle = document.getElementById('toggleLoginPass');
    const loginIdentifier = document.getElementById('loginIdentifier');
    const loginPassword = document.getElementById('loginPassword');
    const loginIdError = document.getElementById('loginIdError');
    const loginPassError = document.getElementById('loginPassError');

    const openLoginModal = () => {
      closeMobileMenu();
      loginModal.classList.add('open');
      loginModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      if (loginIdentifier) setTimeout(() => loginIdentifier.focus(), 120);
    };

    const closeLoginModal = () => {
      loginModal.classList.remove('open');
      loginModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };

    loginTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        openLoginModal();
      });
    });

    if (loginCloseBtn) {
      loginCloseBtn.addEventListener('click', closeLoginModal);
    }

    loginModal.addEventListener('click', (e) => {
      if (e.target === loginModal) {
        closeLoginModal();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && loginModal.classList.contains('open')) {
        closeLoginModal();
      }
    });

    if (passToggle && loginPassword) {
      passToggle.addEventListener('click', () => {
        const isPass = loginPassword.type === 'password';
        loginPassword.type = isPass ? 'text' : 'password';
        passToggle.innerHTML = isPass
          ? '<i class="fa-regular fa-eye-slash"></i>'
          : '<i class="fa-regular fa-eye"></i>';
      });
    }

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        if (!loginIdentifier.value.trim() || loginIdentifier.value.trim().length < 3) {
          valid = false;
          loginIdentifier.classList.add('invalid');
          loginIdError.textContent = 'Please enter a valid email or project code.';
          loginIdError.classList.add('visible');
        } else {
          loginIdentifier.classList.remove('invalid');
          loginIdError.classList.remove('visible');
        }

        if (!loginPassword.value || loginPassword.value.length < 4) {
          valid = false;
          loginPassword.classList.add('invalid');
          loginPassError.textContent = 'Please enter your studio passcode (minimum 4 characters).';
          loginPassError.classList.add('visible');
        } else {
          loginPassword.classList.remove('invalid');
          loginPassError.classList.remove('visible');
        }

        if (!valid) return;

        if (loginDemoNotice) {
          const safeId = loginIdentifier.value.trim().replace(/[<>&"']/g, '');
          loginDemoNotice.innerHTML = `
            <h4 style="font-size: 1.15rem; margin-bottom: 0.35rem;">Demo Portal Preview</h4>
            <p style="font-size: 0.86rem; color: var(--text-secondary); line-height: 1.6;">
              Credentials validated for <strong>${safeId}</strong> in local browser preview mode. Live project portal authentication requires connecting your backend service. For active client inquiries, contact <a href="mailto:contact@utkalateliers.com" style="color:var(--accent); text-decoration:underline;">contact@utkalateliers.com</a> or call <a href="tel:+919437000000" style="color:var(--accent); text-decoration:underline;">+91 94370 00000</a>.
            </p>
          `;
          loginDemoNotice.classList.add('show');
        }
      });
    }
  }
});
