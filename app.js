/**
 * Jeju 6-Day Transit Execution Map — Interactive Cockpit Engine
 * Zero build dependencies. Strict HTML escaping for XSS safety.
 */

(function () {
  'use strict';

  const DATA = window.JEJU_DATA;
  const STORAGE_KEY = 'jeju_transit_completed_v1';

  const state = {
    activeDayId: null,
    activeLegId: null,
    completed: loadCompleted(),
    sidebarCollapsed: false,
    sheetState: 'half', // 'collapsed' | 'half' | 'expanded'
    toolsOpen: false
  };

  let map = null;
  let dayLayerGroup = null;
  let hotelLayerGroup = null;
  const legLayers = new Map(); // legId -> { casing, line, arrows, startMarker, endMarker }
  let toastTimer = null;
  let currentTaxiCard = null;

  /* ========================================================================
     Utilities
     ======================================================================== */

  function escapeHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadCompleted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_e) {
      return {};
    }
  }

  function saveCompleted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.completed));
    } catch (_e) {
      // Ignore storage quota / private mode errors
    }
  }

  function getTodayIso() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function detectInitialDayId() {
    const today = getTodayIso();
    const matched = DATA.days.find((d) => d.date === today);
    return matched ? matched.id : DATA.days[0].id;
  }

  function getActiveDay() {
    return DATA.days.find((d) => d.id === state.activeDayId) || DATA.days[0];
  }

  function getAllLegsCount() {
    let total = 0;
    let done = 0;
    DATA.days.forEach((d) => {
      d.legs.forEach((leg) => {
        total += 1;
        if (state.completed[leg.id]) done += 1;
      });
    });
    return { total, done };
  }

  function getDayProgress(day) {
    const total = day.legs.length;
    const done = day.legs.filter((l) => Boolean(state.completed[l.id])).length;
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function buildNaverMapUrl(koQuery) {
    return `https://map.naver.com/p/search/${encodeURIComponent(koQuery || '제주도')}`;
  }

  function buildGoogleMapsDirUrl(leg) {
    const modeMeta = DATA.transitModes[leg.mode] || DATA.transitModes.taxi;
    const b = leg.boarding;
    const a = leg.alighting;
    // Use end point of routeCoords if alighting doesn't have explicit lat/lng
    const endCoord = leg.routeCoords[leg.routeCoords.length - 1];
    const destLat = a.lat != null ? a.lat : endCoord[0];
    const destLng = a.lng != null ? a.lng : endCoord[1];
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${b.lat},${b.lng}`)}&destination=${encodeURIComponent(`${destLat},${destLng}`)}&travelmode=${encodeURIComponent(modeMeta.googleMode)}`;
  }

  function isMobileViewport() {
    return window.innerWidth < 900;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, 2200);
  }

  async function copyText(text, label) {
    if (!text) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(label ? `已复制：${label}` : `已复制：${text}`);
    } catch (_e) {
      showToast(`请手动复制：${text}`);
    }
  }

  function computeBearing(p1, p2) {
    const lat1 = (p1[0] * Math.PI) / 180;
    const lat2 = (p2[0] * Math.PI) / 180;
    const dLng = ((p2[1] - p1[1]) * Math.PI) / 180;
    const y = Math.sin(dLng) * Math.cos(lat2);
    const x =
      Math.cos(lat1) * Math.sin(lat2) -
      Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLng);
    const deg = (Math.atan2(y, x) * 180) / Math.PI;
    return (deg + 360) % 360;
  }

  function getMapFlyPadding() {
    if (isMobileViewport()) {
      const sheetEl = document.getElementById('execution-panel');
      const sheetH = sheetEl ? sheetEl.getBoundingClientRect().height : 240;
      return {
        paddingTopLeft: [24, 96],
        paddingBottomRight: [24, Math.min(sheetH + 24, window.innerHeight * 0.65)]
      };
    }
    const leftPad = state.sidebarCollapsed ? 60 : 476;
    return {
      paddingTopLeft: [leftPad, 54],
      paddingBottomRight: [56, 54]
    };
  }

  /* ========================================================================
     Map Initialization & Rendering
     ======================================================================== */

  function initMap() {
    map = L.map('map', {
      center: [33.38, 126.55],
      zoom: 10,
      zoomControl: false,
      attributionControl: true
    });

    // Clean real-world basemap (Google Maps standard street tiles with zh-CN/ko labels — works at zoom 1-19 in Korea over both file:// and https://)
    L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&hl=zh-CN&x={x}&y={y}&z={z}', {
      subdomains: ['0', '1', '2', '3'],
      attribution: '&copy; Google Maps',
      maxZoom: 19,
      className: 'jeju-light-tiles'
    }).addTo(map);

    // Zoom control at bottom-right (desktop)
    L.control.zoom({ position: 'bottomright' }).addTo(map);

    hotelLayerGroup = L.layerGroup().addTo(map);
    dayLayerGroup = L.layerGroup().addTo(map);

    renderHotelPins();
  }

  function renderHotelPins() {
    hotelLayerGroup.clearLayers();
    Object.values(DATA.hotels).forEach((h) => {
      const icon = L.divIcon({
        className: 'custom-stop-marker',
        html: `<div class="hotel-pin"><span>🏠</span><span>${escapeHtml(h.shortName)}</span></div>`,
        iconSize: [104, 24],
        iconAnchor: [52, -16]
      });

      const marker = L.marker([h.lat, h.lng], { icon, zIndexOffset: 200 });
      const popupHtml = `
        <div class="popup-title">${escapeHtml(h.nameZh)}</div>
        <div class="popup-ko">${escapeHtml(h.nameKo)} · ${escapeHtml(h.addressKo)}</div>
        <div class="popup-sub">${escapeHtml(h.stayDays)}</div>
      `;
      marker.bindPopup(popupHtml, { closeButton: false });
      marker.addTo(hotelLayerGroup);
    });
  }

  function renderDayOnMap(day, shouldFitBounds) {
    dayLayerGroup.clearLayers();
    legLayers.clear();

    const allCoords = [];

    day.legs.forEach((leg) => {
      const modeMeta = DATA.transitModes[leg.mode] || DATA.transitModes.taxi;
      const isActive = leg.id === state.activeLegId;
      const coords = leg.routeCoords || [];
      coords.forEach((c) => allCoords.push(c));

      // White casing under polyline for crisp readability on road tiles
      const casing = L.polyline(coords, {
        color: '#FFFFFF',
        weight: isActive ? 9 : 6,
        opacity: isActive ? 0.92 : 0.45,
        lineCap: 'round',
        lineJoin: 'round',
        interactive: false
      }).addTo(dayLayerGroup);

      // Colored transit line
      const line = L.polyline(coords, {
        color: modeMeta.color,
        weight: isActive ? 5.5 : 3.5,
        opacity: isActive ? 0.96 : 0.45,
        dashArray: modeMeta.dashArray || undefined,
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(dayLayerGroup);

      line.on('click', () => {
        selectLeg(leg.id, { fromMap: true });
      });

      // Directional arrow(s) along route
      const arrows = [];
      if (coords.length >= 2) {
        const midIdx = Math.floor((coords.length - 1) / 2);
        const p1 = coords[midIdx];
        const p2 = coords[midIdx + 1];
        const midLat = (p1[0] + p2[0]) / 2;
        const midLng = (p1[1] + p2[1]) / 2;
        const angle = computeBearing(p1, p2);

        const arrowIcon = L.divIcon({
          className: 'route-arrow-marker',
          html: `<svg class="route-arrow-svg" width="18" height="18" viewBox="0 0 24 24" style="transform: rotate(${angle}deg);">
            <path d="M12 2 L20 20 L12 15.5 L4 20 Z" fill="${escapeHtml(modeMeta.color)}" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
          </svg>`,
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        });

        const arrowMarker = L.marker([midLat, midLng], {
          icon: arrowIcon,
          interactive: false,
          opacity: isActive ? 1 : 0.45,
          zIndexOffset: isActive ? 600 : 100
        }).addTo(dayLayerGroup);
        arrows.push(arrowMarker);
      }

      // Boarding marker (numbered step)
      const startCoord = coords[0] || [leg.boarding.lat, leg.boarding.lng];
      const startIcon = L.divIcon({
        className: 'custom-stop-marker',
        html: `<div class="stop-pin ${isActive ? 'is-active' : ''}" style="--pin-color:${escapeHtml(modeMeta.color)}">${escapeHtml(leg.stepNum)}</div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
      });

      const startMarker = L.marker(startCoord, {
        icon: startIcon,
        zIndexOffset: isActive ? 800 : 300
      }).addTo(dayLayerGroup);

      startMarker.bindPopup(
        `<div class="popup-title">Step ${escapeHtml(leg.stepNum)} 上车 · ${escapeHtml(leg.boarding.zhName)}</div>
         <div class="popup-ko">${escapeHtml(leg.boarding.koName)}</div>
         <div class="popup-sub">${escapeHtml(leg.transit.lineBadge)} → ${escapeHtml(leg.transit.directionKo)}</div>`,
        { closeButton: false }
      );
      startMarker.on('click', () => {
        selectLeg(leg.id, { fromMap: true });
      });

      // Alighting marker (hollow endpoint pin)
      const endCoord = coords[coords.length - 1];
      let endMarker = null;
      if (endCoord && (Math.abs(endCoord[0] - startCoord[0]) > 0.0004 || Math.abs(endCoord[1] - startCoord[1]) > 0.0004)) {
        const endIcon = L.divIcon({
          className: 'custom-stop-marker',
          html: `<div class="stop-pin is-end ${isActive ? 'is-active' : ''}" style="--pin-color:${escapeHtml(modeMeta.color)}">终</div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10]
        });

        endMarker = L.marker(endCoord, {
          icon: endIcon,
          zIndexOffset: isActive ? 750 : 250
        }).addTo(dayLayerGroup);

        endMarker.bindPopup(
          `<div class="popup-title">Step ${escapeHtml(leg.stepNum)} 下车 · ${escapeHtml(leg.alighting.zhName)}</div>
           <div class="popup-ko">${escapeHtml(leg.alighting.koName)}</div>
           <div class="popup-sub">${escapeHtml(leg.alighting.duration)} · ${escapeHtml(leg.alighting.fare)}</div>`,
          { closeButton: false }
        );
        endMarker.on('click', () => {
          selectLeg(leg.id, { fromMap: true });
        });
      }

      legLayers.set(leg.id, { casing, line, arrows, startMarker, endMarker, modeMeta, coords });
    });

    if (shouldFitBounds && allCoords.length > 0) {
      const bounds = L.latLngBounds(allCoords);
      const pad = getMapFlyPadding();
      map.flyToBounds(bounds, {
        ...pad,
        maxZoom: 14,
        duration: 0.65
      });
    }
  }

  function focusLegOnMap(legId) {
    const entry = legLayers.get(legId);
    if (!entry || !entry.coords || entry.coords.length === 0) return;

    const bounds = L.latLngBounds(entry.coords);
    const pad = getMapFlyPadding();
    map.flyToBounds(bounds, {
      ...pad,
      maxZoom: 15,
      duration: 0.65
    });

    // Bring active route to front and open boarding popup
    entry.casing.bringToFront();
    entry.line.bringToFront();
    if (entry.startMarker) {
      entry.startMarker.openPopup();
    }
  }

  /* ========================================================================
     UI Rendering
     ======================================================================== */

  function renderDayTabs() {
    const html = DATA.days
      .map((d) => {
        const isActive = d.id === state.activeDayId;
        const dotClass = `dot-${d.weather.level || 'good'}`;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive ? 'true' : 'false'}"
            class="day-tab ${isActive ? 'active' : ''}"
            data-day-id="${escapeHtml(d.id)}"
          >
            <span class="day-tab-dot ${dotClass}" aria-hidden="true"></span>
            <span class="day-tab-num">D${escapeHtml(d.dayNum)}</span>
            <span class="day-tab-date">${escapeHtml(d.shortDate)}</span>
          </button>
        `;
      })
      .join('');

    const desktopTabs = document.getElementById('desktop-day-tabs');
    const mobileTabs = document.getElementById('mobile-day-tabs');
    if (desktopTabs) desktopTabs.innerHTML = html;
    if (mobileTabs) mobileTabs.innerHTML = html;
  }

  function renderOverallProgress() {
    const { done, total } = getAllLegsCount();
    const badge = document.getElementById('overall-progress-badge');
    if (badge) {
      badge.textContent = `${done}/${total} 段`;
    }
  }

  function renderMobileBars(day) {
    const w = day.weather;
    const progress = getDayProgress(day);
    const mobileWeather = document.getElementById('mobile-weather-bar');
    if (mobileWeather) {
      mobileWeather.innerHTML = `
        <div class="mobile-weather-left">
          <span class="mobile-weather-badge">D${escapeHtml(day.dayNum)} ${escapeHtml(day.weekday)}</span>
          <span>${escapeHtml(w.temp)} · ${escapeHtml(w.condition)} · 日落 ${escapeHtml(w.sunset)}</span>
        </div>
        <span class="progress-text">${progress.done}/${progress.total}</span>
      `;
    }

    const nextPending = day.legs.find((l) => !state.completed[l.id]);
    const miniSummary = document.getElementById('sheet-mini-summary');
    if (miniSummary) {
      const subText = nextPending
        ? `下一程 #${nextPending.stepNum}：${nextPending.title}`
        : '今日全部乘车步骤已完成';
      miniSummary.innerHTML = `
        <div class="sheet-mini-title">Day ${escapeHtml(day.dayNum)} · ${escapeHtml(day.title)}</div>
        <div class="sheet-mini-sub">${escapeHtml(subText)}</div>
      `;
    }
  }

  function renderDayOverview(day) {
    const w = day.weather;
    const hotel = DATA.hotels[day.baseHotelId];
    const progress = getDayProgress(day);
    const weatherClass =
      w.level === 'best'
        ? 'weather-best'
        : w.level === 'rain'
        ? 'weather-rain'
        : w.level === 'warn'
        ? 'weather-warn'
        : '';

    const container = document.getElementById('day-header-card');
    if (!container) return;

    container.innerHTML = `
      <div class="day-overview-top">
        <h2 class="day-overview-title">Day ${escapeHtml(day.dayNum)}（${escapeHtml(day.shortDate)} ${escapeHtml(day.weekday)}）· ${escapeHtml(day.title)}</h2>
        ${hotel ? `<span class="day-base-tag">住 ${escapeHtml(hotel.shortName)}</span>` : ''}
      </div>
      <div class="weather-pills">
        <span class="weather-chip ${weatherClass}">${escapeHtml(w.condition)} · ${escapeHtml(w.temp)}</span>
        <span class="weather-chip">降雨 ${escapeHtml(w.rain)}</span>
        <span class="weather-chip">风力 ${escapeHtml(w.wind)}</span>
        <span class="weather-chip">日落 ${escapeHtml(w.sunset)}</span>
      </div>
      <div class="day-progress-row">
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="width: ${progress.pct}%"></div>
        </div>
        <span class="progress-text">已完成 ${progress.done}/${progress.total}</span>
        <button type="button" id="btn-jump-next" class="btn-next-step">下一待办</button>
      </div>
    `;

    const jumpBtn = document.getElementById('btn-jump-next');
    if (jumpBtn) {
      jumpBtn.addEventListener('click', () => {
        const nextLeg = day.legs.find((l) => !state.completed[l.id]) || day.legs[0];
        if (nextLeg) {
          selectLeg(nextLeg.id, { fromMap: false, scrollCard: true });
        }
      });
    }
  }

  function renderDayAlerts(day) {
    const box = document.getElementById('day-alerts-box');
    if (!box) return;
    if (!day.dayAlerts || day.dayAlerts.length === 0) {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = day.dayAlerts
      .map((a) => {
        const icon = a.level === 'critical' ? '⚠️' : a.level === 'warn' ? '⏱️' : 'ℹ️';
        return `
          <div class="gate-banner level-${escapeHtml(a.level)}">
            <span class="gate-icon" aria-hidden="true">${icon}</span>
            <span>${escapeHtml(a.text)}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderLegs(day) {
    const container = document.getElementById('legs-container');
    if (!container) return;

    container.innerHTML = day.legs
      .map((leg) => {
        const modeMeta = DATA.transitModes[leg.mode] || DATA.transitModes.taxi;
        const isActive = leg.id === state.activeLegId;
        const isDone = Boolean(state.completed[leg.id]);
        const naverQuery =
          leg.mode === 'taxi' || leg.mode === 'walk'
            ? leg.alighting.koName
            : leg.boarding.koName;
        const naverUrl = buildNaverMapUrl(naverQuery);
        const googleUrl = buildGoogleMapsDirUrl(leg);

        const gateHtml = leg.gateAlert
          ? `<div class="gate-banner leg-gate-alert level-${escapeHtml(leg.gateAlert.level)}">
               <span class="gate-icon" aria-hidden="true">${leg.gateAlert.level === 'critical' ? '🚨' : leg.gateAlert.level === 'warn' ? '⚠️' : '💡'}</span>
               <span>${escapeHtml(leg.gateAlert.text)}</span>
             </div>`
          : '';

        return `
          <article
            class="leg-card ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}"
            data-leg-id="${escapeHtml(leg.id)}"
            style="--mode-color: ${escapeHtml(modeMeta.color)}"
          >
            <div class="leg-head">
              <div class="leg-meta-left">
                <span class="leg-step-num">${escapeHtml(leg.stepNum)}</span>
                <span class="leg-time">${escapeHtml(leg.time)}</span>
                <span class="mode-badge" style="background:${escapeHtml(modeMeta.badgeBg)};color:${escapeHtml(modeMeta.badgeText)};border-color:${escapeHtml(modeMeta.badgeBorder)}">
                  ${escapeHtml(modeMeta.shortLabel)}
                </span>
                ${leg.optionTag ? `<span class="option-tag">${escapeHtml(leg.optionTag)}</span>` : ''}
              </div>
              <label class="done-toggle" data-stop-prop="true">
                <input type="checkbox" class="leg-done-checkbox" data-leg-id="${escapeHtml(leg.id)}" ${isDone ? 'checked' : ''} />
                <span>${isDone ? '已完成' : '打卡'}</span>
              </label>
            </div>

            <h3 class="leg-title">${escapeHtml(leg.title)}</h3>

            ${gateHtml}

            <div class="leg-spec-grid">
              <div class="spec-row">
                <div class="spec-label">上车点</div>
                <div class="spec-value">
                  <div class="stop-main-line">
                    <span class="stop-zh">${escapeHtml(leg.boarding.zhName)}</span>
                    <span class="ko-chip">${escapeHtml(leg.boarding.koName)}</span>
                    <button type="button" class="btn-copy-ko" data-copy-ko="${escapeHtml(leg.boarding.koName)}" data-stop-prop="true">复制</button>
                  </div>
                  <div class="spec-sub">${escapeHtml(leg.boarding.walkHint)}</div>
                </div>
              </div>

              <div class="spec-row">
                <div class="spec-label">车次方向</div>
                <div class="spec-value">
                  <div class="stop-main-line">
                    <span class="stop-zh">${escapeHtml(leg.transit.lineBadge)}</span>
                    <span class="direction-ko-highlight">${escapeHtml(leg.transit.directionKo)}</span>
                  </div>
                  <div class="spec-sub">${escapeHtml(leg.transit.directionZh)} · 间隔：${escapeHtml(leg.transit.interval)}</div>
                </div>
              </div>

              <div class="spec-row">
                <div class="spec-label">下车点</div>
                <div class="spec-value">
                  <div class="stop-main-line">
                    <span class="stop-zh">${escapeHtml(leg.alighting.zhName)}</span>
                    <span class="ko-chip">${escapeHtml(leg.alighting.koName)}</span>
                    <button type="button" class="btn-copy-ko" data-copy-ko="${escapeHtml(leg.alighting.koName)}" data-stop-prop="true">复制</button>
                  </div>
                  <div class="fare-line">
                    <span class="fare-pill">⏱ ${escapeHtml(leg.alighting.duration)}</span>
                    <span class="fare-pill">💳 ${escapeHtml(leg.alighting.fare)}</span>
                  </div>
                  <div class="spec-sub">${escapeHtml(leg.alighting.tmoneyHint)}</div>
                </div>
              </div>
            </div>

            <div class="leg-actions" data-stop-prop="true">
              <a class="action-btn btn-naver" href="${escapeHtml(naverUrl)}" target="_blank" rel="noopener noreferrer">
                Naver 实时
              </a>
              <a class="action-btn btn-google" href="${escapeHtml(googleUrl)}" target="_blank" rel="noopener noreferrer">
                Google 路线
              </a>
              <button type="button" class="action-btn btn-taxi-card" data-open-taxi="${escapeHtml(leg.id)}">
                🚖 亮给司机看
              </button>
            </div>

            <div class="planb-strip">
              <strong>Plan B 打车：</strong>${escapeHtml(leg.taxiPlanB.duration)} · ${escapeHtml(leg.taxiPlanB.costKrw)}（${escapeHtml(leg.taxiPlanB.costCny)}）— ${escapeHtml(leg.taxiPlanB.note)}
            </div>

            ${renderLegDrawers(leg)}

            ${leg.notes ? `<div class="leg-note">注：${escapeHtml(leg.notes)}</div>` : ''}
          </article>
        `;
      })
      .join('');
  }

  function renderLegDrawers(leg) {
    const parts = [];

    if (Array.isArray(leg.dining) && leg.dining.length > 0) {
      const itemsHtml = leg.dining
        .map(
          (d, idx) => `
          <div class="dining-item">
            <div class="dining-head">
              <span class="dining-meal-tag">${escapeHtml(d.mealTag)}</span>
              <span class="dining-hours">${escapeHtml(d.hours)}</span>
            </div>
            <div class="dining-name-row">
              <span>${escapeHtml(d.nameZh)}</span>
              <span class="ko-chip">${escapeHtml(d.nameKo)}</span>
            </div>
            <div class="spec-sub">${escapeHtml(d.addressKo)}</div>
            <div class="dining-order-box">
              <div class="dining-order-ko">${escapeHtml(d.orderKo)}</div>
              <div class="dining-order-zh">${escapeHtml(d.orderZh)}</div>
            </div>
            <div class="dining-how"><strong>本土吃法：</strong>${escapeHtml(d.howToEat)}</div>
            <div class="dining-actions">
              <button type="button" class="btn-order-card" data-open-order="${escapeHtml(leg.id)}" data-dining-idx="${idx}">
                🗣️ 亮给店员看
              </button>
              <button type="button" class="btn-copy-order" data-copy-ko="${escapeHtml(d.orderKo)}">
                复制点菜韩文
              </button>
            </div>
          </div>
        `
        )
        .join('');

      const firstLabel = leg.dining[0].nameKo || leg.dining[0].nameZh;
      const countSuffix = leg.dining.length > 1 ? ` 等 ${leg.dining.length} 家` : '';
      parts.push(`
        <details class="leg-drawer drawer-dining" data-stop-prop="true">
          <summary>
            <span class="drawer-summary-left">
              <span aria-hidden="true">🍜</span>
              <span>餐食 &amp; 点菜卡 · ${escapeHtml(firstLabel)}${escapeHtml(countSuffix)}</span>
            </span>
            <span class="drawer-chevron" aria-hidden="true">▼</span>
          </summary>
          <div class="drawer-body">${itemsHtml}</div>
        </details>
      `);
    }

    if (leg.guide) {
      parts.push(`
        <details class="leg-drawer drawer-guide" data-stop-prop="true">
          <summary>
            <span class="drawer-summary-left">
              <span aria-hidden="true">🧭</span>
              <span>顶级私导讲解 · ${escapeHtml(leg.guide.placeTitle)}</span>
            </span>
            <span class="drawer-chevron" aria-hidden="true">▼</span>
          </summary>
          <div class="drawer-body">
            <div class="guide-grid">
              <div class="guide-row">
                <span class="guide-tag">看什么</span>
                <span>${escapeHtml(leg.guide.whatToSee)}</span>
              </div>
              <div class="guide-row">
                <span class="guide-tag">怎么看</span>
                <span>${escapeHtml(leg.guide.howToSee)}</span>
              </div>
              <div class="guide-row">
                <span class="guide-tag">背后历史</span>
                <span>${escapeHtml(leg.guide.history)}</span>
              </div>
            </div>
          </div>
        </details>
      `);
    }

    if (parts.length === 0) return '';
    return `<div class="leg-drawers" data-stop-prop="true">${parts.join('')}</div>`;
  }

  function renderLegend() {
    const list = document.getElementById('legend-list');
    if (list) {
      list.innerHTML = Object.values(DATA.transitModes)
        .map(
          (m) => `
          <div class="legend-item">
            <span class="legend-line ${m.dashArray ? 'is-dashed' : ''}" style="border-top-color:${escapeHtml(m.color)}"></span>
            <span>${escapeHtml(m.label)}</span>
          </div>
        `
        )
        .join('');
    }

    const emergencyList = document.getElementById('emergency-list');
    if (emergencyList && Array.isArray(DATA.emergencyContacts)) {
      emergencyList.innerHTML = DATA.emergencyContacts
        .map(
          (c) => `
          <div class="emergency-item">
            <div class="emergency-top">
              <span>${escapeHtml(c.label)}</span>
              <a class="emergency-tel" href="tel:${escapeHtml(c.phone)}">${escapeHtml(c.phone)}</a>
            </div>
            <div class="emergency-note">${escapeHtml(c.note)}</div>
          </div>
        `
        )
        .join('');
    }

    const unverifiedList = document.getElementById('unverified-list');
    if (unverifiedList && Array.isArray(DATA.unverifiedReminders)) {
      unverifiedList.innerHTML = DATA.unverifiedReminders
        .map((txt) => `<li>${escapeHtml(txt)}</li>`)
        .join('');
    }
  }

  /* ========================================================================
     State Transitions
     ======================================================================== */

  function selectDay(dayId) {
    const day = DATA.days.find((d) => d.id === dayId);
    if (!day) return;

    state.activeDayId = day.id;
    // Default active leg = first uncompleted leg, or first leg
    const firstPending = day.legs.find((l) => !state.completed[l.id]);
    state.activeLegId = firstPending ? firstPending.id : day.legs[0].id;

    renderDayTabs();
    renderOverallProgress();
    renderMobileBars(day);
    renderDayOverview(day);
    renderDayAlerts(day);
    renderLegs(day);
    renderDayOnMap(day, true);

    const scrollBody = document.getElementById('panel-scroll-body');
    if (scrollBody) scrollBody.scrollTop = 0;
  }

  function selectLeg(legId, opts = {}) {
    const day = getActiveDay();
    const leg = day.legs.find((l) => l.id === legId);
    if (!leg) return;

    state.activeLegId = legId;

    // Update card highlight
    document.querySelectorAll('.leg-card').forEach((card) => {
      card.classList.toggle('is-active', card.dataset.legId === legId);
    });

    // If clicked from map on mobile while sheet is collapsed, open to half so user sees details
    if (opts.fromMap && isMobileViewport() && state.sheetState === 'collapsed') {
      setSheetState('half');
    }

    // Re-render map styling so selected leg is bold + highlighted
    renderDayOnMap(day, false);
    focusLegOnMap(legId);

    // Scroll active card into view when triggered from map or jump button
    if (opts.fromMap || opts.scrollCard) {
      const cardEl = document.querySelector(`.leg-card[data-leg-id="${CSS.escape(legId)}"]`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
  }

  function toggleLegDone(legId, isChecked) {
    if (isChecked) {
      state.completed[legId] = true;
    } else {
      delete state.completed[legId];
    }
    saveCompleted();

    const day = getActiveDay();
    renderOverallProgress();
    renderMobileBars(day);
    renderDayOverview(day);

    const card = document.querySelector(`.leg-card[data-leg-id="${CSS.escape(legId)}"]`);
    if (card) {
      card.classList.toggle('is-done', isChecked);
      const labelSpan = card.querySelector('.done-toggle span');
      if (labelSpan) labelSpan.textContent = isChecked ? '已完成' : '打卡';
    }
  }

  function setSheetState(nextState) {
    if (!['collapsed', 'half', 'expanded'].includes(nextState)) return;
    state.sheetState = nextState;

    const panel = document.getElementById('execution-panel');
    if (panel) {
      panel.classList.remove('sheet-collapsed', 'sheet-half', 'sheet-expanded');
      panel.classList.add(`sheet-${nextState}`);
    }
    const locateFab = document.getElementById('btn-locate-me');
    if (locateFab) {
      locateFab.classList.remove('sheet-pos-collapsed', 'sheet-pos-half', 'sheet-pos-expanded');
      locateFab.classList.add(`sheet-pos-${nextState}`);
    }

    document.querySelectorAll('.sheet-state-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sheet === nextState);
    });

    // Allow CSS transition to settle before invalidating Leaflet size
    setTimeout(() => {
      if (map) map.invalidateSize();
    }, 260);
  }

  function setSidebarCollapsed(collapsed) {
    state.sidebarCollapsed = collapsed;
    const panel = document.getElementById('execution-panel');
    const expandBtn = document.getElementById('btn-expand-sidebar');
    if (panel) panel.classList.toggle('sidebar-collapsed', collapsed);
    if (expandBtn) expandBtn.classList.toggle('hidden', !collapsed);
  }

  function setToolsOpen(open) {
    state.toolsOpen = open;
    const btn = document.getElementById('btn-toggle-tools');
    const pop = document.getElementById('map-tools-popover');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (pop) pop.classList.toggle('hidden', !open);
  }

  /* ========================================================================
     High-Contrast Full-Screen Modal (Taxi Card & Restaurant Order Card)
     ======================================================================== */

  function openTaxiCardByLegId(legId) {
    const day = getActiveDay();
    const leg = day.legs.find((l) => l.id === legId);
    if (!leg || !leg.taxiCard) return;

    currentTaxiCard = {
      copyText: `${leg.taxiCard.destKo} ${leg.taxiCard.addressKo}`,
      copyLabel: leg.taxiCard.addressKo
    };

    const badge = document.getElementById('taxi-badge');
    const destEl = document.getElementById('taxi-dest-ko');
    const addrLabel = document.getElementById('taxi-address-label');
    const phrasesBox = document.getElementById('taxi-phrases-box');
    const copyBtn = document.getElementById('btn-copy-taxi-addr');

    if (badge) badge.textContent = 'TAXI CARD · 亮给韩国司机看';
    if (destEl) destEl.classList.remove('is-order-mode');
    if (addrLabel) addrLabel.textContent = '도로명 주소（韩文路名地址）';
    if (phrasesBox) phrasesBox.classList.add('hidden');
    if (copyBtn) copyBtn.textContent = '复制韩文地址';

    document.getElementById('taxi-note-ko').textContent =
      leg.taxiCard.noteKo || '기사님, 여기로 가주세요.';
    destEl.textContent = leg.taxiCard.destKo;
    document.getElementById('taxi-address-ko').textContent = leg.taxiCard.addressKo;
    document.getElementById('taxi-dest-zh').textContent = `中文对照：${leg.taxiCard.destZh}`;

    const naverLink = document.getElementById('taxi-naver-link');
    if (naverLink) {
      naverLink.href = buildNaverMapUrl(leg.taxiCard.addressKo || leg.taxiCard.destKo);
      naverLink.textContent = '在 Naver Map 打开';
    }

    document.getElementById('taxi-modal').classList.remove('hidden');
  }

  function openOrderCard(legId, diningIdx) {
    const day = getActiveDay();
    const leg = day.legs.find((l) => l.id === legId);
    if (!leg || !Array.isArray(leg.dining) || !leg.dining[diningIdx]) return;

    const d = leg.dining[diningIdx];
    currentTaxiCard = {
      copyText: d.orderKo,
      copyLabel: d.orderKo
    };

    const badge = document.getElementById('taxi-badge');
    const destEl = document.getElementById('taxi-dest-ko');
    const addrLabel = document.getElementById('taxi-address-label');
    const phrasesBox = document.getElementById('taxi-phrases-box');
    const copyBtn = document.getElementById('btn-copy-taxi-addr');

    if (badge) badge.textContent = 'ORDER CARD · 亮给韩国店员看';
    if (destEl) destEl.classList.add('is-order-mode');
    if (addrLabel) addrLabel.textContent = '点菜内容对照 & 本土吃法';
    if (copyBtn) copyBtn.textContent = '复制点菜韩文';

    document.getElementById('taxi-note-ko').textContent = `${d.nameKo} · 저기요, 주문할게요!`;
    destEl.textContent = d.orderKo;
    document.getElementById('taxi-address-ko').textContent = d.orderZh;
    document.getElementById('taxi-dest-zh').textContent = `吃法：${d.howToEat}（${d.hours}）`;

    if (phrasesBox && Array.isArray(DATA.universalOrderPhrases)) {
      phrasesBox.innerHTML = `
        <div class="taxi-phrases-title">万能三句 · 随时手指给店员看</div>
        <div class="taxi-phrases-grid">
          ${DATA.universalOrderPhrases
            .map(
              (p) => `
              <div class="phrase-pill">
                <span class="phrase-pill-label">${escapeHtml(p.label)}（${escapeHtml(p.zh)}）</span>
                <span class="phrase-pill-ko">${escapeHtml(p.ko)}</span>
              </div>
            `
            )
            .join('')}
        </div>
      `;
      phrasesBox.classList.remove('hidden');
    }

    const naverLink = document.getElementById('taxi-naver-link');
    if (naverLink) {
      naverLink.href = buildNaverMapUrl(`${d.nameKo} ${d.addressKo}`);
      naverLink.textContent = '在 Naver 查店址';
    }

    document.getElementById('taxi-modal').classList.remove('hidden');
  }

  function closeTaxiCard() {
    document.getElementById('taxi-modal').classList.add('hidden');
    currentTaxiCard = null;
  }

  /* ========================================================================
     Event Binding
     ======================================================================== */

  function bindEvents() {
    // Day tabs click (both desktop and mobile)
    document.addEventListener('click', (e) => {
      const tab = e.target.closest('.day-tab');
      if (tab && tab.dataset.dayId) {
        selectDay(tab.dataset.dayId);
        return;
      }

      // Copy Korean station name
      const copyBtn = e.target.closest('[data-copy-ko]');
      if (copyBtn) {
        e.stopPropagation();
        copyText(copyBtn.dataset.copyKo, copyBtn.dataset.copyKo);
        return;
      }

      // Open Taxi Card modal
      const taxiBtn = e.target.closest('[data-open-taxi]');
      if (taxiBtn) {
        e.stopPropagation();
        openTaxiCardByLegId(taxiBtn.dataset.openTaxi);
        return;
      }

      // Open Restaurant Order Card modal
      const orderBtn = e.target.closest('[data-open-order]');
      if (orderBtn) {
        e.stopPropagation();
        openOrderCard(orderBtn.dataset.openOrder, Number(orderBtn.dataset.diningIdx || 0));
        return;
      }

      // Close Taxi Card modal via backdrop
      if (e.target.closest('[data-close-taxi]')) {
        closeTaxiCard();
        return;
      }

      // Sheet state buttons
      const sheetBtn = e.target.closest('.sheet-state-btn');
      if (sheetBtn && sheetBtn.dataset.sheet) {
        setSheetState(sheetBtn.dataset.sheet);
        return;
      }

      // Quick view actions in tools popover
      const toolChip = e.target.closest('[data-action]');
      if (toolChip) {
        const action = toolChip.dataset.action;
        if (action === 'fit-day') {
          renderDayOnMap(getActiveDay(), true);
        } else if (action === 'fit-island') {
          map.flyTo([33.37, 126.55], 10, { duration: 0.65 });
        } else if (action === 'focus-elin') {
          const h = DATA.hotels.elin;
          map.flyTo([h.lat, h.lng], 15, { duration: 0.65 });
        } else if (action === 'focus-yeon') {
          const h = DATA.hotels.yeon;
          map.flyTo([h.lat, h.lng], 15, { duration: 0.65 });
        }
        setToolsOpen(false);
        return;
      }

      // Close tools popover when clicking outside
      if (state.toolsOpen && !e.target.closest('.map-tools-anchor')) {
        setToolsOpen(false);
      }

      // Click on Leg Card -> focus on map
      const legCard = e.target.closest('.leg-card');
      if (legCard && !e.target.closest('[data-stop-prop="true"]')) {
        selectLeg(legCard.dataset.legId, { fromMap: false });
      }
    });

    // Checkbox change
    document.addEventListener('change', (e) => {
      if (e.target.classList.contains('leg-done-checkbox')) {
        toggleLegDone(e.target.dataset.legId, e.target.checked);
      }
    });

    // Desktop sidebar collapse / expand
    document.getElementById('btn-collapse-sidebar')?.addEventListener('click', () => {
      setSidebarCollapsed(true);
    });
    document.getElementById('btn-expand-sidebar')?.addEventListener('click', () => {
      setSidebarCollapsed(false);
    });

    // Map tools toggle
    document.getElementById('btn-toggle-tools')?.addEventListener('click', () => {
      setToolsOpen(!state.toolsOpen);
    });

    // Reset progress
    document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
      state.completed = {};
      saveCompleted();
      const day = getActiveDay();
      renderOverallProgress();
      renderMobileBars(day);
      renderDayOverview(day);
      renderLegs(day);
      setToolsOpen(false);
      showToast('已清空全部完成勾选');
    });

    // Taxi / Order modal controls
    document.getElementById('btn-close-taxi')?.addEventListener('click', closeTaxiCard);
    document.getElementById('btn-copy-taxi-addr')?.addEventListener('click', () => {
      if (currentTaxiCard) {
        copyText(currentTaxiCard.copyText, currentTaxiCard.copyLabel);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeTaxiCard();
        setToolsOpen(false);
      }
    });

    // Mobile Bottom Sheet touch drag gesture
    const dragZone = document.getElementById('sheet-drag-zone');
    if (dragZone) {
      let startY = 0;
      let dragging = false;

      dragZone.addEventListener(
        'touchstart',
        (e) => {
          if (e.target.closest('.sheet-state-btn')) return;
          startY = e.touches[0].clientY;
          dragging = true;
        },
        { passive: true }
      );

      dragZone.addEventListener(
        'touchend',
        (e) => {
          if (!dragging) return;
          dragging = false;
          const endY = e.changedTouches[0].clientY;
          const delta = endY - startY;
          if (delta < -35) {
            // Swiped up
            if (state.sheetState === 'collapsed') setSheetState('half');
            else if (state.sheetState === 'half') setSheetState('expanded');
          } else if (delta > 35) {
            // Swiped down
            if (state.sheetState === 'expanded') setSheetState('half');
            else if (state.sheetState === 'half') setSheetState('collapsed');
          }
        },
        { passive: true }
      );
    }

    // Handle window resize
    window.addEventListener('resize', () => {
      if (map) map.invalidateSize();
    });

    // Live GPS user location button
    const locateBtn = document.getElementById('btn-locate-me');
    if (locateBtn) {
      locateBtn.addEventListener('click', handleLocateMe);
    }
  }

  /* ========================================================================
     Live GPS User Location (Blue Dot + Accuracy Circle + Distance to Stop)
     ======================================================================== */

  let userLocWatchId = null;
  let userLocMarker = null;
  let userLocCircle = null;
  let lastUserLatLng = null;

  function haversineMeters(lat1, lng1, lat2, lng2) {
    const R = 6371000;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDist(meters) {
    if (meters < 1000) return `${Math.round(meters)}m`;
    return `${(meters / 1000).toFixed(1)}km`;
  }

  function buildDistanceHint(lat, lng) {
    const day = getActiveDay();
    const leg = day && day.legs && day.legs.find((l) => l.id === state.activeLegId);
    if (leg && leg.boarding && typeof leg.boarding.lat === 'number' && typeof leg.boarding.lng === 'number') {
      const dist = haversineMeters(lat, lng, leg.boarding.lat, leg.boarding.lng);
      return ` · 距当前上车点约 ${formatDist(dist)}`;
    }
    return '';
  }

  function updateUserLocationOnMap(lat, lng, accuracy, shouldFly) {
    lastUserLatLng = [lat, lng];
    const icon = L.divIcon({
      className: 'user-loc-wrapper',
      html: '<div class="user-loc-pulse"></div><div class="user-loc-dot"></div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

    if (!userLocMarker) {
      userLocMarker = L.marker([lat, lng], { icon, zIndexOffset: 2000 }).addTo(map);
      userLocMarker.bindTooltip('我的实时位置', { direction: 'top', offset: [0, -10] });
    } else {
      userLocMarker.setLatLng([lat, lng]);
    }

    const radius = Math.min(Math.max(accuracy || 30, 15), 400);
    if (!userLocCircle) {
      userLocCircle = L.circle([lat, lng], {
        radius,
        color: '#2563EB',
        weight: 1.5,
        opacity: 0.45,
        fillColor: '#3B82F6',
        fillOpacity: 0.14,
        interactive: false
      }).addTo(map);
    } else {
      userLocCircle.setLatLng([lat, lng]);
      userLocCircle.setRadius(radius);
    }

    const btn = document.getElementById('btn-locate-me');
    if (btn) {
      btn.classList.remove('loc-loading');
      btn.classList.add('loc-active');
    }

    if (shouldFly && map) {
      const targetZoom = Math.max(map.getZoom(), 15);
      map.flyTo([lat, lng], targetZoom, { duration: 0.7 });
      showToast(`已定位${buildDistanceHint(lat, lng)}`);
    }
  }

  function handleLocateMe() {
    if (!navigator.geolocation) {
      showToast('当前浏览器不支持 GPS 定位');
      return;
    }

    const btn = document.getElementById('btn-locate-me');
    if (userLocWatchId !== null && lastUserLatLng) {
      const [lat, lng] = lastUserLatLng;
      map.flyTo([lat, lng], Math.max(map.getZoom(), 15), { duration: 0.6 });
      showToast(`已回到我的位置${buildDistanceHint(lat, lng)}`);
      return;
    }

    if (btn) btn.classList.add('loc-loading');
    showToast('正在获取当前位置...');

    let flew = false;
    const onPos = (pos) => {
      const { latitude, longitude, accuracy } = pos.coords;
      updateUserLocationOnMap(latitude, longitude, accuracy, !flew);
      flew = true;
    };
    const onErr = (err, fatal) => {
      if (!fatal && flew) return;
      if (btn) {
        btn.classList.remove('loc-loading');
        if (fatal) btn.classList.remove('loc-active');
      }
      if (err && err.code === 1) {
        showToast('定位被拒绝：请在手机浏览器地址栏或设置中允许位置权限');
      } else if (fatal && !flew) {
        showToast('暂时无法获取定位，请检查手机定位开关或移至窗边');
      }
    };

    // Fast indoor-friendly initial fix (Wi-Fi/cell, <1s on iOS Safari)
    navigator.geolocation.getCurrentPosition(
      onPos,
      (err) => onErr(err, false),
      { enableHighAccuracy: false, maximumAge: 60000, timeout: 8000 }
    );

    // Continuous high-accuracy live GPS tracking
    userLocWatchId = navigator.geolocation.watchPosition(
      onPos,
      (err) => {
        if (err && err.code === 1 && userLocWatchId !== null) {
          navigator.geolocation.clearWatch(userLocWatchId);
          userLocWatchId = null;
        }
        onErr(err, !flew);
      },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 25000 }
    );
  }

  /* ========================================================================
     Bootstrap
     ======================================================================== */

  function init() {
    initMap();
    renderLegend();
    bindEvents();
    const initialDayId = detectInitialDayId();
    selectDay(initialDayId);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
