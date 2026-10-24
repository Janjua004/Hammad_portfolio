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

  // =========================================================================
  // 7b. Moments in Motion — Interactive Slide Deck Controller (Image + Data)
  // =========================================================================
  const momentsData = [
    {
      id: 1,
      badge: 'Life Milestone',
      number: '#01 / 08',
      title: 'Moment #01 — Personal Journey',
      context: 'University Chapter • Personal Milestone',
      desc: 'A defining moment capturing key memories, personal growth, and authentic experiences outside the code editor. Specific story and details will be updated here.',
      tags: ['Milestone', 'Personal Growth', 'Journey'],
      imgJpg: 'assets/images/moments/moment-1.jpg',
      imgWebp: 'assets/images/moments/moment-1.webp',
      active: true
    },
    {
      id: 2,
      badge: 'Campus & Academic',
      number: '#02 / 08',
      title: 'Moment #02 — University Life',
      context: 'The Superior University • Academic Chapter',
      desc: 'Memories from campus life and student milestones at The Superior University, Lahore. Specific story and details will be updated here.',
      tags: ['Campus', 'The Superior University', 'Academics'],
      imgJpg: 'assets/images/moments/moment-2.jpg',
      imgWebp: 'assets/images/moments/moment-2.webp',
      active: true
    },
    {
      id: 3,
      badge: 'Community & Connections',
      number: '#03 / 08',
      title: 'Moment #03 — Real-World Experience',
      context: 'Life Chapters • Personal Memory',
      desc: 'Meaningful connections and memorable experiences that foster character, teamwork, and authentic presence outside the IDE.',
      tags: ['Experience', 'Community', 'Perspective'],
      imgJpg: 'assets/images/moments/moment-3.jpg',
      imgWebp: 'assets/images/moments/moment-3.webp',
      active: true
    },
    {
      id: 4,
      badge: 'Defining Milestone',
      number: '#04 / 08',
      title: 'Moment #04 — Character & Craft',
      context: 'Milestone Story • Beyond Code',
      desc: 'Cherished memories and milestone achievements that remind me of where I started and where I am headed. Specific story and details will be updated here.',
      tags: ['Milestones', 'Memories', 'Inspiration'],
      imgJpg: 'assets/images/moments/moment-4.jpg',
      imgWebp: 'assets/images/moments/moment-4.webp',
      active: true
    },
    {
      id: 5,
      badge: 'Upcoming Slot',
      number: '#05 / 08',
      title: 'Moment #05 — Slot Reserved',
      context: 'Awaiting Photo • Upcoming Milestone',
      desc: 'Slot #05 is reserved for an upcoming moment. Once the image and story details are provided, they will be showcased here.',
      tags: ['Upcoming', 'Slot #05', 'Pending'],
      imgJpg: null,
      imgWebp: null,
      active: false
    },
    {
      id: 6,
      badge: 'Upcoming Slot',
      number: '#06 / 08',
      title: 'Moment #06 — Slot Reserved',
      context: 'Awaiting Photo • Upcoming Milestone',
      desc: 'Slot #06 is reserved for an upcoming moment. Once the image and story details are provided, they will be showcased here.',
      tags: ['Upcoming', 'Slot #06', 'Pending'],
      imgJpg: null,
      imgWebp: null,
      active: false
    },
    {
      id: 7,
      badge: 'Upcoming Slot',
      number: '#07 / 08',
      title: 'Moment #07 — Slot Reserved',
      context: 'Awaiting Photo • Upcoming Milestone',
      desc: 'Slot #07 is reserved for an upcoming moment. Once the image and story details are provided, they will be showcased here.',
      tags: ['Upcoming', 'Slot #07', 'Pending'],
      imgJpg: null,
      imgWebp: null,
      active: false
    },
    {
      id: 8,
      badge: 'Upcoming Slot',
      number: '#08 / 08',
      title: 'Moment #08 — Slot Reserved',
      context: 'Awaiting Photo • Upcoming Milestone',
      desc: 'Slot #08 is reserved for an upcoming moment. Once the image and story details are provided, they will be showcased here.',
      tags: ['Upcoming', 'Slot #08', 'Pending'],
      imgJpg: null,
      imgWebp: null,
      active: false
    }
  ];

  let currentMomentIndex = 0;
  const slideFrame = document.getElementById('slideFrame');
  const slideBadgeNumber = document.getElementById('slideBadgeNumber');
  const slideZoomBtn = document.getElementById('slideZoomBtn');
  const slideCategory = document.getElementById('slideCategory');
  const slideStatus = document.getElementById('slideStatus');
  const slideTitle = document.getElementById('slideTitle');
  const slideContextText = document.getElementById('slideContextText');
  const slideDesc = document.getElementById('slideDesc');
  const slideTags = document.getElementById('slideTags');
  const slidePrevBtn = document.getElementById('slidePrevBtn');
  const slideNextBtn = document.getElementById('slideNextBtn');
  const slideExploreAllBtn = document.getElementById('slideExploreAllBtn');
  const momentThumbnails = document.querySelectorAll('.moment-thumb-card');

  function renderMomentSlide(idx) {
    if (idx < 0 || idx >= momentsData.length) return;
    currentMomentIndex = idx;
    const m = momentsData[idx];

    // Smooth visual swap
    if (slideFrame) {
      if (m.active) {
        slideFrame.innerHTML = `
          <picture id="slidePicture">
            <source srcset="${m.imgWebp}" type="image/webp">
            <img id="slideImg" src="${m.imgJpg}" alt="${m.title}" class="slide-img" />
          </picture>
          <span class="slide-counter-badge" id="slideBadgeNumber">${m.number}</span>
          <button class="slide-zoom-btn" id="slideZoomBtn" aria-label="Open Fullscreen Lightbox">
            <i class="fa-solid fa-expand"></i>
            <span>Zoom</span>
          </button>
        `;
        const newZoomBtn = document.getElementById('slideZoomBtn');
        if (newZoomBtn) {
          newZoomBtn.addEventListener('click', () => openGallery('moments', idx));
        }
      } else {
        slideFrame.innerHTML = `
          <div class="slide-visual-upcoming">
            <i class="fa-regular fa-clock"></i>
            <h4>Upcoming Moment Slot</h4>
            <p>Reserved for Moment ${m.number}. Photo and caption will be published here.</p>
          </div>
          <span class="slide-counter-badge">${m.number}</span>
        `;
      }
    }

    if (slideCategory) {
      slideCategory.innerHTML = `<i class="fa-solid fa-camera-retro"></i> ${m.badge}`;
    }

    if (slideStatus) {
      slideStatus.textContent = m.active 
        ? `Active Photo (${idx + 1} of 8)` 
        : `Upcoming Slot (${idx + 1} of 8)`;
    }

    if (slideTitle) {
      slideTitle.style.opacity = '0';
      setTimeout(() => {
        slideTitle.textContent = m.title;
        slideTitle.style.opacity = '1';
      }, 100);
    }

    if (slideContextText) {
      slideContextText.textContent = m.context;
    }

    if (slideDesc) {
      slideDesc.style.opacity = '0';
      setTimeout(() => {
        slideDesc.textContent = m.desc;
        slideDesc.style.opacity = '1';
      }, 100);
    }

    if (slideTags) {
      slideTags.innerHTML = m.tags.map(t => `<span class="slide-tag">${t}</span>`).join('');
    }

    // Update active state in thumbnail strip
    momentThumbnails.forEach((thumb, i) => {
      if (i === idx) {
        thumb.classList.add('active');
        thumb.setAttribute('aria-selected', 'true');
      } else {
        thumb.classList.remove('active');
        thumb.setAttribute('aria-selected', 'false');
      }
    });
  }

  // Hook up prev/next slide buttons
  if (slidePrevBtn) {
    slidePrevBtn.addEventListener('click', () => {
      const prev = (currentMomentIndex - 1 + momentsData.length) % momentsData.length;
      renderMomentSlide(prev);
    });
  }

  if (slideNextBtn) {
    slideNextBtn.addEventListener('click', () => {
      const next = (currentMomentIndex + 1) % momentsData.length;
      renderMomentSlide(next);
    });
  }

  // Hook up thumbnails
  momentThumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const idx = parseInt(thumb.getAttribute('data-index') || '0', 10);
      renderMomentSlide(idx);
    });
  });

  // Hook up Explore All button
  if (slideExploreAllBtn) {
    slideExploreAllBtn.addEventListener('click', () => {
      const openIdx = currentMomentIndex < 4 ? currentMomentIndex : 0;
      openGallery('moments', openIdx);
    });
  }

  // Initial initialisation
  if (document.getElementById('moments')) {
    renderMomentSlide(0);
  }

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
