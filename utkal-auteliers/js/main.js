/**
 * UTKAL ATELIERS — MAIN APPLICATION CONTROLLER (ENHANCED LUXURY EDITION)
 * Intersection Observer reveals, Automatic Hero Slider, Back to Top, Careers Form, and Journal Reader.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Intersection Observer for Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal, .reveal-fade-up, .reveal-fade-in, .reveal-fade-left, .reveal-fade-right, .reveal-scale, .reveal-clip');

  if (revealElements.length > 0) {
    if (prefersReducedMotion) {
      revealElements.forEach(el => el.classList.add('is-revealed'));
    } else {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
      });

      revealElements.forEach(el => revealObserver.observe(el));
    }
  }

  // 2. Automatic Hero Carousel with Touch Swipe Support (Home page)
  const heroSlider = document.querySelector('.hero-cinema');
  if (heroSlider) {
    const slides = heroSlider.querySelectorAll('.hero-slide');
    const dots = heroSlider.querySelectorAll('.hero-dot');
    const counterCurrent = heroSlider.querySelector('.hero-counter-current, .current-slide');
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval = null;
    let resumeTimeout = null;
    let touchStartX = 0;
    let touchEndX = 0;

    const goToSlide = (index) => {
      if (totalSlides === 0) return;
      slides[currentSlide].classList.remove('active');
      if (dots[currentSlide]) dots[currentSlide].classList.remove('active');

      currentSlide = (index + totalSlides) % totalSlides;

      slides[currentSlide].classList.add('active');
      if (dots[currentSlide]) dots[currentSlide].classList.add('active');
      if (counterCurrent) {
        counterCurrent.textContent = String(currentSlide + 1).padStart(2, '0');
      }
    };

    const nextSlide = () => goToSlide(currentSlide + 1);
    const prevSlide = () => goToSlide(currentSlide - 1);

    // Reliable 4.0-second auto-slide cycle
    const startAutoSlide = () => {
      if (totalSlides > 1) {
        stopAutoSlide();
        slideInterval = setInterval(nextSlide, 4200);
      }
    };

    const stopAutoSlide = () => {
      if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
      }
      if (resumeTimeout) {
        clearTimeout(resumeTimeout);
        resumeTimeout = null;
      }
    };

    // Click on pagination dots
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', (e) => {
        e.preventDefault();
        goToSlide(idx);
        stopAutoSlide();
        resumeTimeout = setTimeout(startAutoSlide, 3000);
      });
    });

    // Touch swipe support for mobile
    heroSlider.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoSlide();
    }, { passive: true });

    heroSlider.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      resumeTimeout = setTimeout(startAutoSlide, 2000);
    }, { passive: true });

    const handleSwipe = () => {
      const swipeDistance = touchEndX - touchStartX;
      if (Math.abs(swipeDistance) > 35) {
        if (swipeDistance < 0) {
          nextSlide(); // Swiped left -> next
        } else {
          prevSlide(); // Swiped right -> prev
        }
      }
    };

    // When mouse moves or leaves, ensure slider keeps running automatically
    heroSlider.addEventListener('mouseleave', startAutoSlide);

    // Initial launch
    startAutoSlide();
  }

  // 3. Back to Top Button
  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  // 4. Smooth scrolling for internal anchors
  const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
  anchorLinks.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        targetElem.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start'
        });
      }
    });
  });

  // 5. Journal Reader Modal (for journal.html)
  const journalModal = document.getElementById('journalReaderModal');
  const journalCards = document.querySelectorAll('[data-journal-id]');
  const journalCloseBtn = document.getElementById('journalCloseBtn');

  const journalArticlesData = {
    'stone-light': {
      title: 'The Poetry of Stone & Light: Translating Odisha’s Sacred Architecture into Contemporary Interiors',
      date: 'OCTOBER 2025',
      category: 'ARCHITECTURAL INSPIRATION',
      readTime: '6 MIN READ',
      image: 'assets/images/image-11.png',
      content: `
        <p class="text-lead" style="margin-bottom:1.5rem; font-style:italic;">How the colossal stone craftsmanship and mathematical sacred geometry of the 13th-century Konark Sun Temple inform modern, minimalist spatial sanctuaries.</p>
        <p style="margin-bottom:1.25rem;">Odisha's architectural legacy is monumental, rooted in an extraordinary command of sandstone, basalt, and celestial alignments. In ancient Kalinga temple architecture, space is not merely an empty volume to be enclosed; it is an orchestrated sequence of sensory experiences designed to evoke reverence, stillness, and elevation.</p>
        <p style="margin-bottom:1.25rem;">At Utkal Ateliers, our central creative inquiry is: how can this profound architectural heritage live dynamically within 21st-century residential and commercial environments without descending into folkloric pastiche?</p>
        <blockquote style="border-left: 2px solid var(--accent); padding-left: 1.5rem; margin: 2rem 0; font-family: var(--font-heading); font-size: 1.4rem; font-style: italic; color: var(--text-primary);">
          "True architectural heritage is not about replicating historical ornament; it is about recapturing the emotional resonance of proportion, raw materiality, and light."
        </blockquote>
        <p style="margin-bottom:1.25rem;">The answer lies in textural honesty and light curation. In projects like <em>The Konark Sun Pavilion</em>, we commission native master sculptors to carve authentic Khandolite stone reliefs of the Konark Chakra, placing them not as decorative souvenirs, but as structural anchors integrated directly into the wall assembly. By sweeping warm, concealed cove lighting across the carved stone surfaces, the deep reliefs cast soft shadows that evolve as ambient daylight fades.</p>
        <p style="margin-bottom:1.25rem;">Coupled with minimalist fluted timber millwork, natural jute floor coverings, and unadorned glass apertures looking out onto tropical courtyards, the result is a serene architectural dialogue: ancient gravity meeting modern weightlessness.</p>
      `
    },
    'tactile-restraint': {
      title: 'Tactile Restraint: Why Minimalist Interiors Require Richest Textures',
      date: 'SEPTEMBER 2025',
      category: 'MATERIAL SELECTION',
      readTime: '4 MIN READ',
      image: 'assets/images/image-1.png',
      content: `
        <p class="text-lead" style="margin-bottom:1.5rem; font-style:italic;">When color is subdued and ornamentation stripped away, texture becomes the sole narrator of luxury.</p>
        <p style="margin-bottom:1.25rem;">Minimalism is frequently misunderstood as emptiness or cold, clinical austerity. Yet in true luxury interior architecture, minimalism represents an uncompromising distillation: an intentional reduction that forces every remaining surface to speak with profound clarity.</p>
        <p style="margin-bottom:1.25rem;">In our Kolkata and Bhubaneswar residences, we employ a philosophy of 'tactile restraint.' A monochromatic palette of warm alabaster, bone, and stone is brought to life through radical contrasts in surface finishes: rough-hewn stone sitting alongside microcement, open-grain fluted teak contrasting with buttery Italian aniline leather, and handloom linen drapes filtering natural sunbeams.</p>
        <p style="margin-bottom:1.25rem;">Touch is our most intimate architectural sense. A space designed with tactile restraint invites the hand to linger—on a chiseled basalt edge, a warm wooden credenza, or a cool honed marble surface.</p>
      `
    },
    'carved-sandstone': {
      title: 'The Revival of Hand-Carved Sandstone in Modern Living Spaces',
      date: 'AUGUST 2025',
      category: 'CRAFTSMANSHIP',
      readTime: '5 MIN READ',
      image: 'assets/images/image-10.png',
      content: `
        <p class="text-lead" style="margin-bottom:1.5rem; font-style:italic;">Bridging the gap between generational artisan guilds and precision architectural CAD detailing.</p>
        <p style="margin-bottom:1.25rem;">Odisha's stone carvers are heirs to an unbroken lineage that built some of humanity’s greatest monuments. Yet in an era dominated by synthetic claddings and printed composites, authentic stonecraft has often been relegated to temples or garden statues.</p>
        <p style="margin-bottom:1.25rem;">Utkal Ateliers collaborates directly with generational stone carvers in Lalitgiri and Puri. By pairing our studio's architectural blueprints with their intuitive mastery of the chisel, we create bespoke monolithic installations: freestanding stone fire tables, fluted sandstone entry portals, and geometric jaali screens that regulate thermal comfort while casting mesmerizing shadow plays across polished floors.</p>
      `
    },
    'double-height': {
      title: 'Light as an Architectural Material: Mastering Double-Height Volumes',
      date: 'JULY 2025',
      category: 'SPACE PLANNING',
      readTime: '5 MIN READ',
      image: 'assets/images/atrium-living.png',
      content: `
        <p class="text-lead" style="margin-bottom:1.5rem; font-style:italic;">How vertical scale and stratified lighting convert cavernous spaces into intimate, human-centered sanctuaries.</p>
        <p style="margin-bottom:1.25rem;">Double-height living rooms can easily feel intimidating or echoey if handled without careful architectural stratification. Our approach divides double-height volumes into three distinct experiential zones: the grounded human zone (0-8 feet), the transitional acoustic zone (8-16 feet), and the celestial lighting crown (16+ feet).</p>
        <p style="margin-bottom:1.25rem;">By introducing cantilevered timber mezzanine planes and sculptural ring chandeliers, we ground the gaze while honoring the inspirational vertical grandeur of the architecture.</p>
      `
    },
    'biophilic-luxury': {
      title: 'Biophilic Luxury: Seamlessly Integrating Indoor Courtyards',
      date: 'JUNE 2025',
      category: 'MODERN LIVING',
      readTime: '4 MIN READ',
      image: 'assets/images/image-2.png',
      content: `
        <p class="text-lead" style="margin-bottom:1.5rem; font-style:italic;">Reinterpreting the traditional Indian 'Aangan' courtyard for contemporary residences.</p>
        <p style="margin-bottom:1.25rem;">The internal courtyard has existed for millennia in tropical Indian architecture as a climate moderator and spiritual center. In modern luxury homes, we re-imagine this courtyard as a living sculptural installation: indoor ficus trees rising alongside cantilevered open-tread staircases, illuminated by continuous skylight ribbons.</p>
        <p style="margin-bottom:1.25rem;">Living with living plants, circulating breezes, and natural rainwater sounds fundamentally shifts circadian well-being and elevates daily domestic rituals.</p>
      `
    },
    'executive-atelier': {
      title: 'The Ergonomics of the Modern Executive Atelier',
      date: 'MAY 2025',
      category: 'COMMERCIAL DESIGN',
      readTime: '4 MIN READ',
      image: 'assets/images/quad-study.png',
      content: `
        <p class="text-lead" style="margin-bottom:1.5rem; font-style:italic;">Designing high-performance private workspaces that exude domestic warmth and intellectual authority.</p>
        <p style="margin-bottom:1.25rem;">The contemporary executive suite is no longer a generic sterile boardroom. Today’s leaders require spaces that facilitate deep solitary focus alongside intimate collaborative dialogues. We utilize warm acoustic slatting, concealed cable channels, integrated bespoke book shelving, and sculptural task illumination to create offices that inspire clear, decisive thinking.</p>
      `
    }
  };

  if (journalModal && journalCards.length > 0) {
    const openJournalArticle = (articleId) => {
      const data = journalArticlesData[articleId];
      if (!data) return;

      const titleEl = journalModal.querySelector('.modal-article-title');
      const metaEl = journalModal.querySelector('.modal-article-meta');
      const imgEl = journalModal.querySelector('.modal-article-img');
      const bodyEl = journalModal.querySelector('.modal-article-body');

      if (titleEl) titleEl.textContent = data.title;
      if (metaEl) metaEl.textContent = `${data.category} • ${data.date} • ${data.readTime}`;
      if (imgEl) {
        imgEl.src = data.image;
        imgEl.alt = data.title;
      }
      if (bodyEl) bodyEl.innerHTML = data.content;

      journalModal.classList.add('open');
      journalModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeJournalArticle = () => {
      journalModal.classList.remove('open');
      journalModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    journalCards.forEach(card => {
      card.addEventListener('click', (e) => {
        const articleId = card.getAttribute('data-journal-id');
        if (articleId) {
          e.preventDefault();
          openJournalArticle(articleId);
        }
      });
    });

    if (journalCloseBtn) {
      journalCloseBtn.addEventListener('click', closeJournalArticle);
    }

    journalModal.addEventListener('click', (e) => {
      if (e.target === journalModal) {
        closeJournalArticle();
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && journalModal.classList.contains('open')) {
        closeJournalArticle();
      }
    });
  }

  // 6. Careers Application Form & Quick Role Pre-Select (for careers.html)
  const careerForm = document.getElementById('careerApplicationForm');
  const careerRoleSelect = document.getElementById('careerRole');
  const applyRoleBtns = document.querySelectorAll('.apply-role-btn');
  const careerDemoNotice = document.getElementById('careerDemoNotice');

  if (applyRoleBtns.length > 0 && careerRoleSelect && careerForm) {
    applyRoleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const selectedRole = btn.getAttribute('data-role');
        if (selectedRole) {
          careerRoleSelect.value = selectedRole;
        }
        const formSection = document.getElementById('careerFormSection');
        if (formSection) {
          formSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
  }

  if (careerForm) {
    careerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('candidateName');
      const emailInput = document.getElementById('candidateEmail');
      const phoneInput = document.getElementById('candidatePhone');
      const portfolioInput = document.getElementById('candidatePortfolio');
      const noteInput = document.getElementById('candidateNote');

      let valid = true;
      const setErr = (input, errId, msg) => {
        const errEl = document.getElementById(errId);
        if (msg) {
          valid = false;
          input.classList.add('invalid');
          if (errEl) {
            errEl.textContent = msg;
            errEl.classList.add('visible');
          }
        } else {
          input.classList.remove('invalid');
          if (errEl) errEl.classList.remove('visible');
        }
      };

      setErr(nameInput, 'candidateNameError', nameInput.value.trim().length >= 2 ? '' : 'Please enter your full name.');
      setErr(emailInput, 'candidateEmailError', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()) ? '' : 'Please enter a valid email address.');
      setErr(phoneInput, 'candidatePhoneError', /^[\d\s+\-()]{8,16}$/.test(phoneInput.value.trim()) ? '' : 'Please enter a valid phone number.');
      setErr(careerRoleSelect, 'careerRoleError', careerRoleSelect.value ? '' : 'Please select an architectural discipline or role.');
      setErr(portfolioInput, 'candidatePortfolioError', portfolioInput.value.trim().length >= 5 ? '' : 'Please share a link to your portfolio or resume.');

      if (!valid) return;

      if (careerDemoNotice) {
        const escapeHtml = (str) => str.replace(/[<>&"']/g, '');
        const candidateName = escapeHtml(nameInput.value.trim());
        const roleLabel = escapeHtml(careerRoleSelect.options[careerRoleSelect.selectedIndex].text);

        careerDemoNotice.innerHTML = `
          <h4 style="font-size:1.25rem; margin-bottom:0.35rem;">Application Preview Ready</h4>
          <p style="font-size:0.9rem; color:var(--text-secondary); line-height:1.65; margin-bottom:1rem;">
            Thank you, <strong>${candidateName}</strong>. Your inquiry for <strong>${roleLabel}</strong> passed client-side validation. Because this static site operates without a backend server, nothing was transmitted or stored—please email your CV &amp; folio directly to <a href="mailto:contact@utkalateliers.com" style="color:var(--accent); text-decoration:underline;">contact@utkalateliers.com</a>.
          </p>
          <button type="button" id="resetCareerBtn" class="btn btn-outline" style="padding:0.6rem 1.4rem; font-size:0.78rem;">Reset Form</button>
        `;
        careerDemoNotice.classList.add('show');
        careerForm.style.display = 'none';

        const resetCareerBtn = document.getElementById('resetCareerBtn');
        if (resetCareerBtn) {
          resetCareerBtn.addEventListener('click', () => {
            careerForm.reset();
            careerForm.style.display = 'block';
            careerDemoNotice.classList.remove('show');
            careerDemoNotice.innerHTML = '';
          });
        }
      }
    });
  }
});
