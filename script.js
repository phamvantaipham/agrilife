/* ======================================================
   AGRILIFE – script.js
   Interactive: Header scroll, Hamburger, Filter, Form,
                Scroll-to-top, Toast, IntersectionObserver
====================================================== */

(function () {
  'use strict';

  /* ── DOM ── */
  const header       = document.getElementById('header');
  const hamburger    = document.getElementById('hamburger');
  const nav          = document.getElementById('nav');
  const filterBtns   = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const contactForm  = document.getElementById('contact-form');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const toast        = document.getElementById('toast');
  const toastMsg     = document.getElementById('toast-msg');
  const orderBtns    = document.querySelectorAll('.product-order-btn');

  /* ============================================================
     1. Header – sticky + scroll effect
  ============================================================ */
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll-to-top button
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // init

  /* ============================================================
     2. Hamburger menu
  ============================================================ */
  hamburger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close nav when a link is clicked
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('open') && !header.contains(e.target)) {
      nav.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ============================================================
     3. Product filter
  ============================================================ */
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      // Active state
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      productCards.forEach(function (card) {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;

        if (show) {
          card.style.display = 'flex';
          // Trigger reflow for animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(18px)';
          requestAnimationFrame(function () {
            card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ============================================================
     4. "Đặt hàng" quick-scroll to form & prefill product
  ============================================================ */
  orderBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const productName = btn.getAttribute('data-product');
      const productSelect = document.getElementById('productInterest');

      // Map product names to select values
      const nameToValue = {
        'Phân NPK Tổng Hợp':      'npk',
        'Phân Hữu Cơ Vi Sinh':    'huu-co',
        'Phân Bón Lá':            'bon-la',
        'Phân Kali Tăng Trưởng':  'kali',
        'Phân Đạm (Ure)':         'dam-ure',
        'Phân Lân':               'lan',
        'Phân Cho Cây Ăn Trái':   'cay-an-trai',
        'Phân Chuyên Cho Lúa':    'lua-spec',
        'Phân Cải Tạo Đất':       'cai-tao-dat',
        'Chế Phẩm Sinh Học':      'che-pham',
      };

      if (productSelect && nameToValue[productName]) {
        productSelect.value = nameToValue[productName];
      }

      // Smooth scroll to contact
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Focus first input
      setTimeout(function () {
        document.getElementById('customerName').focus();
      }, 600);
    });
  });

  /* ============================================================
     5. Form validation & submit
  ============================================================ */
  function showToast(message, isError) {
    toastMsg.textContent = message;
    toast.querySelector('i').className = isError
      ? 'fas fa-exclamation-circle'
      : 'fas fa-check-circle';
    toast.style.borderLeftColor = isError ? '#e03c3c' : '#4DAA50';
    toast.querySelector('i').style.color = isError ? '#e03c3c' : '#4DAA50';

    toast.classList.add('show');
    setTimeout(function () {
      toast.classList.remove('show');
    }, 4000);
  }

  function validateField(input, errorEl, message) {
    if (!input.value.trim()) {
      input.classList.add('error');
      errorEl.textContent = message;
      return false;
    }
    input.classList.remove('error');
    errorEl.textContent = '';
    return true;
  }

  function validatePhone(input, errorEl) {
    const phoneRegex = /^(0[35789]\d{8}|0[1-9]\d{8})$/;
    const val = input.value.replace(/[\s.-]/g, '');
    if (!val) {
      input.classList.add('error');
      errorEl.textContent = 'Vui lòng nhập số điện thoại';
      return false;
    }
    if (!phoneRegex.test(val)) {
      input.classList.add('error');
      errorEl.textContent = 'Số điện thoại không hợp lệ (VD: 0901234567)';
      return false;
    }
    input.classList.remove('error');
    errorEl.textContent = '';
    return true;
  }

  if (contactForm) {
    const nameInput  = document.getElementById('customerName');
    const phoneInput = document.getElementById('phone');
    const nameError  = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const submitBtn  = document.getElementById('submit-btn');

    // Live validation
    nameInput.addEventListener('input', function () {
      validateField(nameInput, nameError, 'Vui lòng nhập họ và tên');
    });
    phoneInput.addEventListener('input', function () {
      validatePhone(phoneInput, phoneError);
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const nameOk  = validateField(nameInput, nameError, 'Vui lòng nhập họ và tên');
      const phoneOk = validatePhone(phoneInput, phoneError);

      if (!nameOk || !phoneOk) {
        showToast('Vui lòng điền đầy đủ thông tin bắt buộc', true);
        return;
      }

      // Submit animation
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi...';

      // Simulate async submit
      setTimeout(function () {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Gửi Yêu Cầu Tư Vấn';

        // Per spec: alert + toast
        alert('Yêu cầu đã gửi! AGRILIFE sẽ liên hệ sớm nhất.');
        showToast('✅ Yêu cầu đã gửi! AGRILIFE sẽ liên hệ bạn sớm nhất.', false);

        contactForm.reset();
      }, 1200);
    });
  }

  /* ============================================================
     6. Scroll to top
  ============================================================ */
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     7. IntersectionObserver – reveal on scroll
  ============================================================ */
  const revealEls = document.querySelectorAll(
    '.product-card, .benefit-card, .testimonial-card, .contact__info, .contact__form-wrap'
  );

  revealEls.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    // Fallback: show all
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ============================================================
     8. Active nav link highlight on scroll
  ============================================================ */
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav__link[href^="#"]');

  function highlightNavLink() {
    let current = '';
    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(function (link) {
      link.style.color = '';
      if (link.getAttribute('href') === '#' + current) {
        link.style.color = 'var(--clr-primary)';
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink, { passive: true });

  /* ============================================================
     9. Hero scroll hint – hide after scroll
  ============================================================ */
  const scrollHint = document.querySelector('.hero__scroll-hint');
  if (scrollHint) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 80) {
        scrollHint.style.opacity = '0';
        scrollHint.style.pointerEvents = 'none';
      } else {
        scrollHint.style.opacity = '';
        scrollHint.style.pointerEvents = '';
      }
    }, { passive: true });
  }

})();
