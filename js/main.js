/* =============================================================
   AMK COOLING PRIVATE LIMITED
   Production JavaScript — v2.0
   ============================================================= */

'use strict';

/* ── 1. STICKY HEADER ────────────────────────────────────────── */
(function () {
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ── 2. MOBILE NAV TOGGLE ────────────────────────────────────── */
(function () {
  const hamburger = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
    hamburger.classList.toggle('active', open);
  });

  // Close on link click
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* ── 3. ACTIVE NAV LINK ON SCROLL ───────────────────────────── */
(function () {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a, .mobile-nav a');

  const highlight = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  };

  window.addEventListener('scroll', highlight, { passive: true });
})();

/* ── 4. AOS INITIALISE ───────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 750, easing: 'ease-out-quad', once: true, offset: 60 });
  }
});

/* ── 5. SWIPER — BEST SELLERS ────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-bestsellers')) {
    new Swiper('.swiper-bestsellers', {
      loop: true,
      spaceBetween: 24,
      autoplay: { delay: 4000, disableOnInteraction: false },
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
      },
      breakpoints: {
        0:   { slidesPerView: 1 },
        576: { slidesPerView: 2 },
        992: { slidesPerView: 3 }
      }
    });
  }
});

/* ── 6. ANIMATED COUNTERS ────────────────────────────────────── */
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const animate = (el) => {
    const target   = +el.getAttribute('data-count');
    const suffix   = el.getAttribute('data-suffix') || '';
    const duration = 1800;
    const step     = Math.max(1, Math.ceil(target / (duration / 16)));
    let current    = 0;

    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + suffix;
      if (current < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
})();

/* ── 7. BRANDS INFINITE TRACK CLONE ─────────────────────────── */
(function () {
  const track = document.getElementById('brands-track');
  if (!track) return;
  const items = Array.from(track.children);
  items.forEach(item => track.appendChild(item.cloneNode(true)));
})();

/* ── 8. FEATURED PRODUCTS TABS ───────────────────────────────── */
(function () {
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(`panel-${target}`);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* ── 9. BEFORE / AFTER SLIDER ────────────────────────────────── */
(function () {
  const box    = document.getElementById('comp-box');
  if (!box) return;

  const after  = box.querySelector('.comp-after');
  const handle = box.querySelector('.comp-handle');
  let dragging = false;

  const setPosition = (clientX) => {
    const rect = box.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    pct = Math.max(2, Math.min(98, pct));
    after.style.width  = pct + '%';
    handle.style.left  = pct + '%';
  };

  // Mouse
  handle.addEventListener('mousedown', () => { dragging = true; });
  window.addEventListener('mouseup',   () => { dragging = false; });
  window.addEventListener('mousemove', e => { if (dragging) setPosition(e.clientX); });

  // Touch
  handle.addEventListener('touchstart', () => { dragging = true; }, { passive: true });
  window.addEventListener('touchend',   () => { dragging = false; });
  window.addEventListener('touchmove',  e => {
    if (dragging && e.touches[0]) setPosition(e.touches[0].clientX);
  }, { passive: true });

  // Init at 50%
  setPosition(box.getBoundingClientRect().left + box.offsetWidth * 0.5);
})();

/* ── 10. GALLERY LIGHTBOX & FILTERING ───────────────────────── */
(function () {
  const tabs    = document.querySelectorAll('.gf-tab');
  const items   = document.querySelectorAll('.gp-item');
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lb-img');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc  = document.getElementById('lb-desc');
  const lbClose = document.getElementById('lb-close');
  if (!items.length) return;

  // Filter logic
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;
      items.forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.classList.remove('gp-hidden');
        } else {
          item.classList.add('gp-hidden');
        }
      });

      // Re-trigger AOS refresh if needed
      if (typeof AOS !== 'undefined') {
        AOS.refresh();
      }
    });
  });

  // Lightbox logic
  const open = (src, title, desc) => {
    if (!lb || !lbImg) return;
    lbImg.src         = src;
    lbTitle.textContent = title || '';
    lbDesc.textContent  = desc || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    if (!lb || !lbImg) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbImg.src = '';
  };

  items.forEach(item => {
    item.addEventListener('click', () => {
      open(item.dataset.src, item.dataset.title, item.dataset.desc);
    });
    item.setAttribute('tabindex', '0');
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter') open(item.dataset.src, item.dataset.title, item.dataset.desc);
    });
  });

  if (lbClose) lbClose.addEventListener('click', close);
  if (lb) {
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ── 11. FAQ ACCORDION ───────────────────────────────────────── */
(function () {
  const items = document.querySelectorAll('.faq-item');
  items.forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ── 12. BOOKING FORM ────────────────────────────────────────── */
(function () {
  const form     = document.getElementById('booking-form');
  const status   = document.getElementById('form-status');
  const submitBtn = document.getElementById('btn-submit');
  const quoteBtn  = document.getElementById('btn-quote');
  if (!form) return;

  const showMsg = (text, type) => {
    status.textContent  = text;
    status.className    = 'form-status-msg ' + type;
    status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    setTimeout(() => {
      status.className = 'form-status-msg';
      status.textContent = '';
    }, 7000);
  };

  const validate = () => {
    const f = {
      name:    document.getElementById('f-name').value.trim(),
      phone:   document.getElementById('f-phone').value.trim(),
      city:    document.getElementById('f-city').value.trim(),
      product: document.getElementById('f-product').value,
      purpose: document.getElementById('f-purpose').value,
      brand:   document.getElementById('f-brand').value,
      date:    document.getElementById('f-date').value,
    };

    if (!f.name)    { showMsg('Please enter your full name.', 'error'); return null; }
    if (!f.phone || f.phone.replace(/\D/g,'').length < 10) {
      showMsg('Please enter a valid 10-digit phone number.', 'error'); return null;
    }
    if (!f.city)    { showMsg('Please enter your city or locality.', 'error'); return null; }
    if (!f.product) { showMsg('Please select a product category.', 'error'); return null; }
    if (!f.purpose) { showMsg('Please select a service type.', 'error'); return null; }
    if (!f.brand)   { showMsg('Please select a brand.', 'error'); return null; }
    if (!f.date)    { showMsg('Please select a preferred date.', 'error'); return null; }

    return f;
  };

  const submit = (actionType) => {
    const f = validate();
    if (!f) return;

    [submitBtn, quoteBtn].forEach(b => { if (b) { b.disabled = true; b.textContent = 'Processing…'; } });

    setTimeout(() => {
      const email = document.getElementById('f-email').value.trim();
      if (actionType === 'quote') {
        showMsg(
          `Thank you, ${f.name}! Your custom quotation request for ${f.brand} ${f.product} has been received. ` +
          `We will prepare a detailed quote and reach you at ${f.phone}${email ? ` or ${email}` : ''} within 30 minutes.`,
          'success'
        );
      } else {
        showMsg(
          `Booking confirmed, ${f.name}! Your doorstep ${f.purpose} appointment for ${f.brand} ${f.product} ` +
          `on ${f.date} in ${f.city} has been registered. Our coordinator will call you at ${f.phone} to confirm the time slot.`,
          'success'
        );
      }
      form.reset();
      [submitBtn, quoteBtn].forEach(b => {
        if (b) { b.disabled = false; b.textContent = b.id === 'btn-submit' ? 'Book Service Now' : 'Get Free Quote'; }
      });
    }, 1400);
  };

  form.addEventListener('submit', e => { e.preventDefault(); submit('book'); });
  quoteBtn?.addEventListener('click', e => { e.preventDefault(); submit('quote'); });
})();

/* ── 13. BACK TO TOP ─────────────────────────────────────────── */
(function () {
  const btn = document.getElementById('back-top');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 300);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ── 14. AI CHAT WIDGET ──────────────────────────────────────── */
(function () {
  const launcher = document.getElementById('chat-launcher');
  const widget   = document.getElementById('chat-widget');
  const closeBtn = document.getElementById('chat-close');
  const body     = document.getElementById('chat-body');
  const opts     = document.querySelectorAll('.chat-opt');
  if (!launcher || !widget) return;

  const RESPONSES = {
    buy:     'Great choice! Browse our Featured Products section for Air Conditioners, Refrigerators, and Washing Machines. Use the "Get Quote" button on any product card and we will send you competitive pricing within 30 minutes.',
    service: 'We provide expert doorstep repairs for all brands. Please fill in the Service Booking form below with your address, appliance type, and preferred date. Our technician will visit and fix the issue on-site.',
    amc:     'Our AMC plans (Silver, Gold & Platinum) include preventive maintenance, gas top-ups, jet cleaning, and priority support. Scroll to the AMC section to compare plans, then call +91 90256 06584 to enroll.',
    quote:   'For a free detailed quotation, fill the form in the Contact section or call us directly at +91 90256 06584. We will respond within 30 minutes on working days.',
    contact: 'You can reach us Monday–Saturday, 9 AM–8 PM. Call: +91 90256 06584, or click the WhatsApp button on the left side of your screen for instant messaging. Emergency AMC support is available on Sundays.',
  };

  const addMsg = (text, role) => {
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    div.innerHTML = text;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
  };

  const showTyping = () => {
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.id = 'typing';
    div.innerHTML = '<em style="color:#94a3b8">Typing…</em>';
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
    return div;
  };

  launcher.addEventListener('click', () => widget.classList.toggle('open'));
  closeBtn?.addEventListener('click', () => widget.classList.remove('open'));

  opts.forEach(opt => {
    opt.addEventListener('click', () => {
      const key    = opt.dataset.opt;
      const label  = opt.textContent.trim();
      addMsg(label, 'user');

      const typing = showTyping();
      setTimeout(() => {
        typing.remove();
        addMsg(RESPONSES[key] || 'Thank you for contacting AMK Cooling. Call us at +91 90256 06584 for immediate assistance.', 'bot');
      }, 1100);
    });
  });
})();

/* ── 15. PRODUCT SUB-TYPE FILTER TABS ───────────────────────── */
(function () {
  // Generic helper: setup subtype filter for a panel
  function setupSubtypeFilter(tabContainerId, dataAttr, cardSelector) {
    const tabContainer = document.getElementById(tabContainerId);
    if (!tabContainer) return;

    const btns  = tabContainer.querySelectorAll('.subtype-btn');
    const cards = document.querySelectorAll(cardSelector);

    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterVal = btn.dataset[dataAttr];

        // Update active button
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Show/hide cards
        cards.forEach(card => {
          const cardType = card.dataset[dataAttr];
          if (filterVal === 'all' || cardType === filterVal) {
            card.classList.remove('prod-hidden');
          } else {
            card.classList.add('prod-hidden');
          }
        });

        if (typeof AOS !== 'undefined') AOS.refresh();
      });
    });
  }

  // AC Panel — data-ac-type
  setupSubtypeFilter('ac-type-tabs',     'acType',     '#panel-ac .prod-card');
  // Fridge Panel — data-fridge-type
  setupSubtypeFilter('fridge-type-tabs', 'fridgeType', '#panel-fridge .prod-card');
  // Washer Panel — data-washer-type
  setupSubtypeFilter('washer-type-tabs', 'washerType', '#panel-washer .prod-card');
})();

/* ── 16. APPLIANCE TYPE DETAILS MODAL (POPUP) ────────────────── */
(function () {
  const TYPE_DETAILS_DATA = {
    split: {
      title: 'Inverter Split Air Conditioner',
      badge: 'Split AC',
      image: 'images/ac_split_type.png',
      desc: 'Sleek wall-mounted indoor units designed for high-efficiency cooling, silent operation, and smart temperature regulation in residential and office rooms.',
      specs: [
        'High Energy Efficiency (up to 5-Star BEE rating)',
        'Dual inverter compressor saves up to 60% electricity',
        'Advanced PM 2.5 and anti-bacterial air filtration',
        'Smart control via Wi-Fi (Alexa/Google Home compatible)',
        '10-year manufacturer compressor warranty'
      ]
    },
    window: {
      title: 'Inverter Window Air Conditioner',
      badge: 'Window AC',
      image: 'images/ac_window_type.png',
      desc: 'Compact, powerful single-unit ACs that fit directly into window frames. Highly cost-effective and ideal for small to medium-sized rooms.',
      specs: [
        'Simple, hassle-free single-window installation',
        'Inverter rotary compressors for low noise operations',
        'Durable copper condenser coils for longer operational life',
        'High ambient cooling (works efficiently up to 52°C)',
        '5-year manufacturer compressor warranty'
      ]
    },
    cassette: {
      title: '4-Way Ceiling Cassette AC',
      badge: 'Cassette AC',
      image: 'images/ac_cassette_type.png',
      desc: 'Ceiling-recessed cooling systems providing 360-degree uniform airflow, perfect for large open spaces, offices, showrooms, and commercial venues.',
      specs: [
        'Elegant, unobtrusive ceiling-integrated layout',
        '4-way auto airflow swing for even cooling distribution',
        'Built-in condensation drain pump with high lift capability',
        'Low operational noise with optimized turbo-fan blades',
        'Heavy-duty cooling with official multi-year warranty'
      ]
    },
    double: {
      title: 'Frost-Free Double Door Refrigerator',
      badge: 'Double Door Refrigerator',
      image: 'images/fridge_silver_dd.png',
      desc: 'Spacious dual-compartment refrigerators with separate freezer and fresh food zones, preventing ice buildup automatically.',
      specs: [
        'Advanced smart-cooling with multi-airflow vents',
        'Convertible zones (freezer to fridge switch)',
        'Digital inverter compressor runs quiet and saves power',
        'Toughened glass shelves supporting up to 175kg',
        '10-year manufacturer compressor warranty'
      ]
    },
    single: {
      title: 'Direct Cool Single Door Refrigerator',
      badge: 'Single Door Refrigerator',
      image: 'images/fridge_black_glass.png',
      desc: 'Energy-efficient and compact refrigerators featuring direct-cool technology, best for small families, couples, and limited kitchen spaces.',
      specs: [
        'Extremely energy efficient with lowest power usage',
        'Up to 24-day garden freshness lock technology',
        'Super-fast ice making (ready in under 108 minutes)',
        'Stabilizer-free operation protects against voltage swings',
        '10-year manufacturer compressor warranty'
      ]
    },
    sbs: {
      title: 'Premium Side-by-Side Refrigerator',
      badge: 'Side-by-Side Fridge',
      image: 'images/fridge_sbs.png',
      desc: 'Luxury high-capacity refrigerators with side-by-side doors and smart digital control panel, providing ultimate storage space and style.',
      specs: [
        'Massive capacity range (500L to 700L)',
        'Triple cooling technology maintains optimal humidity',
        'Thin-wall insulation increases interior storage space',
        'In-built water dispenser and automatic ice maker',
        'Premium metal finishes and smart home connectivity'
      ]
    },
    front: {
      title: 'Fully Automatic Front Load Washer',
      badge: 'Front Load Washing Machine',
      image: 'images/washer_frontload_lg.png',
      desc: 'Premium drum washing machines that wash clothes gently using tumble motion, built-in heaters, and intelligent washing programmes.',
      specs: [
        'AI Direct Drive motor optimizes wash movements per fabric',
        'Hygienic steam wash removes 99.9% allergens and bacteria',
        'High spin speeds (up to 1400 RPM) for faster drying',
        'Saves up to 45% water and 30% electricity',
        '10-year manufacturer motor warranty'
      ]
    },
    top: {
      title: 'Fully Automatic Top Load Washer',
      badge: 'Top Load Washing Machine',
      image: 'images/washer_topload_samsung.png',
      desc: 'Convenient top-loading automatic washing machines featuring advanced pulsator technology, perfect for easy loading and unloading.',
      specs: [
        'Inverter motors for low noise and long operational life',
        'Wobble technology prevents fabric tangles and friction damage',
        'Eco tub-clean mode removes dirt/residues automatically',
        'Soft-closing transparent glass lid for safety and aesthetics',
        '10-year manufacturer motor warranty'
      ]
    },
    semi: {
      title: 'Twin-Tub Semi-Automatic Washer',
      badge: 'Semi-Automatic Washing Machine',
      image: 'images/washer_semiauto.png',
      desc: 'Traditional dual-tub washing machines featuring separate washing and spin drying sections, giving you complete manual control over washing.',
      specs: [
        'Highly budget-friendly with zero water pressure requirements',
        'Fast high-speed spin drying saving external drying time',
        'Rust-proof plastic body for ultimate product durability',
        'Heavy-duty pulsator handles thick fabrics like blankets',
        'Comes with full brand manufacturer warranty'
      ]
    }
  };

  const modal = document.getElementById('type-details-modal');
  if (!modal) return;

  const modalImg = document.getElementById('dm-img');
  const modalBadge = document.getElementById('dm-badge');
  const modalTitle = document.getElementById('dm-title');
  const modalDesc = document.getElementById('dm-desc');
  const modalSpecsList = document.getElementById('dm-specs');
  const modalClose = document.getElementById('dm-close');
  const modalOverlay = document.getElementById('dm-overlay');

  const typeCards = document.querySelectorAll('.type-card[data-type-target]');

  // Open handler
  typeCards.forEach(card => {
    card.addEventListener('click', () => {
      const targetType = card.dataset.typeTarget;
      const data = TYPE_DETAILS_DATA[targetType];
      if (!data) return;

      // Populate content
      modalImg.src = data.image;
      modalImg.alt = data.title;
      modalBadge.textContent = data.badge;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;

      // Populate specs list
      modalSpecsList.innerHTML = '';
      data.specs.forEach(spec => {
        const li = document.createElement('li');
        li.textContent = spec;
        modalSpecsList.appendChild(li);
      });

      // Show modal
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close handler
  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Wire modal action buttons to close modal and scroll to contact form
  const actionBtns = modal.querySelectorAll('.dm-actions a');
  actionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal();
      // Wait for modal animation to close before scrolling
      setTimeout(() => {
        const targetId = btn.getAttribute('href');
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 300);
    });
  });
})();

