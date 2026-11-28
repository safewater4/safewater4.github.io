/* pages/handbook.js – Logic trang Cẩm nang: Sticky Tab, Scroll Spy, Checklist & In Poster A4 */
(function () {
  const DATA = window.SW && window.SW.data && window.SW.data.handbook;
  if (!DATA) return;

  const STORAGE_KEY = 'safewater-parent-checklist-v1';

  function loadCheckedMap() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCheckedMap(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {
      /* Bỏ qua nếu trình duyệt chặn localStorage */
    }
  }

  function syncHeaderHeight() {
    const header = document.querySelector('header');
    if (!header) return;
    const h = Math.ceil(header.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--sw-header-h', h + 'px');
  }

  function renderTabs() {
    const wrap = document.getElementById('hb-tabs');
    if (!wrap) return;
    wrap.innerHTML = DATA.tabs
      .map(
        (t, idx) =>
          `<button type="button" class="hb-tab${idx === 0 ? ' active' : ''}" data-target="${t.id}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}">${t.label}</button>`
      )
      .join('');
  }

  function renderParentSection() {
    const listEl = document.getElementById('hb-checklist');
    const tipsEl = document.getElementById('hb-parent-tips');
    const checkedMap = loadCheckedMap();

    if (listEl) {
      listEl.innerHTML = DATA.parentChecklist
        .map((item) => {
          const isDone = Boolean(checkedMap[item.id]);
          return `
            <label class="hb-check-item${isDone ? ' is-done' : ''}" for="${item.id}">
              <input type="checkbox" id="${item.id}" data-id="${item.id}"${isDone ? ' checked' : ''}>
              <span>
                <span class="hb-check-title">${item.title}</span>
                <span class="hb-check-desc">${item.desc}</span>
              </span>
            </label>
          `;
        })
        .join('');

      listEl.addEventListener('change', (e) => {
        const input = e.target;
        if (!input || input.type !== 'checkbox') return;
        const map = loadCheckedMap();
        map[input.dataset.id] = input.checked;
        saveCheckedMap(map);
        input.closest('.hb-check-item').classList.toggle('is-done', input.checked);
        updateChecklistProgress();
      });
    }

    const resetBtn = document.getElementById('hb-checklist-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        saveCheckedMap({});
        document.querySelectorAll('#hb-checklist input[type="checkbox"]').forEach((cb) => {
          cb.checked = false;
          cb.closest('.hb-check-item').classList.remove('is-done');
        });
        updateChecklistProgress();
      });
    }

    if (tipsEl) {
      tipsEl.innerHTML = DATA.parentTips
        .map(
          (tip) => `
            <div class="card hb-tip-card">
              <h3>${tip.title}</h3>
              <p class="mu">${tip.text}</p>
            </div>
          `
        )
        .join('');
    }

    updateChecklistProgress();
  }

  function updateChecklistProgress() {
    const meta = document.getElementById('hb-progress-meta');
    const fill = document.getElementById('hb-progress-fill');
    const total = DATA.parentChecklist.length;
    const map = loadCheckedMap();
    const done = DATA.parentChecklist.filter((item) => map[item.id]).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    if (meta) meta.textContent = `Đã kiểm tra: ${done}/${total} hạng mục (${pct}%)`;
    if (fill) fill.style.width = pct + '%';
  }

  function renderTeacherSection() {
    const el = document.getElementById('hb-teacher-timeline');
    if (!el) return;
    el.innerHTML = DATA.teacherSteps
      .map(
        (step) => `
          <div class="card hb-step">
            <div class="hb-step-time">${step.time.replace('\n', '<br>')}</div>
            <div class="hb-step-body">
              <h3>${step.title}</h3>
              <ul>${step.points.map((p) => `<li>${p}</li>`).join('')}</ul>
            </div>
          </div>
        `
      )
      .join('');
  }

  function renderPosters() {
    const el = document.getElementById('hb-posters-grid');
    if (!el) return;
    el.innerHTML = DATA.posters
      .map(
        (p) => `
          <div class="hb-poster-wrap" data-poster-id="${p.id}">
            <article class="hb-poster ${p.variant}">
              <div>
                <span class="hb-poster__badge">${p.badge}</span>
                <h3 class="hb-poster__title">${p.title}</h3>
                <ul class="hb-poster__list">
                  ${p.items.map((item) => `<li>${item}</li>`).join('')}
                </ul>
              </div>
              <div class="hb-poster__footer">
                <span>${p.footerNote}</span>
                <span class="hb-poster__hotline">${p.hotline}</span>
              </div>
            </article>
            <button type="button" class="b hb-print-btn" data-print-id="${p.id}">🖨️ In / Lưu PDF mẫu này</button>
          </div>
        `
      )
      .join('');

    el.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-print-id]');
      if (!btn) return;
      const targetId = btn.dataset.printId;
      document.querySelectorAll('.hb-poster-wrap').forEach((wrap) => {
        wrap.classList.toggle('is-print-target', wrap.dataset.posterId === targetId);
      });
      document.body.classList.add('is-printing-poster');
      window.print();
    });

    window.addEventListener('afterprint', () => {
      document.body.classList.remove('is-printing-poster');
      document.querySelectorAll('.hb-poster-wrap.is-print-target').forEach((wrap) => {
        wrap.classList.remove('is-print-target');
      });
    });
  }

  function setupStickyTabNavigation() {
    const tabsContainer = document.getElementById('hb-tabs');
    const tabsWrap = document.querySelector('.hb-tabs-wrap');
    if (!tabsContainer) return;

    const buttons = Array.from(tabsContainer.querySelectorAll('.hb-tab'));
    const sections = DATA.tabs.map((t) => document.getElementById(t.id)).filter(Boolean);
    let isClickScrolling = false;
    let scrollTimer = null;

    function setActiveTab(targetId) {
      buttons.forEach((btn) => {
        const isActive = btn.dataset.target === targetId;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        if (isActive && tabsContainer.scrollWidth > tabsContainer.clientWidth) {
          const targetLeft = btn.offsetLeft - (tabsContainer.clientWidth - btn.offsetWidth) / 2;
          tabsContainer.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      });
    }

    tabsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.hb-tab');
      if (!btn) return;
      const targetId = btn.dataset.target;
      const sec = document.getElementById(targetId);
      if (!sec) return;

      isClickScrolling = true;
      clearTimeout(scrollTimer);
      setActiveTab(targetId);

      const header = document.querySelector('header');
      const headerH = header ? header.getBoundingClientRect().height : 60;
      const tabsH = tabsWrap ? tabsWrap.getBoundingClientRect().height : 56;
      const targetTop = sec.getBoundingClientRect().top + window.scrollY - headerH - tabsH - 14;
      window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });

      scrollTimer = setTimeout(() => {
        isClickScrolling = false;
      }, 750);
    });

    function onScrollSpy() {
      if (isClickScrolling || !sections.length) return;
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sw-header-h'), 10) || 60;
      const triggerY = headerH + 110;

      let currentId = sections[0].id;
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= triggerY) {
          currentId = sec.id;
        }
      }

      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        currentId = sections[sections.length - 1].id;
      }
      setActiveTab(currentId);
    }

    window.addEventListener('scroll', onScrollSpy, { passive: true });
    window.addEventListener('resize', () => {
      syncHeaderHeight();
      onScrollSpy();
    });
  }

  syncHeaderHeight();
  renderTabs();
  renderParentSection();
  renderTeacherSection();
  renderPosters();
  setupStickyTabNavigation();
})();
