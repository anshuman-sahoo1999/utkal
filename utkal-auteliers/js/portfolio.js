/**
 * UTKAL ATELIERS — PORTFOLIO & PROJECT DETAIL CONTROLLER
 * Handles category filtering, interactive project drawer/modal, and project data rendering.
 */

// Comprehensive Project Database
const projectsData = {
  'konark-pavilion': {
    title: 'The Konark Sun Pavilion',
    category: 'Residential',
    typeTag: 'Heritage Modern Architecture',
    location: 'Bhubaneswar, Odisha',
    year: '2025',
    image: 'assets/images/image-11.png',
    overview: 'A flagship private residence synthesizing centuries of Kalinga stonecraft with contemporary minimalist architecture. At the heart of the formal living salon stands a custom relief of the Konark Sun Temple Wheel carved from Khandolite sandstone, illuminated by indirect cove lighting and framed with hand-finished fluted teak.',
    concept: 'Harmonizing sacred geometry, temple proportions, and biophilic garden vistas. Warm amber lighting contrasts with monolithic stone textures, punctuated by authentic Pattachitra tapestry and meditative water basins.',
    area: '7,200 sq.ft',
    timeline: '16 Months',
    scope: 'Architectural Renovation, Interior Architecture & Curated Heritage Styling',
    materials: ['Khandolite Sandstone', 'Burma Teak', 'Aged Brass', 'Handloom Jute Rugs', 'Bell Metal Craft'],
    related: ['saura-heritage', 'villa-seraphina']
  },
  'villa-seraphina': {
    title: 'Villa Seraphina Cantilever',
    category: 'Residential',
    typeTag: 'Contemporary Residence',
    location: 'Puri Coastal Enclave',
    year: '2025',
    image: 'assets/images/image-2.png',
    overview: 'A breathtaking double-height coastal sanctuary defined by a sculptural floating steel-and-timber staircase, rough-hewn stone feature walls, and an integrated indoor garden courtyard. Floor-to-ceiling glass pavilions open to sea breezes and tropical greenery.',
    concept: 'Blurring the boundary between coastal nature and monumental interior volumes. Rich walnut soffits warm the expansive concrete floors, creating an atmosphere of quiet grandeur.',
    area: '9,400 sq.ft',
    timeline: '18 Months',
    scope: 'Comprehensive Architecture & Turnkey Interior Architecture',
    materials: ['Exposed River Stone', 'Smoked Oak', 'Polished Terrazzo', 'Brushed Bronze', 'Linen Drapery'],
    related: ['konark-pavilion', 'monolith-living']
  },
  'monolith-living': {
    title: 'The Monolith Living Suite',
    category: 'Residential',
    typeTag: 'Modern Living Space',
    location: 'Kolkata',
    year: '2024',
    image: 'assets/images/image-1.png',
    overview: 'An urban penthouse designed around principles of organic minimalism. Features a custom hand-carved monolithic volcanic stone cocktail table, low-slung linen sectional seating, fluted timber acoustic partitions, and deep warm timber ceiling beams.',
    concept: 'Creating an oasis of tranquility amidst urban intensity. Every texture is tactile and warm, celebrating the natural variations of timber grain and stone veining under soft perimeter illumination.',
    area: '4,500 sq.ft',
    timeline: '9 Months',
    scope: 'Space Optimization, Custom Millwork & Interior Styling',
    materials: ['Honed Basalt Stone', 'Fluted Teak', 'Unbleached Belgian Linen', 'Microcement Floors'],
    related: ['sanctuary-bedroom', 'terrazzo-culinary']
  },
  'sanctuary-bedroom': {
    title: 'The Zen Sanctuary Suite',
    category: 'Interior Styling',
    typeTag: 'Minimalist Bedroom',
    location: 'Bhubaneswar',
    year: '2025',
    image: 'assets/images/image-3.png',
    overview: 'A serene master retreat designed for restorative sleep and mindful living. Features a custom upholstered linen platform bed, fluted walnut headboard with recessed amber LED wash, earthen wall plasters, and private balcony garden views.',
    concept: 'Wabi-sabi elegance meets architectural precision. Minimal visual clutter allows daylight and garden silhouettes to become dynamic art across the neutral textured walls.',
    area: '1,200 sq.ft',
    timeline: '5 Months',
    scope: 'Master Suite Interior Architecture & Custom Furniture Design',
    materials: ['Earthen Clay Plaster', 'Fluted Walnut', 'Raw Silk Cushions', 'Boucle Upholstery', 'Brushed Brass Pendants'],
    related: ['monolith-living', 'emerald-suite']
  },
  'terrazzo-culinary': {
    title: 'Terrazzo & Fluted Timber Culinary Island',
    category: 'Residential',
    typeTag: 'Contemporary Kitchen',
    location: 'Bengaluru',
    year: '2024',
    image: 'assets/images/quad-kitchen.png',
    overview: 'An open-concept gourmet kitchen and entertaining bar anchored by a monolithic Calacatta marble island with fluted timber skirts and warm under-counter glow. Custom matte cabinetry conceals premium built-in refrigeration and chef-grade appliances.',
    concept: 'Transforming the kitchen into the artistic centerpiece of the home. Functional prep surfaces seamlessly convert to social gathering counters with counter-height leather stools.',
    area: '850 sq.ft',
    timeline: '4 Months',
    scope: 'Modular Kitchen Architecture, Lighting Scheme & Hardware Curation',
    materials: ['Calacatta Gold Marble', 'Fluted White Oak', 'Matte Charcoal Polyurethane', 'Brushed Brass Pendants'],
    related: ['vanguard-corporate', 'villa-seraphina']
  },
  'vanguard-corporate': {
    title: 'Vanguard Atelier & Executive Boardroom',
    category: 'Commercial',
    typeTag: 'Boutique Commercial Interior',
    location: 'Hyderabad',
    year: '2025',
    image: 'assets/images/quad-boardroom.png',
    overview: 'A bespoke corporate headquarters for a private investment firm. Featuring an expansive solid walnut boardroom table, frameless acoustically insulated glass partitions, marble media walls, and custom leather executive armchairs.',
    concept: 'Conveying enduring stability and progressive design excellence. Soft concealed cove illumination replaces harsh office troffers, fostering high-level strategic deliberation in serene comfort.',
    area: '5,200 sq.ft',
    timeline: '8 Months',
    scope: 'Commercial Planning, Acoustic Engineering & Turnkey Fit-out',
    materials: ['Live-Edge Walnut', 'Statuario Marble', 'Acoustic Slat Paneling', 'Italian Cognac Leather'],
    related: ['terrazzo-culinary', 'saura-heritage']
  },
  'saura-heritage': {
    title: 'The Saura Heritage Lounge',
    category: 'Hospitality',
    typeTag: 'Boutique Lounge & Salon',
    location: 'Bhubaneswar',
    year: '2025',
    image: 'assets/images/image-10.png',
    overview: 'An authentic cultural hospitality salon featuring handcrafted Saura tribal wall murals, Lord Jagannath Pattachitra art panels, stone carved Odissi dancer statues, and brass Urlis with fresh floating blooms. Cane-woven cabinetry brings warmth to the bespoke media center.',
    concept: 'Celebrating indigenous Odishan artistic traditions in a high-luxury contemporary architectural setting. Modern geometry provides a disciplined frame for ancient folk arts.',
    area: '2,800 sq.ft',
    timeline: '7 Months',
    scope: 'Hospitality Interior Architecture, Folk Art Commission & Custom Lighting',
    materials: ['Terracotta Wash', 'Woven Natural Cane', 'Hand-hammered Brass', 'Jute Cordage', 'Teak Wood'],
    related: ['konark-pavilion', 'emerald-suite']
  },
  'emerald-suite': {
    title: 'The Emerald Botanical Suite',
    category: 'Residential',
    typeTag: 'Luxury Master Apartment',
    location: 'Kolkata',
    year: '2025',
    image: 'assets/images/image-9.png',
    overview: 'A vibrant yet grounded luxury residence featuring deep forest green accent walls, sculptural circular brass chandeliers, warm saffron velvet accents, and an open layout integrating executive study and dining.',
    concept: 'Infusing regal Indian jewel tones into an otherwise understated minimalist envelope. Generous natural light from floor-to-ceiling balcony glazing animates the rich botanical hues.',
    area: '3,800 sq.ft',
    timeline: '10 Months',
    scope: 'Complete Turnkey Renovation, Custom Furniture & Curated Art',
    materials: ['Sage & Olive Velvet', 'Brushed Brass Rings', 'Bidasar Green Marble', 'Natural Cane Weave'],
    related: ['monolith-living', 'sanctuary-bedroom']
  },
  'slate-marble': {
    title: 'The Slate & Fluted Oak Residence',
    category: 'Residential',
    typeTag: 'Luxury Penthouse',
    location: 'Bhubaneswar, Odisha',
    year: '2024',
    image: 'assets/images/image-8.png',
    overview: 'An airy luxury apartment featuring full-height backlit fluted wood wall paneling, a book-matched silver travertine TV credenza, mustard velvet pouf accents, and sweeping glass views over tranquil botanical canopies.',
    concept: 'Linear rhythm and tactile depth. Vertical timber slats draw the eye upward to amplify vertical volume, while soft atmospheric lighting creates an intimate evening sanctuary.',
    area: '4,100 sq.ft',
    timeline: '11 Months',
    scope: 'Interior Architecture, Architectural Lighting & Millwork',
    materials: ['Silver Travertine', 'Natural White Oak', 'Ochre Velvet', 'Matte Black Aluminum'],
    related: ['villa-seraphina', 'vanguard-corporate']
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Portfolio Category Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterBtns.length > 0 && portfolioItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active filter button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        portfolioItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
            item.style.opacity = '0';
            item.style.transform = 'translateY(15px)';
            setTimeout(() => {
              item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            }, 50);
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // 2. Project Detail Modal Renderer & Listeners
  const modalBackdrop = document.querySelector('.modal-backdrop');
  const modalCloseBtn = document.querySelector('.modal-close-btn');
  const projectCards = document.querySelectorAll('[data-project-id]');

  if (modalBackdrop) {
    const openProjectModal = (projectId) => {
      const data = projectsData[projectId];
      if (!data) return;

      // Populate Modal Elements
      const heroImg = modalBackdrop.querySelector('.modal-hero-img');
      const tags = modalBackdrop.querySelector('.modal-tags');
      const title = modalBackdrop.querySelector('.modal-title');
      const locationYear = modalBackdrop.querySelector('.modal-location-year');
      const overview = modalBackdrop.querySelector('.modal-overview');
      const concept = modalBackdrop.querySelector('.modal-concept');
      const area = modalBackdrop.querySelector('.modal-spec-area');
      const timeline = modalBackdrop.querySelector('.modal-spec-timeline');
      const scope = modalBackdrop.querySelector('.modal-spec-scope');
      const paletteContainer = modalBackdrop.querySelector('.modal-palette');

      if (heroImg) {
        heroImg.src = data.image;
        heroImg.alt = data.title;
      }
      if (tags) tags.textContent = `${data.category} / ${data.typeTag}`;
      if (title) title.textContent = data.title;
      if (locationYear) locationYear.textContent = `${data.location} — ${data.year}`;
      if (overview) overview.textContent = data.overview;
      if (concept) concept.textContent = data.concept;
      if (area) area.textContent = data.area;
      if (timeline) timeline.textContent = data.timeline;
      if (scope) scope.textContent = data.scope;

      if (paletteContainer) {
        paletteContainer.innerHTML = '';
        data.materials.forEach(mat => {
          const pill = document.createElement('span');
          pill.className = 'palette-pill';
          pill.textContent = mat;
          paletteContainer.appendChild(pill);
        });
      }

      // Open Modal
      modalBackdrop.classList.add('open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeProjectModal = () => {
      modalBackdrop.classList.remove('open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    // Attach click triggers to cards
    projectCards.forEach(card => {
      card.addEventListener('click', (e) => {
        // Prevent default if it's an anchor with hash or project ID
        const targetId = card.getAttribute('data-project-id');
        if (targetId) {
          e.preventDefault();
          openProjectModal(targetId);
        }
      });
    });

    // Close button click
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeProjectModal);
    }

    // Backdrop click close
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) {
        closeProjectModal();
      }
    });

    // Escape key close
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
        closeProjectModal();
      }
    });
  }
});
