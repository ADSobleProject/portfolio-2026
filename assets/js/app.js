/* ==========================================================================
   2026 Marketing & Growth Showcase — Interactive Application
   100% vanilla ES6+ JavaScript, zero external dependencies
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const doc = document;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, className, text) {
    const node = doc.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgIcon(type) {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    const path = doc.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');

    if (type === 'chevron-right') path.setAttribute('d', 'M6 3.5L10.5 8L6 12.5');
    else if (type === 'chevron-left') path.setAttribute('d', 'M10 3.5L5.5 8L10 12.5');
    else if (type === 'close') path.setAttribute('d', 'M4 4L12 12M12 4L4 12');
    else if (type === 'plus') path.setAttribute('d', 'M8 3.5V12.5M3.5 8H12.5');
    else if (type === 'zoom') path.setAttribute('d', 'M6.5 11.5A5 5 0 1 0 6.5 1.5a5 5 0 0 0 0 10ZM10.5 10.5L14 14');
    else if (type === 'external') path.setAttribute('d', 'M6 3.5H3.5V12.5H12.5V10M9.5 3.5H12.5V6.5M12.5 3.5L7.5 8.5');
    else if (type === 'copy') path.setAttribute('d', 'M5.5 5.5H12.5V12.5H5.5V5.5ZM3.5 10.5H3V3.5H10V4');
    else if (type === 'menu') path.setAttribute('d', 'M2.5 4.5H13.5M2.5 8H13.5M2.5 11.5H13.5');

    svg.appendChild(path);
    return svg;
  }

  /* ---------- Mobile Menu & Scroll Spy ---------- */
  const header = doc.getElementById('siteHeader');
  const menuToggle = doc.getElementById('menuToggle');
  const siteNav = doc.getElementById('siteNav');

  function closeMobileMenu() {
    if (!header || !menuToggle) return;
    header.classList.remove('is-menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && header && siteNav) {
    menuToggle.addEventListener('click', () => {
      const open = header.classList.toggle('is-menu-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    siteNav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMobileMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeMobileMenu();
    });
  }

  const navLinks = Array.from(doc.querySelectorAll('#siteNav a[href^="#"]'));
  const spyTargets = navLinks.map((a) => doc.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && spyTargets.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const hash = '#' + entry.target.id;
        navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === hash));
      });
    }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
    spyTargets.forEach((sec) => observer.observe(sec));
  }

  /* ---------- Hero Showcase ---------- */
  const heroStage = doc.querySelector('.hero-stage');
  const heroStageImg = doc.getElementById('heroStageImg');
  const heroStageBrand = doc.getElementById('heroStageBrand');
  const heroStageCaption = doc.getElementById('heroStageCaption');
  const heroStageZoom = doc.getElementById('heroStageZoom');
  const heroThumbs = doc.getElementById('heroThumbs');
  let activeHeroIdx = 0;

  function renderHeroShowcase() {
    if (!heroStageImg || !heroThumbs || !DATA.heroShots.length) return;

    function selectHero(idx) {
      activeHeroIdx = idx;
      const item = DATA.heroShots[idx];
      if (heroStage) heroStage.classList.toggle('is-ui', item.fit === 'ui');
      heroStageImg.src = item.src;
      heroStageImg.alt = item.alt;
      heroStageImg.style.objectPosition = item.pos || '50% 50%';
      if (heroStageBrand) heroStageBrand.textContent = item.brand;
      if (heroStageCaption) heroStageCaption.textContent = item.caption;
      Array.from(heroThumbs.children).forEach((btn, i) => {
        btn.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      });
    }

    heroThumbs.innerHTML = '';
    DATA.heroShots.forEach((shot, idx) => {
      const btn = el('button', 'hero-thumb' + (shot.fit === 'ui' ? ' is-ui' : ''));
      btn.type = 'button';
      btn.setAttribute('aria-label', shot.caption + ' 미리보기');
      btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
      const img = el('img');
      img.src = shot.src;
      img.alt = shot.alt;
      img.loading = 'eager';
      img.decoding = 'async';
      img.style.objectPosition = shot.pos || '50% 50%';
      btn.appendChild(img);
      btn.addEventListener('click', () => selectHero(idx));
      heroThumbs.appendChild(btn);
    });

    if (heroStageZoom) {
      heroStageZoom.addEventListener('click', () => {
        openLightbox(DATA.heroShots, activeHeroIdx, heroStageZoom);
      });
    }

    selectHero(0);
  }

  /* ---------- Profile / About ---------- */
  function renderProfile() {
    if (!DATA.profile) return;
    const labelEl = doc.getElementById('profileLabel');
    const roleEl = doc.getElementById('profileRoleLine');
    const titleEl = doc.getElementById('profileTitle');
    const paraWrap = doc.getElementById('profileParagraphs');
    const linksWrap = doc.getElementById('profileLinks');
    const specWrap = doc.getElementById('profileSpec');
    const fieldStripWrap = doc.getElementById('profileFieldStrip');
    const workstyleWrap = doc.getElementById('profileWorkstyle');

    if (labelEl && DATA.profile.label) labelEl.textContent = DATA.profile.label;
    if (roleEl && DATA.profile.roleLine) roleEl.textContent = DATA.profile.roleLine;
    if (titleEl && DATA.profile.title) titleEl.textContent = DATA.profile.title;

    if (paraWrap) {
      paraWrap.innerHTML = '';
      DATA.profile.paragraphs.forEach((text) => {
        paraWrap.appendChild(el('p', '', text));
      });
    }

    if (linksWrap) {
      linksWrap.innerHTML = '';
      DATA.profile.links.forEach((item) => {
        const a = el('a', 'profile-link');
        a.href = item.url;
        if (item.external !== false) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        a.appendChild(el('span', '', item.label));
        a.appendChild(svgIcon('external'));
        linksWrap.appendChild(a);
      });
    }

    if (specWrap) {
      specWrap.innerHTML = '';
      if (DATA.profile.specTitle) {
        const headRow = el('div', 'profile-spec-head-row');
        headRow.appendChild(el('p', 'profile-spec-head', DATA.profile.specTitle));
        if (DATA.profile.specSub) {
          headRow.appendChild(el('span', 'profile-spec-sub', DATA.profile.specSub));
        }
        specWrap.appendChild(headRow);
      }

      if (DATA.profile.career && DATA.profile.career.length) {
        const careerList = el('ol', 'career-list');
        DATA.profile.career.forEach((item) => {
          const li = el('li', 'career-row' + (item.current ? ' is-current' : ''));
          const top = el('div', 'career-top');
          top.appendChild(el('strong', 'career-org', item.org));
          top.appendChild(el('span', 'career-duration', item.duration));
          li.appendChild(top);
          li.appendChild(el('p', 'career-period', item.period));
          li.appendChild(el('p', 'career-role', item.role));
          careerList.appendChild(li);
        });
        specWrap.appendChild(careerList);
      }

      const dl = el('dl', 'profile-dl');
      DATA.profile.facts.forEach((fact) => {
        const row = el('div', 'profile-dl-row');
        row.appendChild(el('dt', '', fact.term));
        row.appendChild(el('dd', '', fact.value));
        dl.appendChild(row);
      });
      specWrap.appendChild(dl);
    }

    if (fieldStripWrap) {
      fieldStripWrap.innerHTML = '';
      if (DATA.profile.fieldShots && DATA.profile.fieldShots.length) {
        const head = el('div', 'profile-field-head');
        head.appendChild(el('span', 'profile-field-label', DATA.profile.fieldStripLabel || '현장 활동'));
        if (DATA.profile.fieldStripNote) {
          head.appendChild(el('span', 'profile-field-note', DATA.profile.fieldStripNote));
        }
        fieldStripWrap.appendChild(head);

        const grid = el('div', 'profile-field-grid');
        DATA.profile.fieldShots.forEach((shot, idx) => {
          const fig = el('figure', 'profile-field-card');
          const btn = el('button', 'profile-field-btn');
          btn.type = 'button';
          btn.setAttribute('aria-label', '현장 사진 확대: ' + shot.caption);
          const img = el('img');
          img.src = shot.src;
          img.alt = shot.alt;
          img.width = shot.w;
          img.height = shot.h;
          img.loading = 'eager';
          img.decoding = 'async';
          if (shot.pos) img.style.objectPosition = shot.pos;
          btn.appendChild(img);
          btn.addEventListener('click', () => openLightbox(DATA.profile.fieldShots, idx, btn));
          fig.appendChild(btn);
          fig.appendChild(el('figcaption', 'profile-field-caption', shot.caption));
          grid.appendChild(fig);
        });
        fieldStripWrap.appendChild(grid);
      }
    }

    if (workstyleWrap && DATA.profile.workStyle) {
      const ws = DATA.profile.workStyle;
      workstyleWrap.innerHTML = '';

      const copyCol = el('div', 'workstyle-copy');
      copyCol.appendChild(el('span', 'workstyle-label', ws.label));
      copyCol.appendChild(el('h3', 'workstyle-title', ws.title));
      copyCol.appendChild(el('p', 'workstyle-desc', ws.description));

      if (ws.specs && ws.specs.length) {
        const specRow = el('div', 'workstyle-specs');
        ws.specs.forEach((s) => specRow.appendChild(el('span', 'workstyle-tag', s)));
        copyCol.appendChild(specRow);
      }

      const actionRow = el('div', 'workstyle-actions');
      const playLink = el('a', 'btn');
      playLink.id = 'workstylePlayLink';
      playLink.href = ws.url;
      playLink.target = '_blank';
      playLink.rel = 'noopener noreferrer';
      playLink.appendChild(el('span', '', ws.ctaLabel));
      playLink.appendChild(svgIcon('external'));
      actionRow.appendChild(playLink);

      if (ws.screen) {
        const zoomBtn = el('button', 'btn btn-secondary');
        zoomBtn.type = 'button';
        zoomBtn.id = 'workstyleZoomBtn';
        zoomBtn.appendChild(svgIcon('zoom'));
        zoomBtn.appendChild(el('span', '', ws.zoomLabel || '모바일 화면 확대'));
        zoomBtn.addEventListener('click', () => openLightbox([ws.screen], 0, zoomBtn));
        actionRow.appendChild(zoomBtn);
      }
      copyCol.appendChild(actionRow);
      workstyleWrap.appendChild(copyCol);

      if (ws.screen) {
        const deviceWrap = el('div', 'workstyle-device-wrap');
        const phone = el('div', 'phone-mockup');
        phone.appendChild(el('div', 'phone-speaker'));

        const screenLink = el('a', 'phone-screen');
        screenLink.id = 'workstylePhoneLink';
        screenLink.href = ws.url;
        screenLink.target = '_blank';
        screenLink.rel = 'noopener noreferrer';
        screenLink.setAttribute('aria-label', ws.title + ' 모바일 플레이 화면 — 새 탭에서 직접 플레이하기');

        const screenImg = el('img');
        screenImg.src = ws.screen.src;
        screenImg.alt = ws.screen.alt;
        screenImg.width = ws.screen.w;
        screenImg.height = ws.screen.h;
        screenImg.loading = 'eager';
        screenImg.decoding = 'async';
        screenLink.appendChild(screenImg);

        phone.appendChild(screenLink);
        deviceWrap.appendChild(phone);
        if (ws.phoneCaption) {
          deviceWrap.appendChild(el('p', 'phone-caption', ws.phoneCaption));
        }
        workstyleWrap.appendChild(deviceWrap);
      }
    }
  }

  /* ---------- Overview ---------- */
  function renderOverview() {
    const kpiContainer = doc.getElementById('overviewKpis');
    const pillarContainer = doc.getElementById('overviewPillars');
    const footEl = doc.getElementById('overviewFootnote');

    if (kpiContainer) {
      kpiContainer.innerHTML = '';
      DATA.overview.kpis.forEach((k) => {
        const card = el('div', 'kpi-card');
        const val = el('p', 'kpi-value', k.value);
        if (k.unit) {
          val.appendChild(el('small', '', k.unit));
        }
        card.appendChild(val);
        card.appendChild(el('h3', 'kpi-label', k.label));
        card.appendChild(el('p', 'kpi-detail', k.detail));
        kpiContainer.appendChild(card);
      });
    }

    if (pillarContainer) {
      pillarContainer.innerHTML = '';
      DATA.overview.pillars.forEach((p) => {
        const card = el('article', 'pillar-card');
        card.appendChild(el('span', 'pillar-code', p.code));
        card.appendChild(el('h3', '', p.title));
        const ul = el('ul');
        p.items.forEach((txt) => ul.appendChild(el('li', '', txt)));
        card.appendChild(ul);
        pillarContainer.appendChild(card);
      });
    }

    if (footEl) footEl.textContent = DATA.overview.footnote;
  }

  /* ---------- Project Grid & Filter ---------- */
  const filterGroup = doc.getElementById('projectFilterGroup');
  const filterStatus = doc.getElementById('projectFilterStatus');
  const projectGrid = doc.getElementById('projectGrid');
  let activeCategory = 'all';

  function buildMiniChart(chart) {
    const box = el('div', 'card-mini-chart');
    box.appendChild(el('p', 'mini-chart-title', chart.title));
    chart.rows.forEach((row) => {
      const r = el('div', 'mini-chart-row');
      const head = el('div', 'mini-chart-row-head');
      head.appendChild(el('span', '', row.label));
      head.appendChild(el('strong', '', row.valueText));
      const bar = el('div', 'mini-bar');
      const fill = el('span', row.hot ? 'is-accent' : '');
      fill.style.width = row.pct + '%';
      bar.appendChild(fill);
      r.appendChild(head);
      r.appendChild(bar);
      box.appendChild(r);
    });
    return box;
  }

  function renderProjectFilters() {
    if (!filterGroup) return;
    filterGroup.innerHTML = '';
    DATA.categories.forEach((cat) => {
      const btn = el('button', 'filter-btn' + (cat.id === activeCategory ? ' is-active' : ''));
      btn.type = 'button';
      btn.setAttribute('data-filter', cat.id);
      btn.setAttribute('aria-pressed', cat.id === activeCategory ? 'true' : 'false');
      btn.appendChild(doc.createTextNode(cat.label + ' '));
      btn.appendChild(el('span', 'count', String(cat.count)));
      btn.addEventListener('click', () => {
        activeCategory = cat.id;
        renderProjectFilters();
        renderProjectCards();
      });
      filterGroup.appendChild(btn);
    });
  }

  function renderProjectCards() {
    if (!projectGrid) return;
    projectGrid.innerHTML = '';
    const filtered = DATA.projects.filter(
      (p) => activeCategory === 'all' || p.categories.includes(activeCategory)
    );

    if (filterStatus) {
      filterStatus.textContent = filtered.length + '개 프로젝트 표시 중';
    }

    filtered.forEach((proj) => {
      const card = el('article', 'project-card');
      card.setAttribute('data-project-id', proj.id);

      const mediaBtn = el('button', 'card-media');
      mediaBtn.type = 'button';
      mediaBtn.setAttribute('aria-label', proj.title + ' 상세 보기');
      if (proj.chart && !proj.thumb) {
        mediaBtn.appendChild(buildMiniChart(proj.chart));
      } else if (proj.thumb && proj.reelShowcase && proj.reelShowcase.media) {
        mediaBtn.classList.add('is-composite');
        if (proj.reelShowcase.metric) {
          mediaBtn.setAttribute('aria-label', proj.title + ' — 매장 포스터 및 현장 릴스(' + proj.reelShowcase.metric + ') 상세 보기');
        }
        const inner = el('span', 'card-composite-inner');
        const stage = el('span', 'card-composite-stage');

        const posterFrame = el('span', 'card-composite-poster');
        const posterImg = el('img');
        posterImg.src = proj.thumb.src;
        posterImg.alt = proj.thumb.alt;
        posterImg.loading = 'eager';
        posterImg.decoding = 'async';
        if (proj.thumb.pos) posterImg.style.objectPosition = proj.thumb.pos;
        posterFrame.appendChild(posterImg);
        stage.appendChild(posterFrame);

        const miniPhone = el('span', 'mini-phone-mockup');
        const speaker = el('span', 'mini-phone-speaker');
        speaker.setAttribute('aria-hidden', 'true');
        miniPhone.appendChild(speaker);

        const miniScreen = el('span', 'mini-phone-screen');
        const reelImg = el('img');
        reelImg.src = proj.reelShowcase.media.src;
        reelImg.alt = proj.reelShowcase.media.alt;
        reelImg.width = proj.reelShowcase.media.w;
        reelImg.height = proj.reelShowcase.media.h;
        reelImg.loading = 'eager';
        reelImg.decoding = 'async';
        miniScreen.appendChild(reelImg);
        miniPhone.appendChild(miniScreen);
        stage.appendChild(miniPhone);

        inner.appendChild(stage);

        const strip = el('span', 'card-reel-strip');
        const dot = el('span', 'card-reel-dot');
        dot.setAttribute('aria-hidden', 'true');
        strip.appendChild(dot);
        strip.appendChild(el('span', 'card-reel-label', proj.reelShowcase.outerLabel || ('릴스 · ' + proj.reelShowcase.metric)));
        inner.appendChild(strip);

        mediaBtn.appendChild(inner);
      } else if (proj.thumb) {
        mediaBtn.classList.add(proj.thumb.fit === 'ui' ? 'is-ui' : 'is-photo');
        const img = el('img');
        img.src = proj.thumb.src;
        img.alt = proj.thumb.alt;
        img.loading = 'lazy';
        img.decoding = 'async';
        if (proj.thumb.pos) img.style.objectPosition = proj.thumb.pos;
        mediaBtn.appendChild(img);
      }
      mediaBtn.addEventListener('click', () => openDrawer(proj.id, mediaBtn));
      card.appendChild(mediaBtn);

      const body = el('div', 'card-body');
      const metaRow = el('div', 'card-meta-row');
      metaRow.appendChild(el('span', 'card-num', 'Project ' + proj.num));
      const catList = el('div', 'card-cat-list');
      proj.categoryLabels.forEach((lbl) => catList.appendChild(el('span', 'card-cat', lbl)));
      metaRow.appendChild(catList);
      body.appendChild(metaRow);

      const titleBtn = el('button', 'card-title-btn', proj.shortTitle || proj.title);
      titleBtn.type = 'button';
      titleBtn.addEventListener('click', () => openDrawer(proj.id, titleBtn));
      body.appendChild(titleBtn);

      body.appendChild(el('p', 'card-brand', proj.brand + ' · ' + proj.period));
      body.appendChild(el('p', 'card-summary', proj.summary));

      const kpis = el('div', 'card-kpis');
      proj.cardKpis.slice(0, 2).forEach((k) => {
        const kBox = el('div');
        kBox.appendChild(el('span', 'card-kpi-val', k.value));
        kBox.appendChild(el('span', 'card-kpi-lbl', k.label));
        kpis.appendChild(kBox);
      });
      body.appendChild(kpis);

      const openBtn = el('button', 'card-open-btn');
      openBtn.type = 'button';
      openBtn.appendChild(el('span', '', '케이스 스터디 보기'));
      openBtn.appendChild(svgIcon('chevron-right'));
      openBtn.addEventListener('click', () => openDrawer(proj.id, openBtn));
      body.appendChild(openBtn);

      card.appendChild(body);
      projectGrid.appendChild(card);
    });
  }

  /* ---------- Automation Showcase Tabs ---------- */
  function renderAutomation() {
    const tabList = doc.getElementById('autoTabList');
    const panelContainer = doc.getElementById('autoPanelWrap');
    if (!tabList || !panelContainer) return;

    tabList.innerHTML = '';
    panelContainer.innerHTML = '';

    const tabButtons = [];
    const panelNodes = [];

    function activateTab(idx, shouldFocus) {
      tabButtons.forEach((btn, i) => {
        const on = i === idx;
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
        btn.setAttribute('tabindex', on ? '0' : '-1');
      });
      panelNodes.forEach((panel, i) => {
        panel.hidden = i !== idx;
      });
      if (shouldFocus && tabButtons[idx]) tabButtons[idx].focus();
    }

    DATA.automationCases.forEach((item, idx) => {
      const tab = el('button', 'auto-tab');
      tab.type = 'button';
      tab.id = item.tabId;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', item.id);
      tab.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      tab.setAttribute('tabindex', idx === 0 ? '0' : '-1');
      tab.appendChild(el('span', 'auto-tab-no', item.caseNo));
      tab.appendChild(el('strong', 'auto-tab-title', item.shortTitle));
      tab.appendChild(el('span', 'auto-tab-meta', item.subMeta));

      tab.addEventListener('click', () => activateTab(idx, false));
      tab.addEventListener('keydown', (e) => {
        let next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % DATA.automationCases.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + DATA.automationCases.length) % DATA.automationCases.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = DATA.automationCases.length - 1;
        if (next !== null) {
          e.preventDefault();
          activateTab(next, true);
        }
      });

      tabButtons.push(tab);
      tabList.appendChild(tab);

      const panel = el('div', 'auto-panel');
      panel.id = item.id;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', item.tabId);
      panel.hidden = idx !== 0;

      const grid = el('div', 'auto-panel-grid');
      const copyCol = el('div');
      copyCol.appendChild(el('h3', '', item.headline));
      copyCol.appendChild(el('p', 'auto-panel-lead', item.lead));

      const ol = el('ol', 'pipeline-list');
      item.steps.forEach((st) => {
        const li = el('li', 'pipeline-step');
        li.appendChild(el('span', 'step-stage', st.stage));
        const content = el('div');
        content.appendChild(el('div', 'step-title', st.title));
        content.appendChild(el('p', 'step-desc', st.desc));
        li.appendChild(content);
        ol.appendChild(li);
      });
      copyCol.appendChild(ol);

      const kpiRow = el('div', 'auto-kpis');
      item.kpis.forEach((k) => {
        const box = el('div', 'auto-kpi');
        box.appendChild(el('b', '', k.value));
        box.appendChild(el('span', '', k.label));
        kpiRow.appendChild(box);
      });
      copyCol.appendChild(kpiRow);

      if (item.chips && item.chips.length) {
        const chipRow = el('div', 'tool-chip-row');
        item.chips.forEach((c) => chipRow.appendChild(el('span', 'tool-chip', c)));
        copyCol.appendChild(chipRow);
      }

      const ctaWrap = el('div', 'auto-panel-cta');
      const projBtn = el('button', 'btn btn-sm btn-on-dark');
      projBtn.type = 'button';
      projBtn.appendChild(el('span', '', '연결 프로젝트 상세 보기'));
      projBtn.appendChild(svgIcon('chevron-right'));
      projBtn.addEventListener('click', () => openDrawer(item.projectId, projBtn));
      ctaWrap.appendChild(projBtn);
      copyCol.appendChild(ctaWrap);

      const mediaGrid = el('div', 'auto-media-grid' + (item.media.length === 1 ? ' is-single' : ''));
      item.media.forEach((m, mIdx) => {
        const fig = el('figure', 'media-fig');
        const mBtn = el('button', 'media-btn ' + (m.fit === 'ui' ? 'is-ui' : 'is-photo'));
        mBtn.type = 'button';
        mBtn.setAttribute('aria-label', '이미지 확대: ' + m.caption);
        const img = el('img');
        img.src = m.src;
        img.alt = m.alt;
        img.width = m.w;
        img.height = m.h;
        img.loading = 'lazy';
        img.decoding = 'async';
        mBtn.appendChild(img);
        mBtn.addEventListener('click', () => openLightbox(item.media, mIdx, mBtn));
        fig.appendChild(mBtn);
        fig.appendChild(el('figcaption', '', m.caption));
        mediaGrid.appendChild(fig);
      });
      if (item.note) {
        mediaGrid.appendChild(el('p', 'auto-media-note', item.note));
      }

      grid.appendChild(copyCol);
      grid.appendChild(mediaGrid);
      panel.appendChild(grid);
      panelNodes.push(panel);
      panelContainer.appendChild(panel);
    });
  }

  /* ---------- Timeline Accordion ---------- */
  function renderTimeline() {
    const list = doc.getElementById('timelineList');
    const toggleBtn = doc.getElementById('timelineToggleAll');
    if (!list) return;

    list.innerHTML = '';
    const items = [];
    const openByDefault = window.innerWidth > 768;

    function setRowState(row, open) {
      row.classList.toggle('is-open', open);
      const trigger = row.querySelector('.tl-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    function syncToggleAll() {
      if (!toggleBtn) return;
      const allOpen = items.length > 0 && items.every((r) => r.classList.contains('is-open'));
      toggleBtn.textContent = allOpen ? '전체 접기' : '전체 펼치기';
      toggleBtn.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
    }

    DATA.timeline.forEach((entry, idx) => {
      const row = el('div', 'tl-item' + (openByDefault ? ' is-open' : ''));
      const h3 = el('h3');
      const btn = el('button', 'tl-trigger');
      btn.type = 'button';
      btn.setAttribute('aria-expanded', openByDefault ? 'true' : 'false');
      btn.setAttribute('aria-controls', 'tl-panel-' + idx);
      btn.appendChild(el('span', 'tl-month', entry.month));
      btn.appendChild(el('span', 'tl-head', entry.head));
      const ico = svgIcon('plus');
      ico.classList.add('tl-icon');
      btn.appendChild(ico);
      h3.appendChild(btn);

      const panel = el('div', 'tl-panel');
      panel.id = 'tl-panel-' + idx;
      const inner = el('div', 'tl-panel-inner');
      inner.appendChild(el('p', '', entry.detail));
      panel.appendChild(inner);

      btn.addEventListener('click', () => {
        setRowState(row, !row.classList.contains('is-open'));
        syncToggleAll();
      });

      row.appendChild(h3);
      row.appendChild(panel);
      items.push(row);
      list.appendChild(row);
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const allOpen = items.every((r) => r.classList.contains('is-open'));
        items.forEach((r) => setRowState(r, !allOpen));
        syncToggleAll();
      });
    }

    syncToggleAll();
  }

  /* ---------- December NEXT ---------- */
  function renderNext() {
    const grid = doc.getElementById('nextGrid');
    if (!grid) return;
    grid.innerHTML = '';
    DATA.nextItems.forEach((item) => {
      const card = el('article', 'next-card');
      card.appendChild(el('span', 'next-when', item.when));
      card.appendChild(el('h3', '', item.title));
      card.appendChild(el('p', '', item.desc));
      grid.appendChild(card);
    });
  }

  /* ---------- Partner Brief Builder (#contact) ---------- */
  function renderContact() {
    const domainWrap = doc.getElementById('briefDomains');
    const scopeWrap = doc.getElementById('briefScopes');
    const memoInput = doc.getElementById('briefMemo');
    const copyBtn = doc.getElementById('copyBriefBtn');
    const feedback = doc.getElementById('briefFeedback');
    const preview = doc.getElementById('briefPreview');
    const emailLink = doc.getElementById('verifiedEmailLink');
    const notionLink = doc.getElementById('verifiedNotionLink');
    const githubLink = doc.getElementById('verifiedGithubLink');
    const repoLink = doc.getElementById('verifiedRepoLink');
    const productLink = doc.getElementById('verifiedProductLink');

    if (emailLink && DATA.contact.email) emailLink.href = 'mailto:' + DATA.contact.email;
    if (notionLink && DATA.contact.notionUrl) notionLink.href = DATA.contact.notionUrl;
    if (githubLink) githubLink.href = DATA.contact.githubUrl;
    if (repoLink) repoLink.href = DATA.contact.repoUrl;
    if (productLink && DATA.contact.officeSurvivorUrl) productLink.href = DATA.contact.officeSurvivorUrl;

    let selectedDomain = DATA.contact.domains[0].label;
    const selectedScopes = new Set([DATA.contact.scopes[0]]);

    if (domainWrap) {
      domainWrap.innerHTML = '';
      DATA.contact.domains.forEach((d, idx) => {
        const btn = el('button', 'brief-chip', d.label);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
        btn.title = d.desc;
        btn.addEventListener('click', () => {
          selectedDomain = d.label;
          Array.from(domainWrap.children).forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        });
        domainWrap.appendChild(btn);
      });
    }

    if (scopeWrap) {
      scopeWrap.innerHTML = '';
      DATA.contact.scopes.forEach((s, idx) => {
        const btn = el('button', 'brief-chip', s);
        btn.type = 'button';
        btn.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false');
        btn.addEventListener('click', () => {
          if (selectedScopes.has(s)) selectedScopes.delete(s);
          else selectedScopes.add(s);
          btn.setAttribute('aria-pressed', selectedScopes.has(s) ? 'true' : 'false');
        });
        scopeWrap.appendChild(btn);
      });
    }

    if (copyBtn && feedback) {
      copyBtn.addEventListener('click', async () => {
        const scopesText = selectedScopes.size ? Array.from(selectedScopes).join(', ') : '미선택';
        const memoText = memoInput && memoInput.value.trim() ? memoInput.value.trim() : '별도 메모 없음';
        const briefText = [
          '[김진혁 · 채용 / 면접 / 커피챗 제안 메모]',
          '- 담당자: ' + DATA.meta.ownerName + ' (' + DATA.meta.ownerTitle + ' · 현재 JFC 전념)',
          '- 이메일: ' + DATA.contact.email,
          '- 관심 영역: ' + selectedDomain,
          '- 필요 범위: ' + scopesText,
          '- 참고 메모: ' + memoText,
          '- 참조 URL: ' + DATA.contact.repoUrl
        ].join('\n');

        let copied = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(briefText);
            copied = true;
          } catch (_) {
            copied = false;
          }
        }
        if (!copied) {
          const tmp = el('textarea');
          tmp.value = briefText;
          tmp.setAttribute('readonly', '');
          tmp.style.position = 'fixed';
          tmp.style.opacity = '0';
          doc.body.appendChild(tmp);
          tmp.select();
          try {
            copied = doc.execCommand('copy');
          } catch (_) {
            copied = false;
          }
          doc.body.removeChild(tmp);
        }

        if (preview) {
          preview.textContent = briefText;
          preview.hidden = false;
        }
        feedback.textContent = copied
          ? '면접 · 커피챗 제안 메모가 클립보드에 복사되었습니다.'
          : '아래 제안 메모 텍스트가 생성되었습니다.';
      });
    }
  }

  /* ---------- Single-Project Case Study Drawer ---------- */
  const drawerBackdrop = doc.getElementById('projectDrawer');
  const drawerBody = doc.getElementById('drawerScroll');
  const drawerNum = doc.getElementById('drawerNum');
  const drawerBrand = doc.getElementById('drawerBrand');
  const drawerClose = doc.getElementById('drawerClose');
  const drawerPrevTop = doc.getElementById('drawerPrevTop');
  const drawerNextTop = doc.getElementById('drawerNextTop');
  const drawerPrevFoot = doc.getElementById('drawerPrevFoot');
  const drawerNextFoot = doc.getElementById('drawerNextFoot');

  let activeProjectIndex = -1;
  let drawerLastFocus = null;
  let drawerCloseTimer = null;

  function updateProjectHash(projectId) {
    if (!history.replaceState) return;
    if (projectId) {
      history.replaceState(null, '', '#project=' + projectId);
    } else if (window.location.hash.startsWith('#project=') || /^#p\d{2}$/.test(window.location.hash)) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function renderDrawerContent(proj) {
    if (!drawerBody) return;
    drawerBody.innerHTML = '';

    const header = el('div', 'drawer-header');
    const cats = el('div', 'card-cat-list');
    proj.categoryLabels.forEach((lbl) => cats.appendChild(el('span', 'card-cat', lbl)));
    header.appendChild(cats);
    header.appendChild(el('p', 'drawer-header-meta', proj.brand + ' · ' + proj.period));
    header.appendChild(el('h2', '', proj.title));
    header.appendChild(el('p', 'drawer-lead', proj.summary));
    drawerBody.appendChild(header);

    const chSec = el('div', 'drawer-section');
    chSec.appendChild(el('h3', 'drawer-section-title', '과제 (Challenge)'));
    chSec.appendChild(el('p', 'drawer-challenge', proj.challenge));
    drawerBody.appendChild(chSec);

    const workSec = el('div', 'drawer-section');
    workSec.appendChild(el('h3', 'drawer-section-title', proj.workHeading || '실행 내역 (Execution)'));
    const ul = el('ul', 'drawer-work-list');
    proj.workItems.forEach((w) => ul.appendChild(el('li', '', w)));
    workSec.appendChild(ul);
    drawerBody.appendChild(workSec);

    if (proj.comparison) {
      const baSec = el('div', 'drawer-section');
      baSec.appendChild(el('h3', 'drawer-section-title', '구조 전환 비교 (Before / After)'));
      const baGrid = el('div', 'drawer-ba');

      [
        { data: proj.comparison.before, after: false },
        { data: proj.comparison.after, after: true }
      ].forEach((side) => {
        const box = el('div', 'ba-box' + (side.after ? ' is-after' : ''));
        box.appendChild(el('span', 'ba-box-label', side.data.label));
        box.appendChild(el('p', 'ba-box-big', side.data.big));
        const list = el('ul');
        side.data.lines.forEach((ln) => list.appendChild(el('li', '', ln)));
        box.appendChild(list);
        baGrid.appendChild(box);
      });

      baSec.appendChild(baGrid);
      drawerBody.appendChild(baSec);
    }

    if (proj.chart) {
      const chartSec = el('div', 'drawer-section');
      chartSec.appendChild(el('h3', 'drawer-section-title', '전수 진단 지표'));
      const chartBox = el('div', 'drawer-chart');
      chartBox.appendChild(el('p', 'drawer-chart-title', proj.chart.title));
      proj.chart.rows.forEach((row) => {
        const r = el('div');
        const head = el('div', 'chart-row-head');
        head.appendChild(el('span', '', row.label));
        head.appendChild(el('b', '', row.valueText));
        const bar = el('div', 'chart-bar');
        const fill = el('span', row.hot ? 'is-accent' : '');
        fill.style.width = row.pct + '%';
        bar.appendChild(fill);
        r.appendChild(head);
        r.appendChild(bar);
        chartBox.appendChild(r);
      });
      chartSec.appendChild(chartBox);
      drawerBody.appendChild(chartSec);
    }

    const outcomeSec = el('div', 'drawer-section');
    outcomeSec.appendChild(el('h3', 'drawer-section-title', '성과 지표 (Outcome)'));
    const kpiGrid = el('div', 'drawer-kpis');
    proj.kpis.forEach((k) => {
      const kBox = el('div', 'drawer-kpi');
      kBox.appendChild(el('b', '', k.value));
      kBox.appendChild(el('span', '', k.label));
      kpiGrid.appendChild(kBox);
    });
    outcomeSec.appendChild(kpiGrid);
    drawerBody.appendChild(outcomeSec);

    if (proj.reelShowcase && proj.reelShowcase.media) {
      const reel = proj.reelShowcase;
      const reelSec = el('div', 'drawer-section');
      reelSec.appendChild(el('h3', 'drawer-section-title', '현장 릴스 콘텐츠'));

      const reelCard = el('div', 'drawer-reel-card');
      const copyCol = el('div', 'drawer-reel-copy');
      copyCol.appendChild(el('span', 'workstyle-label', reel.label));
      copyCol.appendChild(el('h4', 'drawer-reel-title', reel.title));
      if (reel.metric) {
        copyCol.appendChild(el('p', 'drawer-reel-metric', reel.metric));
      }
      copyCol.appendChild(el('p', 'drawer-reel-desc', reel.description));

      const mediaList = proj.media && proj.media.length ? proj.media : [reel.media];
      const reelIdx = Math.max(0, mediaList.findIndex((m) => m.src === reel.media.src));

      const actionRow = el('div', 'drawer-reel-actions');
      const ctaLink = el('a', 'btn btn-sm');
      ctaLink.id = 'drawerReelLink';
      ctaLink.href = reel.url;
      ctaLink.target = '_blank';
      ctaLink.rel = 'noopener noreferrer';
      ctaLink.appendChild(el('span', '', reel.ctaLabel || '인스타그램 릴스 보기'));
      ctaLink.appendChild(svgIcon('external'));
      actionRow.appendChild(ctaLink);

      const zoomBtn = el('button', 'btn btn-secondary btn-sm');
      zoomBtn.type = 'button';
      zoomBtn.appendChild(svgIcon('zoom'));
      zoomBtn.appendChild(el('span', '', reel.zoomLabel || '릴스 화면 확대'));
      zoomBtn.addEventListener('click', () => openLightbox(mediaList, reelIdx, zoomBtn));
      actionRow.appendChild(zoomBtn);

      copyCol.appendChild(actionRow);
      reelCard.appendChild(copyCol);

      const deviceWrap = el('div', 'drawer-reel-device');
      const phone = el('div', 'phone-mockup phone-mockup--reel');
      phone.appendChild(el('div', 'phone-speaker'));

      const screenBtn = el('button', 'phone-screen phone-screen--reel');
      screenBtn.type = 'button';
      screenBtn.setAttribute('aria-label', reel.title + ' 모바일 릴스 화면 크게 보기');
      const screenImg = el('img');
      screenImg.src = reel.media.src;
      screenImg.alt = reel.media.alt;
      screenImg.width = reel.media.w;
      screenImg.height = reel.media.h;
      screenImg.loading = 'eager';
      screenImg.decoding = 'async';
      screenBtn.appendChild(screenImg);
      screenBtn.addEventListener('click', () => openLightbox(mediaList, reelIdx, screenBtn));

      phone.appendChild(screenBtn);
      deviceWrap.appendChild(phone);
      if (reel.caption) {
        deviceWrap.appendChild(el('p', 'phone-caption', reel.caption));
      }
      reelCard.appendChild(deviceWrap);

      reelSec.appendChild(reelCard);
      drawerBody.appendChild(reelSec);
    }

    if (proj.media && proj.media.length) {
      const galSec = el('div', 'drawer-section');
      galSec.appendChild(el('h3', 'drawer-section-title', '관련 산출물 및 화면 (' + proj.media.length + '건)'));
      const gal = el('div', 'drawer-gallery' + (proj.media.length === 1 ? ' is-single' : ''));
      proj.media.forEach((m, idx) => {
        const fig = el('figure', 'media-fig');
        const btn = el('button', 'media-btn ' + (m.fit === 'ui' ? 'is-ui' : 'is-photo'));
        btn.type = 'button';
        btn.setAttribute('aria-label', '이미지 확대: ' + m.caption);
        const img = el('img');
        img.src = m.src;
        img.alt = m.alt;
        img.width = m.w;
        img.height = m.h;
        img.loading = 'eager';
        img.decoding = 'async';
        btn.appendChild(img);
        btn.addEventListener('click', () => openLightbox(proj.media, idx, btn));
        fig.appendChild(btn);
        fig.appendChild(el('figcaption', '', m.caption));
        gal.appendChild(fig);
      });
      galSec.appendChild(gal);
      drawerBody.appendChild(galSec);
    }

    const srcSec = el('div', 'drawer-section');
    srcSec.appendChild(el('h3', 'drawer-section-title', '출처 및 확인 기준'));
    const srcBox = el('div', 'drawer-source-box');
    srcBox.appendChild(el('p', '', proj.source));
    if (proj.sourceLink && proj.sourceLink.url) {
      const refLink = el('a', 'drawer-source-link');
      refLink.href = proj.sourceLink.url;
      refLink.target = '_blank';
      refLink.rel = 'noopener noreferrer';
      refLink.appendChild(el('span', '', proj.sourceLink.label));
      refLink.appendChild(svgIcon('external'));
      srcBox.appendChild(refLink);
    }
    if (proj.caveat) {
      const cav = el('p', '', '※ ' + proj.caveat);
      cav.style.marginTop = '6px';
      srcBox.appendChild(cav);
    }
    srcSec.appendChild(srcBox);
    drawerBody.appendChild(srcSec);
    drawerBody.scrollTop = 0;
  }

  function openDrawer(projectId, triggerEl) {
    const idx = DATA.projects.findIndex((p) => p.id === projectId);
    if (idx === -1 || !drawerBackdrop) return;
    if (drawerCloseTimer !== null) {
      window.clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }
    if (drawerBackdrop.hidden || activeProjectIndex === -1) {
      drawerLastFocus = triggerEl || doc.activeElement;
    }
    activeProjectIndex = idx;
    const proj = DATA.projects[idx];
    if (drawerNum) drawerNum.textContent = 'Project ' + proj.num + ' / 12';
    if (drawerBrand) drawerBrand.textContent = proj.brand + ' · ' + proj.period;
    renderDrawerContent(proj);
    updateProjectHash(proj.id);

    drawerBackdrop.hidden = false;
    doc.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => {
      if (activeProjectIndex !== -1) {
        drawerBackdrop.classList.add('is-open');
      }
    });
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer(options) {
    const shouldUpdateHash = !(options && options.updateHash === false);
    if (drawerCloseTimer !== null) {
      window.clearTimeout(drawerCloseTimer);
      drawerCloseTimer = null;
    }
    if (!drawerBackdrop || drawerBackdrop.hidden) {
      if (shouldUpdateHash) updateProjectHash(null);
      return;
    }
    drawerBackdrop.classList.remove('is-open');
    doc.body.style.overflow = '';
    activeProjectIndex = -1;
    if (shouldUpdateHash) {
      updateProjectHash(null);
    }
    drawerCloseTimer = window.setTimeout(() => {
      drawerCloseTimer = null;
      if (!drawerBackdrop.classList.contains('is-open') && activeProjectIndex === -1) {
        drawerBackdrop.hidden = true;
      }
    }, reduceMotion ? 0 : 180);
    if (drawerLastFocus && typeof drawerLastFocus.focus === 'function') {
      drawerLastFocus.focus();
    }
  }

  function stepDrawer(delta) {
    if (activeProjectIndex === -1) return;
    const nextIdx = (activeProjectIndex + delta + DATA.projects.length) % DATA.projects.length;
    openDrawer(DATA.projects[nextIdx].id, null);
  }

  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', (e) => {
      if (e.target === drawerBackdrop) closeDrawer();
    });
    if (drawerClose) drawerClose.addEventListener('click', () => closeDrawer());
    if (drawerPrevTop) drawerPrevTop.addEventListener('click', () => stepDrawer(-1));
    if (drawerNextTop) drawerNextTop.addEventListener('click', () => stepDrawer(1));
    if (drawerPrevFoot) drawerPrevFoot.addEventListener('click', () => stepDrawer(-1));
    if (drawerNextFoot) drawerNextFoot.addEventListener('click', () => stepDrawer(1));
  }

  /* ---------- Project-Scoped Lightbox ---------- */
  const lb = doc.getElementById('lightbox');
  const lbImg = doc.getElementById('lbImg');
  const lbCaption = doc.getElementById('lbCaption');
  const lbCount = doc.getElementById('lbCount');
  const lbClose = doc.getElementById('lbClose');
  const lbPrev = doc.getElementById('lbPrev');
  const lbNext = doc.getElementById('lbNext');

  let lbItems = [];
  let lbIndex = 0;
  let lbLastFocus = null;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function renderLightboxItem() {
    if (!lbItems.length || !lbImg) return;
    const item = lbItems[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt || '';
    if (lbCaption) lbCaption.textContent = item.caption || item.alt || '';
    if (lbCount) lbCount.textContent = pad2(lbIndex + 1) + ' / ' + pad2(lbItems.length);
    if (lbPrev) lbPrev.disabled = lbItems.length <= 1;
    if (lbNext) lbNext.disabled = lbItems.length <= 1;
  }

  function openLightbox(items, startIndex, triggerEl) {
    if (!lb || !items || !items.length) return;
    lbItems = items;
    lbIndex = ((startIndex % items.length) + items.length) % items.length;
    lbLastFocus = triggerEl || doc.activeElement;
    renderLightboxItem();
    lb.hidden = false;
    doc.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    if (lbImg) lbImg.removeAttribute('src');
    if (drawerBackdrop && drawerBackdrop.hidden) {
      doc.body.style.overflow = '';
    }
    if (lbLastFocus && typeof lbLastFocus.focus === 'function') {
      lbLastFocus.focus();
    }
  }

  function stepLightbox(delta) {
    if (lbItems.length <= 1) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    renderLightboxItem();
  }

  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) closeLightbox();
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', () => stepLightbox(-1));
    if (lbNext) lbNext.addEventListener('click', () => stepLightbox(1));

    let touchX = 0;
    let touchY = 0;
    lb.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        touchX = e.touches[0].clientX;
        touchY = e.touches[0].clientY;
      }
    }, { passive: true });
    lb.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchX;
      const dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  /* ---------- Global Keyboard Handling ---------- */
  doc.addEventListener('keydown', (e) => {
    if (lb && !lb.hidden) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepLightbox(1);
      } else if (e.key === 'Tab') {
        const focusables = Array.from(lb.querySelectorAll('button:not([disabled])'));
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && doc.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && doc.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }

    if (drawerBackdrop && !drawerBackdrop.hidden) {
      const activeTag = doc.activeElement ? doc.activeElement.tagName : '';
      const isFormField = activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT' || (doc.activeElement && doc.activeElement.isContentEditable);
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
      } else if (!isFormField && e.key === 'ArrowRight') {
        e.preventDefault();
        stepDrawer(1);
      } else if (!isFormField && e.key === 'ArrowLeft') {
        e.preventDefault();
        stepDrawer(-1);
      } else if (e.key === 'Tab') {
        const focusables = Array.from(
          drawerBackdrop.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
        );
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && doc.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && doc.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      return;
    }

    if (e.key === 'Escape') {
      closeMobileMenu();
    }
  });

  function syncDrawerFromHash(fromHashChange) {
    if (fromHashChange && lb && !lb.hidden) {
      closeLightbox();
    }
    const hash = window.location.hash;
    const match = hash.match(/^#(?:project=)?(p\d{2})$/);
    if (match && DATA.projects.some((p) => p.id === match[1])) {
      openDrawer(match[1], null);
    } else if (fromHashChange && drawerBackdrop && !drawerBackdrop.hidden) {
      closeDrawer({ updateHash: false });
    }
  }

  window.addEventListener('hashchange', () => syncDrawerFromHash(true));

  /* ---------- Init ---------- */
  renderHeroShowcase();
  renderProfile();
  renderOverview();
  renderProjectFilters();
  renderProjectCards();
  renderAutomation();
  renderTimeline();
  renderNext();
  renderContact();
  syncDrawerFromHash(false);
})();
