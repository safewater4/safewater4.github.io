/* pages/handbook.js – Logic trang Cẩm nang: Sticky Tab, Scroll Spy, Poster Phụ huynh tương tác & In A4 */
(function () {
  const DATA = window.SW && window.SW.data && window.SW.data.handbook;
  if (!DATA) return;

  const STORAGE_KEY = 'safewater-parent-checklist-v2';
  const STYLE_KEY = 'safewater-parent-style-v1';

  let currentStyleId = loadStyleId();

  function loadStyleId() {
    try {
      const saved = localStorage.getItem(STYLE_KEY);
      if (DATA.parentPosters && DATA.parentPosters.some((p) => p.id === saved)) {
        return saved;
      }
    } catch {
      /* Bỏ qua */
    }
    return (DATA.parentPosters && DATA.parentPosters[0] && DATA.parentPosters[0].id) || 'mau-1';
  }

  function saveStyleId(id) {
    try {
      localStorage.setItem(STYLE_KEY, id);
    } catch {
      /* Bỏ qua */
    }
  }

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

  function renderParentGallery() {
    const galleryEl = document.getElementById('hb-parent-gallery');
    if (!galleryEl || !DATA.parentPosters) return;
    galleryEl.innerHTML = DATA.parentPosters
      .map(
        (p) => `
          <button type="button" class="hb-gallery-card" data-open-poster="${p.id}">
            <div class="hb-gallery-thumb">
              <img src="${p.image}" alt="${p.alt}" loading="lazy">
              <span class="hb-gallery-badge">Bấm để mở &amp; in</span>
            </div>
            <div class="hb-gallery-title">${p.name}</div>
          </button>
        `
      )
      .join('');
  }

  function renderModalPoster(posterId) {
    const poster = (DATA.parentPosters || []).find((p) => p.id === posterId);
    const canvasEl = document.getElementById('hb-modal-canvas');
    const titleEl = document.getElementById('hb-modal-title');
    const dlEl = document.getElementById('hb-modal-download');
    const countEl = document.getElementById('hb-modal-count');
    const resetEl = document.getElementById('hb-modal-reset');
    if (!poster || !canvasEl) return;

    currentStyleId = poster.id;
    saveStyleId(poster.id);
    if (titleEl) titleEl.textContent = poster.name;
    if (countEl) countEl.hidden = false;
    if (resetEl) resetEl.hidden = false;
    if (dlEl) {
      dlEl.href = poster.image;
      dlEl.setAttribute('download', `SafeWater-BangKiem-${poster.id}.jpg`);
    }

    const checkedMap = loadCheckedMap();
    canvasEl.innerHTML = `
      <img src="${poster.image}" alt="${poster.alt}">
      ${poster.ticks
        .map((t, idx) => {
          const itemId = DATA.parentChecklist[idx] ? DATA.parentChecklist[idx].id : `chk-${idx + 1}`;
          const isChecked = Boolean(checkedMap[itemId]);
          return `<button type="button" class="hb-tick" style="left:${t.left};top:${t.top}" data-id="${itemId}" aria-label="${t.label}" aria-pressed="${isChecked ? 'true' : 'false'}"></button>`;
        })
        .join('')}
    `;
  }

  function renderModalInfoPoster(posterId) {
    const poster = (DATA.posters || []).find((p) => p.id === posterId);
    const canvasEl = document.getElementById('hb-modal-canvas');
    const titleEl = document.getElementById('hb-modal-title');
    const dlEl = document.getElementById('hb-modal-download');
    const countEl = document.getElementById('hb-modal-count');
    const resetEl = document.getElementById('hb-modal-reset');
    if (!poster || !canvasEl) return;

    if (titleEl) titleEl.textContent = poster.name;
    if (countEl) countEl.hidden = true;
    if (resetEl) resetEl.hidden = true;
    if (dlEl) {
      dlEl.href = poster.image;
      dlEl.setAttribute('download', poster.downloadName || `${poster.id}.jpg`);
    }

    canvasEl.innerHTML = `<img src="${poster.image}" alt="${poster.alt}">`;
  }

  function syncParentCheckStates() {
    const checkedMap = loadCheckedMap();
    document.querySelectorAll('#hb-modal-canvas .hb-tick').forEach((btn) => {
      btn.setAttribute('aria-pressed', checkedMap[btn.dataset.id] ? 'true' : 'false');
    });
    updateChecklistProgress();
  }

  function renderParentSection() {
    const galleryEl = document.getElementById('hb-parent-gallery');
    const tipsEl = document.getElementById('hb-parent-tips');

    const modal = document.getElementById('hb-poster-modal');
    const modalCanvas = document.getElementById('hb-modal-canvas');
    const modalClose = document.getElementById('hb-modal-close');
    const modalPrint = document.getElementById('hb-modal-print');
    const modalReset = document.getElementById('hb-modal-reset');

    renderParentGallery();

    if (galleryEl && modal) {
      galleryEl.addEventListener('click', (e) => {
        const card = e.target.closest('[data-open-poster]');
        if (!card) return;
        renderModalPoster(card.dataset.openPoster);
        updateChecklistProgress();
        modal.showModal();
      });
    }

    if (modalCanvas) {
      modalCanvas.addEventListener('click', (e) => {
        const tick = e.target.closest('.hb-tick');
        if (!tick) return;
        const map = loadCheckedMap();
        const itemId = tick.dataset.id;
        map[itemId] = !map[itemId];
        saveCheckedMap(map);
        syncParentCheckStates();
      });
    }

    if (modal && modalClose) {
      modalClose.addEventListener('click', () => modal.close());
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.close();
      });
    }

    if (modalPrint) {
      modalPrint.addEventListener('click', () => {
        document.body.classList.add('is-printing-parent-poster');
        window.print();
      });
    }

    if (modalReset) {
      modalReset.addEventListener('click', () => {
        saveCheckedMap({});
        syncParentCheckStates();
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
    const modalCount = document.getElementById('hb-modal-count');
    const total = DATA.parentChecklist.length;
    const map = loadCheckedMap();
    const done = DATA.parentChecklist.filter((item) => map[item.id]).length;
    if (modalCount) modalCount.textContent = `${done}/${total}`;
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
    const modal = document.getElementById('hb-poster-modal');
    if (!el || !DATA.posters) return;

    el.innerHTML = DATA.posters
      .map(
        (p) => `
          <button type="button" class="hb-gallery-card" data-open-info-poster="${p.id}">
            <div class="hb-gallery-thumb">
              <img src="${p.image}" alt="${p.alt}" loading="lazy">
            </div>
            <div class="hb-gallery-title">${p.name}</div>
          </button>
        `
      )
      .join('');

    if (modal) {
      el.addEventListener('click', (e) => {
        const card = e.target.closest('[data-open-info-poster]');
        if (!card) return;
        renderModalInfoPoster(card.dataset.openInfoPoster);
        modal.showModal();
      });
    }

    window.addEventListener('afterprint', () => {
      document.body.classList.remove('is-printing-poster');
      document.body.classList.remove('is-printing-parent-poster');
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
