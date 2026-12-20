import {
  STATIONS,
  PRIMARY_ANNOTATIONS,
  MAP_HOUSEHOLDS,
  MAP_LANDMARKS,
  DEMOGRAPHICS_DATA,
  TIMELINE_EVENTS
} from './data.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

const state = {
  currentStationIndex: 0,
  overviewMode: false,
  mapFilter: 'all',
  showArcs: true,
  showEconomic: false,
  selectedLandmark: 'putnam',
  genderFilter: 'all',
  selectedOutcome: null,
  profileView: 'both',
  debateView: 'both',
  timelineIndex: 1 // Start on Oct 1691 Tax Flashpoint so the turning point pops immediately
};

const announcer = document.getElementById('live-announcer');
function announce(message) {
  if (!announcer) return;
  announcer.textContent = '';
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

/* =====================================================================
   1. SCROLL PROGRESS FALLBACK (when CSS animation-timeline unsupported)
===================================================================== */
function initScrollProgressFallback() {
  if (!CSS.supports('animation-timeline', 'scroll()')) {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
}

/* =====================================================================
   2. DIALOG LIGHT-DISMISS FALLBACK (Modern Web Guidance)
===================================================================== */
function initDialogFallback() {
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    }
  }
}

/* =====================================================================
   3. PRIMARY SOURCE QUOTE INSPECTOR (EVIDENCE 1 & 2)
===================================================================== */
function initPrimarySourceInspectors() {
  document.querySelectorAll('.quote-clue').forEach((btn) => {
    btn.addEventListener('click', () => {
      const docKey = btn.dataset.doc;
      const clueKey = btn.dataset.clue;
      const docData = PRIMARY_ANNOTATIONS[docKey];
      const phrase = docData?.phrases[clueKey];
      if (!phrase) return;

      // Ensure highlight mode is visible
      const quoteEl = document.getElementById(`${docKey}-quote`);
      quoteEl?.classList.remove('is-plain');

      // Reset sibling pressed states in same document
      quoteEl?.querySelectorAll('.quote-clue').forEach((b) => {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      });

      const inspector = document.getElementById(`${docKey}-inspector`);
      if (inspector) {
        inspector.innerHTML = `
          <span class="clue-tag">${phrase.tag} · ${phrase.quote}</span>
          <p class="clue-body">${phrase.note}</p>
        `;
      }
      announce(`Inspecting primary source clue: ${phrase.tag}`);
    });
  });

  document.querySelectorAll('[data-doc-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [docKey, mode] = btn.dataset.docAction.split('-');
      const quoteEl = document.getElementById(`${docKey}-quote`);
      const inspector = document.getElementById(`${docKey}-inspector`);
      const docData = PRIMARY_ANNOTATIONS[docKey];

      btn.parentElement.querySelectorAll('.chip-btn').forEach((c) => c.classList.remove('is-active'));
      btn.classList.add('is-active');

      if (mode === 'clear') {
        quoteEl?.classList.add('is-plain');
        quoteEl?.querySelectorAll('.quote-clue').forEach((b) => b.setAttribute('aria-pressed', 'false'));
        if (inspector && docData) {
          inspector.innerHTML = `
            <span class="clue-tag">Plain Reading Mode</span>
            <p class="clue-body">${docData.defaultBody}</p>
          `;
        }
      } else {
        quoteEl?.classList.remove('is-plain');
        if (inspector && docData) {
          inspector.innerHTML = `
            <span class="clue-tag">${docData.defaultTitle}</span>
            <p class="clue-body">${docData.defaultBody}</p>
          `;
        }
      }
    });
  });
}

/* =====================================================================
   4. VISUAL 1: INTERACTIVE SALEM VILLAGE MAP
===================================================================== */
function initInteractiveMap() {
  const householdsLayer = document.getElementById('map-households-layer');
  const landmarkPills = document.getElementById('landmark-pills');
  if (!householdsLayer || !landmarkPills) return;

  // Render household symbols (crimson circles for accusers, indigo triangles for accused/defenders)
  MAP_HOUSEHOLDS.forEach((h) => {
    const g = document.createElementNS(SVG_NS, 'g');
    g.classList.add('household-dot');
    g.dataset.faction = h.faction;
    g.dataset.id = h.id;
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `${h.label} (${h.faction === 'accuser' ? 'Accuser' : 'Accused or Defender'})`);

    if (h.faction === 'accuser') {
      const circle = document.createElementNS(SVG_NS, 'circle');
      circle.setAttribute('cx', h.x);
      circle.setAttribute('cy', h.y);
      circle.setAttribute('r', h.keyCluster ? '7' : '5.5');
      circle.setAttribute('fill', '#9B2226');
      circle.setAttribute('stroke', '#FBF7EE');
      circle.setAttribute('stroke-width', '1.4');
      g.appendChild(circle);
    } else {
      const s = h.keyCluster ? 7.5 : 6;
      const tri = document.createElementNS(SVG_NS, 'polygon');
      tri.setAttribute('points', `${h.x},${h.y - s} ${h.x + s},${h.y + s} ${h.x - s},${h.y + s}`);
      tri.setAttribute('fill', '#1D3E63');
      tri.setAttribute('stroke', '#FBF7EE');
      tri.setAttribute('stroke-width', '1.3');
      g.appendChild(tri);
    }

    const activateHousehold = () => {
      if (h.keyCluster) {
        selectLandmark(h.keyCluster);
      } else {
        renderCustomHouseholdDossier(h);
      }
    };

    g.addEventListener('click', activateHousehold);
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') activateHousehold();
      if (e.key === ' ') e.preventDefault();
    });
    g.addEventListener('keyup', (e) => {
      if (e.key === ' ') activateHousehold();
    });

    householdsLayer.appendChild(g);
  });

  // Render quick-inspect landmark buttons
  MAP_LANDMARKS.forEach((lm) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'landmark-pill-btn';
    btn.dataset.landmarkBtn = lm.id;
    btn.textContent = lm.name.split(' (')[0];
    btn.addEventListener('click', () => selectLandmark(lm.id));
    landmarkPills.appendChild(btn);
  });

  // Wire SVG landmark click + keyboard
  document.querySelectorAll('[data-landmark]').forEach((el) => {
    const id = el.dataset.landmark;
    el.addEventListener('click', () => selectLandmark(id));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') selectLandmark(id);
      if (e.key === ' ') e.preventDefault();
    });
    el.addEventListener('keyup', (e) => {
      if (e.key === ' ') selectLandmark(id);
    });
  });

  // Wire map filter toolbar
  document.querySelectorAll('[data-map-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyMapFilter(btn.dataset.mapFilter);
    });
  });

  const arcsBtn = document.getElementById('toggle-arcs-btn');
  arcsBtn?.addEventListener('click', () => {
    state.showArcs = !state.showArcs;
    arcsBtn.setAttribute('aria-pressed', String(state.showArcs));
    document.getElementById('map-arcs-layer')?.classList.toggle('is-hidden', !state.showArcs);
    announce(state.showArcs ? 'Showing case connection arrows' : 'Hiding case connection arrows');
  });

  const econBtn = document.getElementById('toggle-economic-btn');
  econBtn?.addEventListener('click', () => {
    state.showEconomic = !state.showEconomic;
    econBtn.setAttribute('aria-pressed', String(state.showEconomic));
    document.getElementById('map-economic-layer')?.classList.toggle('is-visible', state.showEconomic);
    announce(state.showEconomic ? 'Showing tax and trade overlay' : 'Hiding tax and trade overlay');
  });

  selectLandmark(state.selectedLandmark);
}

function applyMapFilter(filter) {
  state.mapFilter = filter;
  document.querySelectorAll('[data-map-filter]').forEach((btn) => {
    const active = btn.dataset.mapFilter === filter;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('.household-dot').forEach((dot) => {
    const dimmed = filter !== 'all' && dot.dataset.faction !== filter;
    dot.classList.toggle('is-dimmed', dimmed);
  });

  const labelMap = {
    all: 'All Salem Village households',
    accuser: 'Accuser households concentrated in Western Salem Village',
    accused: 'Accused and defender households concentrated in Eastern Salem Village'
  };
  announce(`Map filter: ${labelMap[filter]}`);
}

function selectLandmark(landmarkId) {
  const lm = MAP_LANDMARKS.find((item) => item.id === landmarkId);
  if (!lm) return;
  state.selectedLandmark = landmarkId;

  const badge = document.getElementById('dossier-badge');
  const title = document.getElementById('dossier-title');
  const econ = document.getElementById('dossier-econ');
  const role = document.getElementById('dossier-role');
  const thesis = document.getElementById('dossier-thesis');

  if (badge) {
    badge.className = `dossier-badge ${lm.badgeClass}`;
    badge.textContent = lm.badge;
  }
  if (title) title.textContent = lm.name;
  if (econ) econ.textContent = lm.economicStatus;
  if (role) role.textContent = lm.roleIn1692;
  if (thesis) thesis.textContent = lm.thesisLink;

  document.querySelectorAll('[data-landmark-btn]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.landmarkBtn === landmarkId);
  });

  document.querySelectorAll('.landmark-pin').forEach((pin) => {
    pin.classList.toggle('is-selected', pin.dataset.landmark === landmarkId);
  });
}

function renderCustomHouseholdDossier(h) {
  const badge = document.getElementById('dossier-badge');
  const title = document.getElementById('dossier-title');
  const econ = document.getElementById('dossier-econ');
  const role = document.getElementById('dossier-role');
  const thesis = document.getElementById('dossier-thesis');

  const isAccuser = h.faction === 'accuser';
  if (badge) {
    badge.className = `dossier-badge ${isAccuser ? 'badge-crimson' : 'badge-indigo'}`;
    badge.textContent = isAccuser ? 'Accuser Household' : 'Accused / Defender Household';
  }
  if (title) title.textContent = h.label;
  if (econ) {
    econ.textContent =
      h.side === 'west'
        ? 'Western Salem Village — agricultural farming zone with lower wealth and strong pro-Parris support.'
        : 'Eastern Salem Village — closer to Ipswich Road and Salem Town commerce, with higher wealth and anti-Parris leanings.';
  }
  if (role) role.textContent = h.detail;
  if (thesis) {
    thesis.textContent =
      'Reinforces Boyer & Nissenbaum’s finding that 1692 accusations closely tracked the village’s east-west economic divide.';
  }

  document.querySelectorAll('[data-landmark-btn]').forEach((btn) => btn.classList.remove('is-active'));
}

/* =====================================================================
   5. VISUAL 2: INTERACTIVE DEMOGRAPHICS CHARTS & PROFILES
===================================================================== */
function initDemographicsExplorer() {
  renderGenderDonut();
  renderOutcomeBars();
  renderProfiles('both');

  // Donut gender filter buttons
  document.querySelectorAll('[data-gender-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyGenderFilter(btn.dataset.genderFilter);
    });
  });

  // Profile tabs (with Arrow key support per ARIA tablist pattern)
  const profTabs = Array.from(document.querySelectorAll('[data-profile]'));
  profTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activateProfileTab(tab, profTabs));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = profTabs[(idx + 1) % profTabs.length];
        next.focus();
        activateProfileTab(next, profTabs);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = profTabs[(idx - 1 + profTabs.length) % profTabs.length];
        prev.focus();
        activateProfileTab(prev, profTabs);
      }
    });
  });
}

function renderGenderDonut() {
  const svg = document.getElementById('gender-donut-svg');
  if (!svg) return;
  svg.innerHTML = '';

  const radius = 92;
  const cx = 130;
  const cy = 130;
  const circumference = 2 * Math.PI * radius;

  // Background track
  const bg = document.createElementNS(SVG_NS, 'circle');
  bg.setAttribute('cx', cx);
  bg.setAttribute('cy', cy);
  bg.setAttribute('r', radius);
  bg.setAttribute('fill', 'none');
  bg.setAttribute('stroke', '#ebe2d2');
  bg.setAttribute('stroke-width', '28');
  svg.appendChild(bg);

  let offset = 0;
  DEMOGRAPHICS_DATA.gender.forEach((slice) => {
    const dashLen = (slice.pct / 100) * circumference;
    const gap = 3;
    const circle = document.createElementNS(SVG_NS, 'circle');
    circle.setAttribute('cx', cx);
    circle.setAttribute('cy', cy);
    circle.setAttribute('r', radius);
    circle.setAttribute('fill', 'none');
    circle.setAttribute('stroke', slice.color);
    circle.setAttribute('stroke-width', '28');
    circle.setAttribute('stroke-dasharray', `${Math.max(0, dashLen - gap)} ${circumference}`);
    circle.setAttribute('stroke-dashoffset', String(-offset));
    circle.setAttribute('transform', `rotate(-90 ${cx} ${cy})`);
    circle.classList.add('donut-slice');
    circle.dataset.sliceId = slice.id;
    circle.setAttribute('tabindex', '0');
    circle.setAttribute('role', 'button');
    circle.setAttribute('aria-label', `${slice.label}: ${slice.displayPct} of accused individuals`);

    const toggleSlice = () => {
      applyGenderFilter(state.genderFilter === slice.id ? 'all' : slice.id);
    };
    circle.addEventListener('click', toggleSlice);
    circle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') toggleSlice();
      if (e.key === ' ') e.preventDefault();
    });
    circle.addEventListener('keyup', (e) => {
      if (e.key === ' ') toggleSlice();
    });

    svg.appendChild(circle);
    offset += dashLen;
  });
}

function applyGenderFilter(gender) {
  state.genderFilter = gender;

  document.querySelectorAll('[data-gender-filter]').forEach((btn) => {
    const active = btn.dataset.genderFilter === gender;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('.donut-slice').forEach((slice) => {
    const match = gender === 'all' || slice.dataset.sliceId === gender;
    slice.classList.toggle('is-selected', gender !== 'all' && match);
    slice.classList.toggle('is-dimmed', !match);
  });

  const valEl = document.getElementById('donut-center-value');
  const lblEl = document.getElementById('donut-center-label');
  const detailTitle = document.getElementById('outcome-detail-title');
  const detailText = document.getElementById('outcome-detail-text');

  if (gender === 'all') {
    if (valEl) valEl.textContent = '200+';
    if (lblEl) lblEl.innerHTML = 'Total Accused<br>(1692–1693)';
    if (detailTitle) detailTitle.textContent = '20 Executed Total + At Least 5 Jail Deaths';
    if (detailText) {
      detailText.textContent =
        'Click any bar above to inspect how gender, legal standing, and property rights shaped the outcomes of the trials.';
    }
  } else {
    const slice = DEMOGRAPHICS_DATA.gender.find((g) => g.id === gender);
    if (slice) {
      if (valEl) valEl.textContent = slice.displayPct;
      if (lblEl) lblEl.innerHTML = `${slice.label}<br>of Accused`;
      if (detailTitle) detailTitle.textContent = `${slice.label} Accused (${slice.displayPct} of 200+)`;
      if (detailText) detailText.textContent = slice.summary;
    }
  }

  document.querySelectorAll('.bar-row-btn').forEach((bar) => {
    const match = gender === 'all' || bar.dataset.gender === gender || bar.dataset.gender === 'all';
    bar.classList.toggle('is-dimmed', !match);
  });
}

function renderOutcomeBars() {
  const container = document.getElementById('outcomes-bars');
  if (!container) return;
  container.innerHTML = '';
  const maxVal = 16;

  DEMOGRAPHICS_DATA.outcomes.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bar-row-btn';
    btn.dataset.outcomeId = item.id;
    btn.dataset.gender = item.gender;
    btn.setAttribute('aria-pressed', 'false');

    const pctWidth = Math.round((item.count / maxVal) * 100);
    btn.innerHTML = `
      <div class="bar-row-meta">
        <span class="bar-row-label">${item.label}</span>
        <span class="bar-row-count">${item.displayCount}</span>
      </div>
      <div class="bar-track" aria-hidden="true">
        <div class="bar-fill" style="width: ${pctWidth}%; background: ${item.color};"></div>
      </div>
    `;

    btn.addEventListener('click', () => {
      state.selectedOutcome = item.id;
      container.querySelectorAll('.bar-row-btn').forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-pressed', String(isCurrent));
      });
      const detailTitle = document.getElementById('outcome-detail-title');
      const detailText = document.getElementById('outcome-detail-text');
      if (detailTitle) detailTitle.textContent = `${item.label}: ${item.displayCount} (${item.share})`;
      if (detailText) detailText.textContent = item.note;
      announce(`${item.label}: ${item.displayCount}`);
    });

    container.appendChild(btn);
  });
}

function activateProfileTab(activeTab, allTabs) {
  allTabs.forEach((t) => {
    const isSel = t === activeTab;
    t.classList.toggle('is-active', isSel);
    t.setAttribute('aria-selected', String(isSel));
  });
  renderProfiles(activeTab.dataset.profile);
}

function renderProfiles(mode) {
  const container = document.getElementById('profiles-cards');
  if (!container) return;
  state.profileView = mode;
  container.classList.toggle('is-single', mode !== 'both');

  const keys = mode === 'both' ? ['marginalized', 'property'] : [mode];
  container.innerHTML = keys
    .map((key) => {
      const p = DEMOGRAPHICS_DATA.profiles[key];
      const cls = key === 'marginalized' ? 'profile-marg' : 'profile-prop';
      return `
        <article class="profile-card ${cls}">
          <span class="profile-examples">${p.examples} · ${p.status}</span>
          <h4>${p.title}</h4>
          <p>${p.whyTargeted}</p>
          <div class="profile-evidence-tag">${p.evidenceLink}</div>
        </article>
      `;
    })
    .join('');
}

/* =====================================================================
   6. COUNTERARGUMENT DEBATE TABS & VISUAL 3: 1630-1693 TIMELINE
===================================================================== */
function initCounterargumentAndTimeline() {
  // Debate tabs
  const debateTabs = Array.from(document.querySelectorAll('[data-debate]'));
  const debatePanel = document.getElementById('debate-panel');
  const setDebateView = (tab) => {
    debateTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle('is-active', active);
      t.setAttribute('aria-selected', String(active));
    });
    if (debatePanel) debatePanel.dataset.view = tab.dataset.debate;
  };

  debateTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => setDebateView(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = debateTabs[(idx + 1) % debateTabs.length];
        next.focus();
        setDebateView(next);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = debateTabs[(idx - 1 + debateTabs.length) % debateTabs.length];
        prev.focus();
        setDebateView(prev);
      }
    });
  });

  // Timeline milestones
  const track = document.getElementById('timeline-track');
  if (!track) return;

  const phaseLabels = {
    baseline: 'Baseline',
    flashpoint: 'Trigger',
    escalation: 'Escalation',
    peak: 'Peak',
    collapse: 'Collapse'
  };

  TIMELINE_EVENTS.forEach((ev, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.role = 'tab';
    btn.className = 'tl-node';
    btn.dataset.phase = ev.phase;
    btn.dataset.tlIndex = String(idx);
    btn.innerHTML = `
      <span class="tl-dot" aria-hidden="true"></span>
      <span class="tl-year">${ev.shortLabel}</span>
      <span class="tl-phase-label">${phaseLabels[ev.phase]}</span>
    `;
    btn.addEventListener('click', () => selectTimelineIndex(idx));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (idx + 1) % TIMELINE_EVENTS.length;
        selectTimelineIndex(next);
        track.children[next]?.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (idx - 1 + TIMELINE_EVENTS.length) % TIMELINE_EVENTS.length;
        selectTimelineIndex(prev);
        track.children[prev]?.focus();
      }
    });
    track.appendChild(btn);
  });

  document.getElementById('tl-prev')?.addEventListener('click', () => {
    selectTimelineIndex((state.timelineIndex - 1 + TIMELINE_EVENTS.length) % TIMELINE_EVENTS.length);
  });
  document.getElementById('tl-next')?.addEventListener('click', () => {
    selectTimelineIndex((state.timelineIndex + 1) % TIMELINE_EVENTS.length);
  });

  selectTimelineIndex(state.timelineIndex);
}

function selectTimelineIndex(idx) {
  state.timelineIndex = idx;
  const ev = TIMELINE_EVENTS[idx];
  const track = document.getElementById('timeline-track');
  const detail = document.getElementById('timeline-detail');
  const counter = document.getElementById('tl-counter');

  if (counter) counter.textContent = `${idx + 1} / ${TIMELINE_EVENTS.length}`;
  if (track) {
    Array.from(track.children).forEach((node, i) => {
      const active = i === idx;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-selected', String(active));
    });
  }

  if (detail && ev) {
    detail.innerHTML = `
      <div class="tl-detail-head">
        <span class="tl-detail-year">${ev.year}</span>
        <h4 class="tl-detail-title">${ev.title}</h4>
      </div>
      <div class="tl-compare-grid">
        <div class="tl-factor-box">
          <span>Religious Context</span>
          <p>${ev.religiousFactor}</p>
        </div>
        <div class="tl-factor-box tl-factor-econ">
          <span>Economic &amp; Social Reality</span>
          <p>${ev.economicFactor}</p>
        </div>
      </div>
      <p class="tl-takeaway">Analytical Takeaway: ${ev.takeaway}</p>
    `;
  }
}

/* =====================================================================
   7. WHY IT MATTERS SHIFT TOGGLE & WORKS CITED FILTER
===================================================================== */
function initShiftAndCitations() {
  const shiftCols = document.getElementById('shift-columns');
  document.querySelectorAll('[data-shift]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-shift]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      if (shiftCols) shiftCols.dataset.focus = btn.dataset.shift;
    });
  });

  document.querySelectorAll('[data-cite-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.citeFilter;
      document.querySelectorAll('[data-cite-filter]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      document.querySelectorAll('.work-item').forEach((item) => {
        item.hidden = type !== 'all' && item.dataset.citeType !== type;
      });
    });
  });
}

/* =====================================================================
   8. STATION NAVIGATION, SCROLLSPY, POSTER OVERVIEW & KEYBOARD CONTROLS
===================================================================== */
function jumpToStation(stationId, { mapFocus = null } = {}) {
  if (state.overviewMode) {
    setOverviewMode(false);
  }
  const idx = STATIONS.findIndex((s) => s.id === stationId);
  if (idx !== -1) {
    updateActiveStationUI(idx);
  }
  const el = document.getElementById(stationId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  if (mapFocus) {
    selectLandmark(mapFocus);
  }
}

function updateActiveStationUI(idx) {
  state.currentStationIndex = idx;
  const station = STATIONS[idx];
  if (!station) return;

  document.querySelectorAll('.station-link').forEach((link) => {
    const active = link.dataset.station === station.id;
    link.classList.toggle('is-active', active);
    if (active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  const idxEl = document.getElementById('stepper-index');
  const titleEl = document.getElementById('stepper-title');
  const prevBtn = document.getElementById('step-prev-btn');
  const nextBtn = document.getElementById('step-next-btn');

  if (idxEl) idxEl.textContent = `${idx + 1} / ${STATIONS.length}`;
  if (titleEl) titleEl.textContent = station.title;
  if (prevBtn) prevBtn.disabled = idx === 0;
  if (nextBtn) nextBtn.disabled = idx === STATIONS.length - 1;
}

function setOverviewMode(enabled) {
  state.overviewMode = enabled;
  document.body.classList.toggle('poster-overview-mode', enabled);

  const toggleBtn = document.getElementById('toggle-overview-btn');
  const banner = document.getElementById('overview-banner');
  toggleBtn?.setAttribute('aria-pressed', String(enabled));
  if (banner) banner.hidden = !enabled;

  if (enabled) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    announce('Poster Board Overview Mode enabled. Click any panel to zoom in.');
  } else {
    announce('Returned to Interactive Exhibit Mode.');
  }
}

function initNavigationAndKeyboard() {
  // Jump buttons (thesis pillars & inline map link)
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      jumpToStation(btn.dataset.jump, { mapFocus: btn.dataset.mapFocus || null });
    });
  });

  // Top nav smooth jump
  document.querySelectorAll('.station-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      jumpToStation(link.dataset.station);
    });
  });

  // Clicking a section card while in Poster Overview mode zooms straight to it
  document.querySelectorAll('.exhibit-section').forEach((sec) => {
    sec.addEventListener('click', () => {
      if (!state.overviewMode) return;
      const stationId = sec.dataset.station;
      setOverviewMode(false);
      requestAnimationFrame(() => {
        jumpToStation(stationId);
      });
    });
  });

  // Stepper Prev / Next buttons
  document.getElementById('step-prev-btn')?.addEventListener('click', () => {
    if (state.currentStationIndex > 0) {
      jumpToStation(STATIONS[state.currentStationIndex - 1].id);
    }
  });
  document.getElementById('step-next-btn')?.addEventListener('click', () => {
    if (state.currentStationIndex < STATIONS.length - 1) {
      jumpToStation(STATIONS[state.currentStationIndex + 1].id);
    }
  });

  // Overview toggle buttons
  document.getElementById('toggle-overview-btn')?.addEventListener('click', () => {
    setOverviewMode(!state.overviewMode);
  });
  document.getElementById('exit-overview-btn')?.addEventListener('click', () => {
    setOverviewMode(false);
  });

  // Shortcuts dialog
  const dialog = document.getElementById('shortcuts-dialog');
  document.getElementById('open-shortcuts-btn')?.addEventListener('click', () => {
    if (dialog && !dialog.open) dialog.showModal();
  });

  // Scrollspy via IntersectionObserver
  const sections = STATIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
  const observer = new IntersectionObserver(
    (entries) => {
      if (state.overviewMode) return;
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible.length > 0) {
        const idx = STATIONS.findIndex((s) => s.id === visible[0].target.id);
        if (idx !== -1 && idx !== state.currentStationIndex) {
          updateActiveStationUI(idx);
        }
      }
    },
    { rootMargin: '-18% 0px -52% 0px', threshold: [0.1, 0.35, 0.6] }
  );
  sections.forEach((sec) => observer.observe(sec));

  // Global keyboard controls
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    // Allow native dialog Esc handling when modal is open
    if (dialog?.open) {
      if (e.key === '?') {
        e.preventDefault();
        dialog.close();
      }
      return;
    }

    // Do not hijack Left/Right arrows when user is navigating inside a tablist
    const inTablist = Boolean(document.activeElement?.closest('[role="tablist"]'));

    if (e.key === '?' || (e.shiftKey && e.key === '/')) {
      e.preventDefault();
      dialog?.showModal();
      return;
    }

    if (e.key === 'Escape' && state.overviewMode) {
      e.preventDefault();
      setOverviewMode(false);
      return;
    }

    if (e.key === 'o' || e.key === 'O') {
      e.preventDefault();
      setOverviewMode(!state.overviewMode);
      return;
    }

    if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      const order = ['all', 'accuser', 'accused'];
      const next = order[(order.indexOf(state.mapFilter) + 1) % order.length];
      applyMapFilter(next);
      return;
    }

    if (/^[1-8]$/.test(e.key)) {
      e.preventDefault();
      const target = STATIONS[Number(e.key) - 1];
      if (target) jumpToStation(target.id);
      return;
    }

    if (!inTablist && e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIdx = Math.min(STATIONS.length - 1, state.currentStationIndex + 1);
      jumpToStation(STATIONS[nextIdx].id);
    } else if (!inTablist && e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIdx = Math.max(0, state.currentStationIndex - 1);
      jumpToStation(STATIONS[prevIdx].id);
    }
  });
}

/* =====================================================================
   BOOTSTRAP
===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgressFallback();
  initDialogFallback();
  initPrimarySourceInspectors();
  initInteractiveMap();
  initDemographicsExplorer();
  initCounterargumentAndTimeline();
  initShiftAndCitations();
  initNavigationAndKeyboard();
  updateActiveStationUI(0);
});
