/**
 * MUHAMMAD HAMMAD — LUXURY EDITORIAL JAVASCRIPT
 * Features: Scroll Reveal Engine, Cursor Spotlight, Modal Gallery, Theme Switcher
 * Pure Vanilla JavaScript (No dependencies, zero build step)
 */

document.addEventListener('DOMContentLoaded', () => {

  // =========================================================================
  // 1. Scroll Reveal Engine (IntersectionObserver)
  // =========================================================================
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target); // Once revealed, stay visible
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('reveal-visible'));
  }

  // =========================================================================
  // 2. Dynamic Cursor Spotlight (Desktop Only)
  // =========================================================================
  const cursorSpotlight = document.getElementById('cursorSpotlight');

  if (cursorSpotlight && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let isMoving = false;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isMoving) {
        cursorSpotlight.style.opacity = '1';
        isMoving = true;
      }
    });

    window.addEventListener('mouseleave', () => {
      cursorSpotlight.style.opacity = '0';
      isMoving = false;
    });

    // Smooth lerp RAF loop for fluid cursor lag
    function animateSpotlight() {
      currentX += (mouseX - currentX) * 0.12;
      currentY += (mouseY - currentY) * 0.12;
      cursorSpotlight.style.left = `${currentX}px`;
      cursorSpotlight.style.top = `${currentY}px`;
      requestAnimationFrame(animateSpotlight);
    }
    requestAnimationFrame(animateSpotlight);
  }

  // =========================================================================
  // 3. Theme Toggle (Dark / Light)
  // =========================================================================
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const html = document.documentElement;

  const savedTheme = localStorage.getItem('hammad_site_theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('hammad_site_theme', next);
      showToast(`Switched to ${next === 'dark' ? 'Dark' : 'Light'} theme`);
    });
  }

  // =========================================================================
  // 4. Header Shadow & Active Section Spy
  // =========================================================================
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.desktop-nav .nav-item');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header glass blur shadow
    if (header) {
      if (scrollY > 30) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Active Section Spy
    const currentPos = scrollY + 140;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (currentPos >= top && currentPos < top + height) {
        navItems.forEach(item => {
          item.classList.remove('active');
          if (item.getAttribute('href') === `#${id}`) {
            item.classList.add('active');
          }
        });
      }
    });
  }, { passive: true });

  // =========================================================================
  // 5. Mobile Drawer Navigation
  // =========================================================================
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function openDrawer() {
    mobileDrawer.classList.add('active');
    if (mobileMenuBtn) {
      mobileMenuBtn.classList.add('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('active');
    if (mobileMenuBtn) {
      mobileMenuBtn.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      if (mobileDrawer.classList.contains('active')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  drawerLinks.forEach(l => l.addEventListener('click', closeDrawer));

  // =========================================================================
  // 6. Copy Email Action
  // =========================================================================
  const copyBtns = [
    document.getElementById('heroCopyEmailBtn'),
    document.getElementById('copyEmailContactBtn')
  ];

  copyBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText('hammadjanjua004@gmail.com').then(() => {
          showToast('Email copied: hammadjanjua004@gmail.com');
        }).catch(() => {
          showToast('hammadjanjua004@gmail.com');
        });
      });
    }
  });

  // =========================================================================
  // 7. Project Lightbox Data & Logic
  // =========================================================================
  const projects = {
    pktools: {
      title: 'PKTools.tech — Web Utilities Platform',
      url: 'https://pktools.tech',
      images: [
        'assets/images/projects/pktools/1.webp',
        'assets/images/projects/pktools/2.webp',
        'assets/images/projects/pktools/3.webp'
      ]
    },
    duatrends: {
      title: 'Dua Trends — Fashion E-Commerce Store',
      url: 'https://duatrends.com',
      images: [
        'assets/images/projects/duatrends/1.webp',
        'assets/images/projects/duatrends/2.webp',
        'assets/images/projects/duatrends/3.webp'
      ]
    },
    jtechcontrol: {
      title: 'J-Tech Control — Industrial Automation Portal',
      url: 'https://jtechcontrol.com',
      images: [
        'assets/images/projects/jtechcontrol/1.webp',
        'assets/images/projects/jtechcontrol/2.webp',
        'assets/images/projects/jtechcontrol/3.webp'
      ]
    },
    rayyan: {
      title: 'Rayyan Foundation — Humanitarian Web Portal',
      url: 'https://rayyan1-rose.vercel.app',
      images: [
        'assets/images/projects/rayyan-foundation/4.webp',
        'assets/images/projects/rayyan-foundation/5.webp',
        'assets/images/projects/rayyan-foundation/6.webp',
        'assets/images/projects/rayyan-foundation/7.webp'
      ]
    },
    moments: {
      title: 'Moments in Motion — Personal Archive',
      url: '#moments',
      captions: [
        'Moment #01 — Personal Journey & Milestone',
        'Moment #02 — Personal Journey & Milestone',
        'Moment #03 — Personal Journey & Milestone',
        'Moment #04 — Personal Journey & Milestone'
      ],
      images: [
        'assets/images/moments/moment-1.webp',
        'assets/images/moments/moment-2.webp',
        'assets/images/moments/moment-3.webp',
        'assets/images/moments/moment-4.webp'
      ]
    }
  };

  // Background Preloader for Project Gallery Images (Zero lag on click)
  function preloadAllProjectImages() {
    Object.values(projects).forEach(p => {
      p.images.forEach(src => {
        const img = new Image();
        img.src = src;
      });
    });
  }

  // Preload in idle time so initial page load is lightning fast
  if ('requestIdleCallback' in window) {
    requestIdleCallback(preloadAllProjectImages, { timeout: 2500 });
  } else {
    setTimeout(preloadAllProjectImages, 1500);
  }

  const galleryModal = document.getElementById('galleryModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalProjectTitle = document.getElementById('modalProjectTitle');
  const modalCounter = document.getElementById('modalCounter');
  const galleryMainImg = document.getElementById('galleryMainImg');
  const galleryPrevBtn = document.getElementById('galleryPrevBtn');
  const galleryNextBtn = document.getElementById('galleryNextBtn');
  const galleryThumbnails = document.getElementById('galleryThumbnails');
  const modalLiveLink = document.getElementById('modalLiveLink');

  let activeProject = null;
  let activeIndex = 0;

  function openGallery(key, idx = 0) {
    const p = projects[key];
    if (!p) return;

    activeProject = key;
    activeIndex = idx;

    modalProjectTitle.textContent = p.title;
    modalLiveLink.href = p.url;

    updateGalleryView();

    galleryModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function updateGalleryView() {
    const p = projects[activeProject];
    if (!p) return;

    const list = p.images;
    const isMoments = activeProject === 'moments';
    modalCounter.textContent = `${isMoments ? 'Moment ' : 'Image '}${activeIndex + 1} of ${list.length}`;

    if (isMoments && p.captions && p.captions[activeIndex]) {
      modalProjectTitle.textContent = p.captions[activeIndex];
    } else {
      modalProjectTitle.textContent = p.title;
    }

    if (p.url && !p.url.startsWith('#')) {
      modalLiveLink.style.display = 'inline-flex';
      modalLiveLink.href = p.url;
    } else {
      modalLiveLink.style.display = 'none';
    }

    galleryMainImg.style.opacity = '0';
    setTimeout(() => {
      galleryMainImg.src = list[activeIndex];
      galleryMainImg.style.opacity = '1';
    }, 120);

    // Preload next and previous images immediately for smooth switching
    const nextIdx = (activeIndex + 1) % list.length;
    const prevIdx = (activeIndex - 1 + list.length) % list.length;
    const preloadNext = new Image();
    preloadNext.src = list[nextIdx];
    const preloadPrev = new Image();
    preloadPrev.src = list[prevIdx];

    // Render thumbnails
    galleryThumbnails.innerHTML = '';
    list.forEach((src, i) => {
      const thumb = document.createElement('div');
      thumb.className = `thumb-item ${i === activeIndex ? 'active' : ''}`;
      thumb.innerHTML = `<img src="${src}" alt="Thumbnail ${i + 1}" />`;
      thumb.addEventListener('click', () => {
        activeIndex = i;
        updateGalleryView();
      });
      galleryThumbnails.appendChild(thumb);
    });
  }

  function closeGallery() {
    galleryModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function prevImg() {
    const p = projects[activeProject];
    if (!p) return;
    activeIndex = (activeIndex - 1 + p.images.length) % p.images.length;
    updateGalleryView();
  }

  function nextImg() {
    const p = projects[activeProject];
    if (!p) return;
    activeIndex = (activeIndex + 1) % p.images.length;
    updateGalleryView();
  }

  document.querySelectorAll('.open-gallery-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const key = btn.getAttribute('data-project');
      openGallery(key);
    });
  });

  // Framework Big Image Model Interactivity (Ocean & ABCD Models)
  const chips = document.querySelectorAll('.big-img-selector-bar .chip');
  chips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = chip.getAttribute('data-target');
      const webp = chip.getAttribute('data-webp');
      const jpg = chip.getAttribute('data-jpg');
      const badge = chip.getAttribute('data-badge');
      const idx = parseInt(chip.getAttribute('data-idx') || '0', 10);

      // Parent chips row
      const parentRow = chip.closest('.selector-chips');
      if (parentRow) {
        parentRow.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      }
      chip.classList.add('active');

      if (target === 'ocean') {
        const source = document.getElementById('oceanBigSource');
        const img = document.getElementById('oceanBigImg');
        const badgeEl = document.getElementById('oceanBadge');
        const zoomBtn = document.getElementById('oceanZoomBtn');

        if (img) {
          img.style.opacity = '0';
          setTimeout(() => {
            if (source) source.srcset = webp;
            img.src = jpg;
            img.style.opacity = '1';
          }, 120);
        }
        if (badgeEl) badgeEl.textContent = badge;
        if (zoomBtn) zoomBtn.setAttribute('data-moment-index', idx);
      } else if (target === 'abcd') {
        const source = document.getElementById('abcdBigSource');
        const img = document.getElementById('abcdBigImg');
        const badgeEl = document.getElementById('abcdBadge');
        const zoomBtn = document.getElementById('abcdZoomBtn');

        if (img) {
          img.style.opacity = '0';
          setTimeout(() => {
            if (source) source.srcset = webp;
            img.src = jpg;
            img.style.opacity = '1';
          }, 120);
        }
        if (badgeEl) badgeEl.textContent = badge;
        if (zoomBtn) zoomBtn.setAttribute('data-moment-index', idx);
      }
    });
  });

  // Zoom button & image clicks
  document.querySelectorAll('.big-img-zoom-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.getAttribute('data-moment-index') || '0', 10);
      openGallery('moments', idx);
    });
  });

  document.querySelectorAll('.big-img-wrap').forEach(wrap => {
    wrap.addEventListener('click', () => {
      const btn = wrap.querySelector('.big-img-zoom-btn');
      if (btn) {
        const idx = parseInt(btn.getAttribute('data-moment-index') || '0', 10);
        openGallery('moments', idx);
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeGallery);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeGallery);
  if (galleryPrevBtn) galleryPrevBtn.addEventListener('click', prevImg);
  if (galleryNextBtn) galleryNextBtn.addEventListener('click', nextImg);

  window.addEventListener('keydown', (e) => {
    if (galleryModal.classList.contains('active')) {
      if (e.key === 'Escape') closeGallery();
      if (e.key === 'ArrowLeft') prevImg();
      if (e.key === 'ArrowRight') nextImg();
    }
  });

  // =========================================================================
  // 8. Contact Form Handler (Direct AJAX Submission API + Fallback)
  // =========================================================================
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('userName').value.trim();
      const email = document.getElementById('userEmail').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('userMessage').value.trim();
      const honeyField = document.getElementById('formHoneypot');
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      // Bot trap: If honeypot is filled, silently discard without notifying spammer
      if (honeyField && honeyField.value.trim() !== '') {
        showToast('Message sent successfully!');
        contactForm.reset();
        return;
      }

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      // Visual loading state
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Sending...</span>';

      try {
        // Direct FormSubmit AJAX API to hammadjanjua004@gmail.com
        const response = await fetch('https://formsubmit.co/ajax/hammadjanjua004@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            subject: subject,
            message: message,
            _subject: `[Portfolio Contact] ${subject} from ${name}`,
            _template: 'table',
            _captcha: 'false',
            _honey: ''
          })
        });

        if (response.ok) {
          showToast('Message sent successfully! Muhammad Hammad will reply soon.');
          contactForm.reset();
        } else {
          throw new Error('API submission failed');
        }
      } catch (err) {
        // Smooth fallback to client mailto if offline or API blocked
        const mailSubject = encodeURIComponent(`[Inquiry] ${subject} - from ${name}`);
        const mailBody = encodeURIComponent(
          `Hi Muhammad Hammad,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}\n`
        );
        window.location.href = `mailto:hammadjanjua004@gmail.com?subject=${mailSubject}&body=${mailBody}`;
        showToast('Opened email client to send your message.');
        contactForm.reset();
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  }

  // =========================================================================
  // 9. Toast Utility
  // =========================================================================
  function showToast(text) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i><span>${text}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  // =========================================================================
  // 10. Dynamic Current Year
  // =========================================================================
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
