(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const nav = document.querySelector('.nav-links');
  const toggle = document.querySelector('.menu-toggle');
  const navbar = document.querySelector('.navbar');

  const STORAGE_SIZE_KEY = 'mcmeg_a11y_size';
  const STORAGE_CONTRAST_KEY = 'mcmeg_a11y_contrast';
  const STORAGE_THEME_KEY = 'mcmeg_theme';
  const SIZE_OPTIONS = [
    { label: 'A-', value: 90 },
    { label: '100%', value: 100 },
    { label: 'A+', value: 112 },
    { label: 'A++', value: 125 },
  ];
  const mobileMq = window.matchMedia ? window.matchMedia('(max-width: 768px)') : null;

  const SUN_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2"></path>
      <path d="M12 20v2"></path>
      <path d="m4.93 4.93 1.41 1.41"></path>
      <path d="m17.66 17.66 1.41 1.41"></path>
      <path d="M2 12h2"></path>
      <path d="M20 12h2"></path>
      <path d="m6.34 17.66-1.41 1.41"></path>
      <path d="m19.07 4.93-1.41 1.41"></path>
    </svg>
  `;
  const MOON_ICON = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
    </svg>
  `;

  let savedTheme = localStorage.getItem(STORAGE_THEME_KEY) === 'light' ? 'light' : 'dark';
  let themeToggle = null;

  const applyTheme = (theme, highContrast) => {
    const isLight = theme === 'light';
    const effectiveLight = isLight && !highContrast;
    document.documentElement.classList.toggle('light-mode', isLight);

    const headerLogoImg = document.querySelector('.logo-mark img');
    if (headerLogoImg) {
      headerLogoImg.src = effectiveLight ? 'assets/img/logo-header-light.png' : 'assets/img/logo-header.png';
    }

    const heroLogoImg = document.querySelector('.hero-logo img');
    if (heroLogoImg) {
      heroLogoImg.src = effectiveLight ? 'assets/img/logo-light.png' : 'assets/img/logo.png';
    }

    const flagCounterImg = document.querySelector('.footer-counter img');
    if (flagCounterImg) {
      const targetSrc = effectiveLight
        ? 'https://s05.flagcounter.com/count2/jARF/bg_FFFFFF/txt_19253D/border_19253D/columns_3/maxflags_6/viewers_0/labels_1/pageviews_1/flags_0/percent_0/'
        : 'https://s05.flagcounter.com/count2/jARF/bg_171410/txt_F5F1E6/border_B9932A/columns_3/maxflags_6/viewers_0/labels_1/pageviews_1/flags_0/percent_0/';
      if (flagCounterImg.getAttribute('src') !== targetSrc) {
        flagCounterImg.src = targetSrc;
      }
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      themeToggle.title = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
      themeToggle.innerHTML = isLight ? MOON_ICON : SUN_ICON;
    }

    window.dispatchEvent(
      new CustomEvent('mcmeg-theme-change', {
        detail: { theme: effectiveLight ? 'light' : 'dark' },
      })
    );
  };

  const applyA11ySettings = (sizePct, highContrast) => {
    if (sizePct === 100) {
      document.documentElement.style.fontSize = '';
    } else {
      const basePct = mobileMq && mobileMq.matches ? 88 : 100;
      document.documentElement.style.fontSize = `${(basePct * sizePct) / 100}%`;
    }
    document.documentElement.classList.toggle('high-contrast', Boolean(highContrast));
    applyTheme(savedTheme, Boolean(highContrast));
  };

  let savedSize = Number(localStorage.getItem(STORAGE_SIZE_KEY)) || 100;
  if (!SIZE_OPTIONS.some((o) => o.value === savedSize)) savedSize = 100;
  let savedContrast = localStorage.getItem(STORAGE_CONTRAST_KEY) === 'true';
  applyA11ySettings(savedSize, savedContrast);

  if (mobileMq) {
    const onViewportChange = () => applyA11ySettings(savedSize, savedContrast);
    if (mobileMq.addEventListener) {
      mobileMq.addEventListener('change', onViewportChange);
    } else if (mobileMq.addListener) {
      mobileMq.addListener(onViewportChange);
    }
  }

  let a11yToggle = null;
  let a11yPanel = null;
  const closeA11y = () => {
    if (a11yPanel && a11yToggle) {
      a11yPanel.classList.remove('open');
      a11yToggle.setAttribute('aria-expanded', 'false');
    }
  };

  if (navbar && toggle && !navbar.querySelector('.a11y-toggle')) {
    a11yToggle = document.createElement('button');
    a11yToggle.className = 'a11y-toggle';
    a11yToggle.type = 'button';
    a11yToggle.setAttribute('aria-label', 'Accessibility options');
    a11yToggle.setAttribute('aria-expanded', 'false');
    a11yToggle.title = 'Accessibility';
    a11yToggle.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="4.5" r="2"></circle>
        <path d="M5 9.5h14"></path>
        <path d="M12 9.5v5"></path>
        <path d="M9 20.5l3-6 3 6"></path>
      </svg>
    `;

    a11yPanel = document.createElement('div');
    a11yPanel.className = 'a11y-panel';
    a11yPanel.setAttribute('role', 'dialog');
    a11yPanel.setAttribute('aria-label', 'Accessibility settings');
    a11yPanel.innerHTML = `
      <div class="a11y-header">
        <span class="a11y-title">Accessibility</span>
        <button type="button" class="a11y-reset">Reset</button>
      </div>
      <div class="a11y-section">
        <div class="a11y-row-head">
          <span class="a11y-label">Text Size</span>
          <span class="a11y-value">${savedSize}%</span>
        </div>
        <div class="a11y-size-group" role="group" aria-label="Text size">
          ${SIZE_OPTIONS.map(
            (opt) =>
              `<button type="button" class="a11y-size-btn${opt.value === savedSize ? ' active' : ''}" data-size="${opt.value}">${opt.label}</button>`
          ).join('')}
        </div>
      </div>
      <div class="a11y-section">
        <label class="a11y-check-row">
          <span class="a11y-check-text">
            <span class="a11y-label">High Contrast</span>
            <span class="a11y-sub">Stronger borders and sharper text contrast.</span>
          </span>
          <input type="checkbox" class="a11y-checkbox" ${savedContrast ? 'checked' : ''} />
        </label>
      </div>
    `;

    navbar.insertBefore(a11yToggle, toggle);
    navbar.appendChild(a11yPanel);

    const valueEl = a11yPanel.querySelector('.a11y-value');
    const sizeBtns = Array.from(a11yPanel.querySelectorAll('.a11y-size-btn'));
    const contrastCheckbox = a11yPanel.querySelector('.a11y-checkbox');
    const resetBtn = a11yPanel.querySelector('.a11y-reset');

    const syncUI = () => {
      if (valueEl) valueEl.textContent = `${savedSize}%`;
      sizeBtns.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.getAttribute('data-size')) === savedSize);
      });
      if (contrastCheckbox) contrastCheckbox.checked = savedContrast;
    };

    sizeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        savedSize = Number(btn.getAttribute('data-size')) || 100;
        localStorage.setItem(STORAGE_SIZE_KEY, String(savedSize));
        applyA11ySettings(savedSize, savedContrast);
        syncUI();
      });
    });

    if (contrastCheckbox) {
      contrastCheckbox.addEventListener('change', () => {
        savedContrast = contrastCheckbox.checked;
        localStorage.setItem(STORAGE_CONTRAST_KEY, String(savedContrast));
        applyA11ySettings(savedSize, savedContrast);
        syncUI();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        savedSize = 100;
        savedContrast = false;
        localStorage.removeItem(STORAGE_SIZE_KEY);
        localStorage.removeItem(STORAGE_CONTRAST_KEY);
        applyA11ySettings(savedSize, savedContrast);
        syncUI();
      });
    }

    if (navbar && toggle && !navbar.querySelector('.theme-toggle')) {
      themeToggle = document.createElement('button');
      themeToggle.className = 'theme-toggle';
      themeToggle.type = 'button';
      navbar.insertBefore(themeToggle, a11yToggle);
      applyTheme(savedTheme, savedContrast);

      themeToggle.addEventListener('click', () => {
        savedTheme = savedTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem(STORAGE_THEME_KEY, savedTheme);
        applyTheme(savedTheme, savedContrast);
      });
    }

    a11yToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
      const isOpen = a11yPanel.classList.toggle('open');
      a11yToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  if (toggle && !toggle.querySelector('.menu-toggle-label')) {
    const existingBars = Array.from(toggle.querySelectorAll('span'));
    toggle.innerHTML = '';

    const label = document.createElement('span');
    label.className = 'menu-toggle-label';
    label.textContent = 'Menu';

    const barsWrapper = document.createElement('span');
    barsWrapper.className = 'menu-toggle-bars';
    existingBars.forEach((bar) => barsWrapper.appendChild(bar));

    toggle.appendChild(label);
    toggle.appendChild(barsWrapper);
  }

  if (nav) {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const allLinks = nav.querySelectorAll('a');
    let matchedDropdown = false;

    nav.querySelectorAll('.nav-dropdown').forEach((dropdown) => {
      const dropdownToggle = dropdown.querySelector('.nav-dropdown-toggle');
      if (dropdownToggle && !dropdownToggle.querySelector('.submenu-arrow')) {
        const cleanTitle = dropdownToggle.textContent.replace(/[▾▸›]/g, '').trim();
        dropdownToggle.innerHTML = `<span>${cleanTitle}</span><span class="submenu-arrow" aria-hidden="true">›</span>`;
      }

      if (dropdownToggle) {
        dropdownToggle.addEventListener('click', (event) => {
          if (event.target.closest('.submenu-arrow')) {
            event.preventDefault();
            event.stopPropagation();
            dropdown.classList.toggle('submenu-open');
          }
        });
      }
    });

    allLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href && href === currentPath && !link.classList.contains('nav-dropdown-toggle')) {
        link.setAttribute('aria-current', 'page');
        const dropdown = link.closest('.nav-dropdown');
        if (dropdown) {
          dropdown.classList.add('active', 'submenu-open');
          matchedDropdown = true;
        }
      }
    });

    if ((currentPath.startsWith('project') || currentPath === 'internal-dosimetry.html') && !matchedDropdown) {
      const projectsDropdown = nav.querySelector('.nav-dropdown');
      if (projectsDropdown) {
        projectsDropdown.classList.add('active', 'submenu-open');
      }
    }
  }

  if (nav && toggle) {
    const closeMenu = () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      closeA11y();
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a:not(.nav-dropdown-toggle)').forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    document.addEventListener('click', (event) => {
      if (nav.classList.contains('open') && !nav.contains(event.target) && !toggle.contains(event.target)) {
        closeMenu();
      }
      if (
        a11yPanel &&
        a11yToggle &&
        a11yPanel.classList.contains('open') &&
        !a11yPanel.contains(event.target) &&
        !a11yToggle.contains(event.target)
      ) {
        closeA11y();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (nav.classList.contains('open')) {
          closeMenu();
          toggle.focus();
        }
        if (a11yPanel && a11yToggle && a11yPanel.classList.contains('open')) {
          closeA11y();
          a11yToggle.focus();
        }
      }
    });
  }

  document.querySelectorAll('.link-card[data-href]').forEach((card) => {
    const url = card.getAttribute('data-href');
    if (!url) return;

    card.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      window.open(url, '_blank', 'noopener');
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        window.open(url, '_blank', 'noopener');
      }
    });
  });

  document.querySelectorAll('.year-selector').forEach((selector) => {
    const yearToggle = selector.querySelector('.year-toggle');
    const yearMenu = selector.querySelector('.year-dropdown-menu');
    if (!yearToggle || !yearMenu) return;

    const closeYearMenu = () => {
      yearMenu.classList.remove('open');
      yearToggle.setAttribute('aria-expanded', 'false');
    };

    yearToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = yearMenu.classList.toggle('open');
      yearToggle.setAttribute('aria-expanded', String(open));
    });

    yearMenu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href').slice(1);
        const targetEl = document.getElementById(targetId);
        closeYearMenu();
        if (targetEl) {
          event.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.replaceState(null, '', `#${targetId}`);
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (yearMenu.classList.contains('open') && !selector.contains(event.target)) {
        closeYearMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && yearMenu.classList.contains('open')) {
        closeYearMenu();
        yearToggle.focus();
      }
    });
  });

  document.querySelectorAll('.news-carousel').forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll('.news-slide'));
    const dots = Array.from(carousel.querySelectorAll('.news-dot'));
    const prevBtn = carousel.querySelector('.news-arrow-prev');
    const nextBtn = carousel.querySelector('.news-arrow-next');
    if (slides.length < 2) return;

    let currentIndex = 0;
    let timerId = null;
    const INTERVAL_MS = 6000;

    const showSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === currentIndex);
      });
      dots.forEach((dot, i) => {
        const isActive = i === currentIndex;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });
    };

    const startAutoPlay = () => {
      stopAutoPlay();
      timerId = window.setInterval(() => {
        showSlide(currentIndex + 1);
      }, INTERVAL_MS);
    };

    const stopAutoPlay = () => {
      if (timerId !== null) {
        window.clearInterval(timerId);
        timerId = null;
      }
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showSlide(currentIndex - 1);
        startAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showSlide(currentIndex + 1);
        startAutoPlay();
      });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        showSlide(i);
        startAutoPlay();
      });
    });

    carousel.addEventListener('mouseenter', stopAutoPlay);
    carousel.addEventListener('mouseleave', startAutoPlay);
    carousel.addEventListener('focusin', stopAutoPlay);
    carousel.addEventListener('focusout', startAutoPlay);

    startAutoPlay();
  });

  // Collapsible Visitors Flag Counter pill in footer
  const footerCounter = document.querySelector('footer .footer-counter');
  if (footerCounter && !footerCounter.querySelector('.footer-counter-btn')) {
    const counterLink = footerCounter.querySelector('a');
    if (counterLink) {
      const USERS_SVG = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      `;

      const counterBtn = document.createElement('button');
      counterBtn.type = 'button';
      counterBtn.className = 'footer-counter-btn';
      counterBtn.setAttribute('aria-expanded', 'false');
      counterBtn.setAttribute('aria-label', 'Show or minimize visitor statistics');
      counterBtn.innerHTML = `${USERS_SVG}<span>Visitors</span>`;

      const popover = document.createElement('div');
      popover.className = 'footer-counter-popover';
      popover.setAttribute('role', 'region');
      popover.setAttribute('aria-label', 'Visitor statistics');

      const popoverHead = document.createElement('div');
      popoverHead.className = 'footer-counter-popover-head';
      popoverHead.innerHTML = `
        <span>Visitors</span>
        <button type="button" class="footer-counter-min" aria-label="Minimize visitors box" title="Minimize">−</button>
      `;

      popover.appendChild(popoverHead);
      popover.appendChild(counterLink);
      footerCounter.appendChild(popover);
      footerCounter.appendChild(counterBtn);

      const setOpen = (open) => {
        footerCounter.classList.toggle('is-open', open);
        counterBtn.setAttribute('aria-expanded', String(open));
      };

      counterBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        setOpen(!footerCounter.classList.contains('is-open'));
      });

      const minBtn = popoverHead.querySelector('.footer-counter-min');
      if (minBtn) {
        minBtn.addEventListener('click', (event) => {
          event.stopPropagation();
          setOpen(false);
        });
      }

      document.addEventListener('click', (event) => {
        if (footerCounter.classList.contains('is-open') && !footerCounter.contains(event.target)) {
          setOpen(false);
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && footerCounter.classList.contains('is-open')) {
          setOpen(false);
          counterBtn.focus();
        }
      });
    }
  }

  // Encrypted Student Board (bottom-right footer trigger + modal)
  const footer = document.querySelector('footer');
  if (footer && !footer.querySelector('.footer-board-wrap')) {
    const BOARD_SESSION_KEY = 'mcmeg_student_board_session_v1';
    const LOCK_CLOSED_SVG = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="11" width="16" height="10" rx="2"></rect>
        <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
      </svg>
    `;
    const LOCK_OPEN_SVG = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="11" width="16" height="10" rx="2"></rect>
        <path d="M8 11V7a4 4 0 0 1 7.6-1.7"></path>
      </svg>
    `;
    const EYE_SVG = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
    `;

    const boardWrap = document.createElement('div');
    boardWrap.className = 'footer-board-wrap';

    const boardBtn = document.createElement('button');
    boardBtn.type = 'button';
    boardBtn.className = 'footer-board-btn';
    boardBtn.setAttribute('aria-haspopup', 'dialog');
    boardBtn.setAttribute('aria-label', 'Open Student Board (members only)');
    boardBtn.innerHTML = `${LOCK_CLOSED_SVG}<span>Student Board</span>`;

    boardWrap.appendChild(boardBtn);
    footer.appendChild(boardWrap);

    let boardDataCache = null;
    let activeTabIndex = 0;
    let activeLang = null;
    let backdrop = null;
    let bundlePromise = null;

    const getBundleFingerprint = (bundle) => {
      if (!bundle || typeof bundle.ct !== 'string') return '';
      return bundle.ct.slice(0, 24);
    };

    const readSessionCache = (bundle) => {
      try {
        const raw = sessionStorage.getItem(BOARD_SESSION_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || !parsed.data) return null;
        if (bundle && parsed.fp && parsed.fp !== getBundleFingerprint(bundle)) {
          sessionStorage.removeItem(BOARD_SESSION_KEY);
          return null;
        }
        return parsed.data;
      } catch {
        return null;
      }
    };

    const writeSessionCache = (bundle, data) => {
      try {
        sessionStorage.setItem(
          BOARD_SESSION_KEY,
          JSON.stringify({ fp: getBundleFingerprint(bundle), data })
        );
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    };

    const clearSessionCache = () => {
      boardDataCache = null;
      try {
        sessionStorage.removeItem(BOARD_SESSION_KEY);
      } catch {
        // Ignore storage errors
      }
      updateTriggerState();
    };

    const updateTriggerState = () => {
      const unlocked = Boolean(boardDataCache || readSessionCache(window.MCMEG_STUDENT_BOARD));
      boardBtn.classList.toggle('is-unlocked', unlocked);
      boardBtn.innerHTML = `${unlocked ? LOCK_OPEN_SVG : LOCK_CLOSED_SVG}<span>Student Board</span>`;
    };

    const loadBoardBundle = () => {
      if (window.MCMEG_STUDENT_BOARD) {
        return Promise.resolve(window.MCMEG_STUDENT_BOARD);
      }
      if (bundlePromise) return bundlePromise;

      bundlePromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'assets/student-board-data.js';
        script.async = true;
        script.onload = () => {
          if (window.MCMEG_STUDENT_BOARD) {
            resolve(window.MCMEG_STUDENT_BOARD);
          } else {
            reject(new Error('Encrypted board payload missing.'));
          }
        };
        script.onerror = () => {
          bundlePromise = null;
          reject(new Error('Could not load encrypted board data.'));
        };
        document.head.appendChild(script);
      });
      return bundlePromise;
    };

    const base64ToBytes = (b64) => {
      const bin = window.atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) {
        bytes[i] = bin.charCodeAt(i);
      }
      return bytes;
    };

    const decryptStudentBoard = async (bundle, password) => {
      if (!window.crypto || !window.crypto.subtle) {
        throw new Error('CRYPTO_UNAVAILABLE');
      }
      const enc = new TextEncoder();
      const keyMaterial = await window.crypto.subtle.importKey(
        'raw',
        enc.encode(password),
        'PBKDF2',
        false,
        ['deriveKey']
      );
      const aesKey = await window.crypto.subtle.deriveKey(
        {
          name: 'PBKDF2',
          salt: base64ToBytes(bundle.salt),
          iterations: Number(bundle.iter) || 310000,
          hash: 'SHA-256',
        },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
      );
      const plainBuffer = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: base64ToBytes(bundle.iv) },
        aesKey,
        base64ToBytes(bundle.ct)
      );
      return JSON.parse(new TextDecoder().decode(plainBuffer));
    };

    const appendFormattedText = (container, text) => {
      const source = String(text || '');
      const tokenRegex = /(\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`)/g;
      let lastIndex = 0;
      let match;

      while ((match = tokenRegex.exec(source)) !== null) {
        if (match.index > lastIndex) {
          container.appendChild(document.createTextNode(source.slice(lastIndex, match.index)));
        }

        if (match[2] && match[3]) {
          const href = match[3].trim();
          const isSafeLocalAsset = href.startsWith('assets/') && !href.includes('..');
          const isSafeUrl =
            href.startsWith('https://') ||
            href.startsWith('http://') ||
            href.startsWith('mailto:') ||
            isSafeLocalAsset;
          if (isSafeUrl) {
            const anchor = document.createElement('a');
            anchor.href = href;
            anchor.textContent = match[2];
            if (isSafeLocalAsset && /\.(pptx|zip|docx|xlsx)$/i.test(href)) {
              anchor.setAttribute('download', '');
            } else if (!href.startsWith('mailto:')) {
              anchor.target = '_blank';
              anchor.rel = 'noopener noreferrer';
            }
            container.appendChild(anchor);
          } else {
            container.appendChild(document.createTextNode(match[2]));
          }
        } else if (match[4]) {
          const strong = document.createElement('strong');
          strong.textContent = match[4];
          container.appendChild(strong);
        } else if (match[5]) {
          const code = document.createElement('code');
          code.textContent = match[5];
          container.appendChild(code);
        }

        lastIndex = tokenRegex.lastIndex;
      }

      if (lastIndex < source.length) {
        container.appendChild(document.createTextNode(source.slice(lastIndex)));
      }
    };

    const ensureModal = () => {
      if (backdrop) return backdrop;

      backdrop = document.createElement('div');
      backdrop.className = 'board-modal-backdrop';
      backdrop.setAttribute('role', 'presentation');

      const dialog = document.createElement('div');
      dialog.className = 'board-modal';
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-labelledby', 'board-modal-title');

      const header = document.createElement('div');
      header.className = 'board-modal-header';

      const headerText = document.createElement('div');
      const titleEl = document.createElement('h3');
      titleEl.id = 'board-modal-title';
      titleEl.className = 'board-modal-title';
      const subtitleEl = document.createElement('p');
      subtitleEl.className = 'board-modal-subtitle';
      headerText.appendChild(titleEl);
      headerText.appendChild(subtitleEl);

      const headerActions = document.createElement('div');
      headerActions.className = 'board-modal-header-actions';

      const langSwitch = document.createElement('div');
      langSwitch.className = 'board-lang-switch';
      langSwitch.setAttribute('role', 'group');
      langSwitch.setAttribute('aria-label', 'Language selector');
      langSwitch.style.display = 'none';

      const closeTopBtn = document.createElement('button');
      closeTopBtn.type = 'button';
      closeTopBtn.className = 'board-modal-close';
      closeTopBtn.setAttribute('aria-label', 'Close modal');
      closeTopBtn.textContent = '×';

      headerActions.appendChild(langSwitch);
      headerActions.appendChild(closeTopBtn);

      header.appendChild(headerText);
      header.appendChild(headerActions);

      const tabsEl = document.createElement('div');
      tabsEl.className = 'board-tabs';
      tabsEl.setAttribute('role', 'tablist');

      const bodyEl = document.createElement('div');
      bodyEl.className = 'board-modal-body';

      const footerEl = document.createElement('div');
      footerEl.className = 'board-modal-footer';

      const lockBtn = document.createElement('button');
      lockBtn.type = 'button';
      lockBtn.className = 'board-footer-action';
      lockBtn.textContent = 'Bloquear';

      const footerRight = document.createElement('div');
      footerRight.className = 'board-modal-footer-right';
      const closeBottomBtn = document.createElement('button');
      closeBottomBtn.type = 'button';
      closeBottomBtn.className = 'board-footer-action board-footer-close';
      closeBottomBtn.textContent = 'Close';
      footerRight.appendChild(closeBottomBtn);

      footerEl.appendChild(lockBtn);
      footerEl.appendChild(footerRight);

      dialog.appendChild(header);
      dialog.appendChild(tabsEl);
      dialog.appendChild(bodyEl);
      dialog.appendChild(footerEl);
      backdrop.appendChild(dialog);
      document.body.appendChild(backdrop);

      closeTopBtn.addEventListener('click', closeModal);
      closeBottomBtn.addEventListener('click', closeModal);
      lockBtn.addEventListener('click', () => {
        clearSessionCache();
        renderLockedView();
      });

      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) {
          closeModal();
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && backdrop.classList.contains('open')) {
          closeModal();
        }
      });

      return backdrop;
    };

    const closeModal = () => {
      if (!backdrop) return;
      backdrop.classList.remove('open');
      document.body.style.overflow = '';
      boardBtn.focus();
    };

    const renderTabPanel = (data, tabIndex) => {
      const bodyEl = backdrop.querySelector('.board-modal-body');
      const tabs = Array.isArray(data.tabs) ? data.tabs : [];
      const tab = tabs[tabIndex] || tabs[0];
      bodyEl.innerHTML = '';

      if (!tab) return;

      const panel = document.createElement('div');
      panel.setAttribute('role', 'tabpanel');

      const sections = Array.isArray(tab.sections) ? tab.sections : [];
      sections.forEach((sec, idx) => {
        const card = document.createElement('article');
        card.className = 'board-section-card';

        const head = document.createElement('div');
        head.className = 'board-section-head';

        const badge = document.createElement('span');
        badge.className = 'board-section-badge';
        badge.textContent = sec.number || String(idx + 1);

        const secTitle = document.createElement('h4');
        secTitle.className = 'board-section-title';
        secTitle.textContent = sec.title || '';

        head.appendChild(badge);
        head.appendChild(secTitle);
        card.appendChild(head);

        if (Array.isArray(sec.paragraphs)) {
          sec.paragraphs.forEach((pText) => {
            const p = document.createElement('p');
            appendFormattedText(p, pText);
            card.appendChild(p);
          });
        }

        if (Array.isArray(sec.bullets) && sec.bullets.length > 0) {
          const ul = document.createElement('ul');
          ul.className = 'board-bullets';
          sec.bullets.forEach((item) => {
            const li = document.createElement('li');
            if (item && typeof item === 'object') {
              if (item.lead) {
                const lead = document.createElement('span');
                lead.className = 'board-bullet-lead';
                lead.textContent = `${item.lead} `;
                li.appendChild(lead);
              }
              appendFormattedText(li, item.text || '');
            } else {
              appendFormattedText(li, String(item || ''));
            }
            ul.appendChild(li);
          });
          card.appendChild(ul);
        }

        if (sec.note) {
          const note = document.createElement('div');
          note.className = 'board-note';
          appendFormattedText(note, sec.note);
          card.appendChild(note);
        }

        panel.appendChild(card);
      });

      bodyEl.appendChild(panel);
    };

    const resolveLocalizedView = (data) => {
      if (data && data.languages && typeof data.languages === 'object') {
        const keys = Object.keys(data.languages);
        if (keys.length > 0) {
          if (!activeLang || !data.languages[activeLang]) {
            activeLang =
              (data.defaultLang && data.languages[data.defaultLang] ? data.defaultLang : keys[0]);
          }
          return {
            lang: activeLang,
            langKeys: keys,
            view: data.languages[activeLang],
          };
        }
      }
      return { lang: null, langKeys: [], view: data };
    };

    const renderUnlockedView = (data) => {
      const titleEl = backdrop.querySelector('.board-modal-title');
      const subtitleEl = backdrop.querySelector('.board-modal-subtitle');
      const langSwitch = backdrop.querySelector('.board-lang-switch');
      const tabsEl = backdrop.querySelector('.board-tabs');
      const lockBtn = backdrop.querySelector('.board-modal-footer .board-footer-action:first-child');
      const closeBottomBtn = backdrop.querySelector('.board-footer-close');

      const { lang, langKeys, view } = resolveLocalizedView(data);
      const isEn = lang === 'en';

      titleEl.textContent = view.title || 'Student Board';
      subtitleEl.textContent = view.subtitle || '';
      lockBtn.textContent = isEn ? 'Lock' : 'Bloquear';
      closeBottomBtn.textContent = isEn ? 'Close' : 'Fechar';
      lockBtn.style.display = '';

      langSwitch.innerHTML = '';
      if (langKeys.length > 1) {
        langSwitch.style.display = 'inline-flex';
        langKeys.forEach((code) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'board-lang-btn';
          btn.setAttribute('aria-pressed', String(code === lang));
          btn.textContent = code.toUpperCase();
          btn.addEventListener('click', () => {
            if (activeLang === code) return;
            activeLang = code;
            renderUnlockedView(data);
          });
          langSwitch.appendChild(btn);
        });
      } else {
        langSwitch.style.display = 'none';
      }

      const tabs = Array.isArray(view.tabs) ? view.tabs : [];
      if (activeTabIndex >= tabs.length) activeTabIndex = 0;

      tabsEl.innerHTML = '';
      if (tabs.length > 0) {
        tabsEl.style.display = 'flex';
        tabs.forEach((tab, idx) => {
          const tabBtn = document.createElement('button');
          tabBtn.type = 'button';
          tabBtn.className = 'board-tab';
          tabBtn.setAttribute('role', 'tab');
          tabBtn.setAttribute('aria-selected', String(idx === activeTabIndex));
          tabBtn.textContent = tab.label || `Tab ${idx + 1}`;
          tabBtn.addEventListener('click', () => {
            activeTabIndex = idx;
            tabsEl.querySelectorAll('.board-tab').forEach((btn, bIdx) => {
              btn.setAttribute('aria-selected', String(bIdx === activeTabIndex));
            });
            renderTabPanel(view, activeTabIndex);
          });
          tabsEl.appendChild(tabBtn);
        });
      } else {
        tabsEl.style.display = 'none';
      }

      renderTabPanel(view, activeTabIndex);
      updateTriggerState();
    };

    const renderLockedView = () => {
      const titleEl = backdrop.querySelector('.board-modal-title');
      const subtitleEl = backdrop.querySelector('.board-modal-subtitle');
      const langSwitch = backdrop.querySelector('.board-lang-switch');
      const tabsEl = backdrop.querySelector('.board-tabs');
      const bodyEl = backdrop.querySelector('.board-modal-body');
      const lockBtn = backdrop.querySelector('.board-modal-footer .board-footer-action:first-child');
      const closeBottomBtn = backdrop.querySelector('.board-footer-close');

      titleEl.textContent = 'Student Board';
      subtitleEl.textContent = 'MCMEG Members · Newcomers & Veterans';
      langSwitch.style.display = 'none';
      langSwitch.innerHTML = '';
      tabsEl.style.display = 'none';
      tabsEl.innerHTML = '';
      lockBtn.style.display = 'none';
      closeBottomBtn.textContent = 'Close';

      bodyEl.innerHTML = '';
      const box = document.createElement('div');
      box.className = 'board-lock-box';

      const desc = document.createElement('p');
      desc.className = 'board-lock-desc';
      desc.textContent =
        'Área interna destinada aos alunos novos e veteranos do MCMEG. Digite a palavra-chave do grupo para descriptografar o mural.';

      const form = document.createElement('form');
      form.className = 'board-lock-form';

      const inputWrap = document.createElement('div');
      inputWrap.className = 'board-input-wrap';

      const input = document.createElement('input');
      input.type = 'password';
      input.className = 'board-lock-input';
      input.placeholder = 'Palavra-chave...';
      input.autocomplete = 'off';
      input.setAttribute('aria-label', 'Palavra-chave do mural');

      const eyeBtn = document.createElement('button');
      eyeBtn.type = 'button';
      eyeBtn.className = 'board-eye-btn';
      eyeBtn.setAttribute('aria-label', 'Mostrar ou ocultar palavra-chave');
      eyeBtn.innerHTML = EYE_SVG;
      eyeBtn.addEventListener('click', () => {
        input.type = input.type === 'password' ? 'text' : 'password';
        input.focus();
      });

      inputWrap.appendChild(input);
      inputWrap.appendChild(eyeBtn);

      const submitBtn = document.createElement('button');
      submitBtn.type = 'submit';
      submitBtn.className = 'btn btn-primary board-unlock-btn';
      submitBtn.textContent = 'Desbloquear';

      form.appendChild(inputWrap);
      form.appendChild(submitBtn);

      const errEl = document.createElement('p');
      errEl.className = 'board-lock-error';
      errEl.setAttribute('role', 'alert');

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const keyword = input.value.trim();
        if (!keyword) {
          errEl.textContent = 'Digite a palavra-chave para continuar.';
          input.focus();
          return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Verificando...';
        errEl.textContent = '';

        try {
          const bundle = await loadBoardBundle();
          const decrypted = await decryptStudentBoard(bundle, keyword);
          boardDataCache = decrypted;
          writeSessionCache(bundle, decrypted);
          renderUnlockedView(decrypted);
        } catch (err) {
          if (err && err.message === 'CRYPTO_UNAVAILABLE') {
            errEl.textContent =
              'Seu navegador precisa de HTTPS ou localhost (Web Crypto API) para descriptografar.';
          } else {
            errEl.textContent = 'Palavra-chave incorreta ou conteúdo inválido. Tente novamente.';
          }
          input.select();
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Desbloquear';
        }
      });

      box.appendChild(desc);
      box.appendChild(form);
      box.appendChild(errEl);
      bodyEl.appendChild(box);

      window.setTimeout(() => input.focus(), 30);
    };

    const openModal = async () => {
      ensureModal();
      backdrop.classList.add('open');
      document.body.style.overflow = 'hidden';

      if (boardDataCache) {
        renderUnlockedView(boardDataCache);
        return;
      }

      try {
        const bundle = await loadBoardBundle();
        const cached = readSessionCache(bundle);
        if (cached) {
          boardDataCache = cached;
          renderUnlockedView(cached);
          return;
        }
      } catch {
        // Proceed to locked view; error will surface if user tries unlocking without bundle
      }

      renderLockedView();
    };

    boardBtn.addEventListener('click', openModal);
    updateTriggerState();
  }
})();
