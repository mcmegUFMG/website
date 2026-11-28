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
  const SIZE_OPTIONS = [
    { label: 'A-', value: 90 },
    { label: '100%', value: 100 },
    { label: 'A+', value: 112 },
    { label: 'A++', value: 125 },
  ];
  const mobileMq = window.matchMedia ? window.matchMedia('(max-width: 768px)') : null;

  const applyA11ySettings = (sizePct, highContrast) => {
    if (sizePct === 100) {
      document.documentElement.style.fontSize = '';
    } else {
      const basePct = mobileMq && mobileMq.matches ? 88 : 100;
      document.documentElement.style.fontSize = `${(basePct * sizePct) / 100}%`;
    }
    document.documentElement.classList.toggle('high-contrast', Boolean(highContrast));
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
      if (event.target.tagName === 'A') return;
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
})();
