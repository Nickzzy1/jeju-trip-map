/**
 * Jeju 6-Day Transit Map — Interactive Engine (Wave 2)
 * Zero build dependencies. Works over file:// and https://.
 * Strict HTML escaping for XSS safety. Does not mutate JEJU_DATA.
 */

(function () {
  'use strict';

  const DATA = window.JEJU_DATA;
  const STORAGE_KEY = 'jeju_transit_completed_v1';

  // Display-only route colors (>= 5.4 contrast with white text; data.js untouched)
  const MODE_COLOR = {
    bus600: '#A84E08',
    bus111: '#0A6AA6',
    bus202: '#0B766C',
    bus240: '#BE2A2E',
    walk: '#2E7540',
    ferry: '#4A4FB0',
    taxi: '#4A5258'
  };

  const SVG_ALERT =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 1.5 15 14H1z"/><path d="M8 6v4"/><path d="M8 11.8v.6"/></svg>';
  const SVG_NOTICE_CHEVRON =
    '<svg class="notice-chevron" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 6 8 10 12 6"/></svg>';
  const SVG_COPY =
    '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5"/></svg>';
  const SVG_CHECK =
    '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5 9.5 7.2 13.2 14.5 5.2"/></svg>';
  const SVG_CHECK_SM =
    '<svg class="leg-row-done-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 8.5 6.5 12 13 4.5"/></svg>';
  const SVG_BED =
    '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12V6a1 1 0 0 1 1-1h2.5v3h8.5v4"/><path d="M2 9.5h12"/><circle cx="4.2" cy="7.2" r="0.8"/></svg>';

  const state = {
    activeDayId: null,
    activeLegId: null,
    userPickedLeg: false,
    completed: loadCompleted(),
    alertsOpenByDay: {},
    openSubtabByLeg: {}, // legId -> 'details' | 'dining' | 'guide' | null
    sidebarCollapsed: false,
    sheetState: 'half', // 'collapsed' | 'half' | 'expanded'
    toolsOpen: false,
    confirmReset: false,
    overviewMode: false
  };

  let map = null;
  let dayLayerGroup = null;
  let hotelLayerGroup = null;
  const legLayers = new Map();
  const hotelMarkers = [];

  let toastTimer = null;
  let autoAdvanceTimer = null;
  let pendingFlyLegId = null;
  let lastInteractionAt = 0;

  let currentModal = null; // { type: 'taxi'|'order', legId, diningIdx, copyText, copyLabel }
  let lastFocusedEl = null;
  let wakeLockSentinel = null;

  /* ========================================================================
     Utilities & Pure Helpers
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

  function linkifyPhones(rawText) {
    return escapeHtml(rawText).replace(
      /0\d{1,2}-\d{3,4}-\d{4}/g,
      '<a class="tel-link" href="tel:$&">$&</a>'
    );
  }

  function getModeColor(mode) {
    return MODE_COLOR[mode] || MODE_COLOR.taxi;
  }

  function parseTime(t) {
    const m = String(t || '').match(/^(\d\d:\d\d)(?:\s*–\s*(\d\d:\d\d))?\s*(.*)$/);
    return m ? { s: m[1], e: m[2] || '', x: m[3] || '' } : { s: String(t || ''), e: '', x: '' };
  }

  function toMinutes(hhmm) {
    const m = String(hhmm || '').match(/^(\d\d):(\d\d)$/);
    if (!m) return null;
    return parseInt(m[1], 10) * 60 + parseInt(m[2], 10);
  }

  function plateOf(leg) {
    if (leg.mode && leg.mode.startsWith('bus')) {
      const m = leg.transit && leg.transit.lineBadge ? leg.transit.lineBadge.match(/(\d{3})\s*路/) : null;
      return (m && m[1]) || '公交';
    }
    return { walk: '步行', ferry: '轮渡', taxi: '打车' }[leg.mode] || '出行';
  }

  function dedupe(zh, ko) {
    if (!zh || !ko) return zh || '';
    return zh
      .replace('（' + ko + '）', '')
      .replace('（' + ko + ' · ', '（')
      .replace('（' + ko + '，', '（');
  }

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function markInteraction() {
    lastInteractionAt = Date.now();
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

  function getSeoulNow() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(now);
    const mapParts = {};
    parts.forEach((p) => {
      mapParts[p.type] = p.value;
    });
    let hh = parseInt(mapParts.hour, 10);
    if (hh === 24) hh = 0;
    const mm = parseInt(mapParts.minute, 10);
    return {
      date: `${mapParts.year}-${mapParts.month}-${mapParts.day}`,
      minutes: hh * 60 + mm
    };
  }

  function getTodayIso() {
    return getSeoulNow().date;
  }

  function detectInitialDayId() {
    const today = getTodayIso();
    const matched = DATA.days.find((d) => d.date === today);
    return matched ? matched.id : DATA.days[0].id;
  }

  function getActiveDay() {
    return DATA.days.find((d) => d.id === state.activeDayId) || DATA.days[0];
  }

  function getMainLegs(day) {
    return day.legs.filter((l) => {
      const ov = getLegOverride(day.id, l.id);
      if (ov && ov.skip) return false;
      if (l.id === 'd5-backup') return Boolean(ov && ov.promote);
      return true;
    });
  }

  function pickNow(day) {
    const seoul = getSeoulNow();
    const main = getMainLegs(day);
    const uncompleted = main.filter((l) => !state.completed[l.id]);

    if (day.date !== seoul.date) {
      const target = uncompleted[0] || main[0] || day.legs[0];
      return { legId: target.id, status: '' };
    }

    if (uncompleted.length === 0) {
      const last = main[main.length - 1] || day.legs[0];
      return { legId: last.id, status: '今日已完成' };
    }

    for (let i = 0; i < main.length; i += 1) {
      const leg = main[i];
      if (state.completed[leg.id]) continue;
      const pt = effTime(day, leg);
      const start = toMinutes(pt.s);
      let end = pt.e ? toMinutes(pt.e) : null;
      if (end == null) {
        const next = main[i + 1];
        const nextStart = next ? toMinutes(effTime(day, next).s) : null;
        end = nextStart != null ? nextStart : start != null ? start + 120 : 1440;
      }

      if (end >= seoul.minutes) {
        let status = '下一程';
        if (start != null && start <= seoul.minutes && seoul.minutes <= end) {
          status = '进行中';
        } else if (start != null && start > seoul.minutes && start - seoul.minutes <= 90) {
          status = `还有 ${start - seoul.minutes} 分`;
        }
        return { legId: leg.id, status };
      }
    }

    const last = main[main.length - 1] || day.legs[0];
    return { legId: last.id, status: '今日行程时间已过' };
  }

  function getLegStatus(day, leg) {
    if (isLegSkipped(day.id, leg.id)) return { text: '已切换跳过', cls: 'is-muted' };
    if (leg.id === 'd5-backup' && !getMainLegs(day).includes(leg)) return { text: '备选', cls: 'is-muted' };
    if (state.completed[leg.id]) return { text: '已完成', cls: 'is-done' };
    const nowInfo = pickNow(day);
    if (nowInfo.legId === leg.id && nowInfo.status) {
      const cls = nowInfo.status === '今日行程时间已过' ? 'is-muted' : '';
      return { text: nowInfo.status, cls };
    }
    return { text: '', cls: '' };
  }

  function getAllLegsCount() {
    let total = 0;
    let done = 0;
    DATA.days.forEach((d) => {
      getMainLegs(d).forEach((leg) => {
        total += 1;
        if (state.completed[leg.id]) done += 1;
      });
    });
    return { total, done };
  }

  function getDayProgress(day) {
    const main = getMainLegs(day);
    const total = main.length;
    const done = main.filter((l) => Boolean(state.completed[l.id])).length;
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function buildNaverMapUrl(koQuery) {
    return `https://map.naver.com/p/search/${encodeURIComponent(koQuery || '제주도')}`;
  }

  function buildGoogleMapsDirUrl(leg) {
    const modeMeta = DATA.transitModes[leg.mode] || DATA.transitModes.taxi;
    const b = leg.boarding;
    const a = leg.alighting;
    const endCoord = leg.routeCoords[leg.routeCoords.length - 1];
    const destLat = a.lat != null ? a.lat : endCoord[0];
    const destLng = a.lng != null ? a.lng : endCoord[1];
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${b.lat},${b.lng}`)}&destination=${encodeURIComponent(`${destLat},${destLng}`)}&travelmode=${encodeURIComponent(modeMeta.googleMode)}`;
  }

  function isMobileViewport() {
    return window.innerWidth < 900;
  }

  function showToast(msg, opts = {}) {
    const el = document.getElementById('toast');
    if (!el) return;
    clearTimeout(toastTimer);

    if (opts.actionLabel && opts.onAction) {
      el.classList.add('has-action');
      el.innerHTML = `<span>${escapeHtml(msg)}</span><button type="button" class="toast-action-btn">${escapeHtml(opts.actionLabel)}</button>`;
      const btn = el.querySelector('.toast-action-btn');
      if (btn) {
        btn.addEventListener('click', () => {
          el.classList.add('hidden');
          clearTimeout(toastTimer);
          opts.onAction();
        });
      }
    } else {
      el.classList.remove('has-action');
      el.textContent = msg;
    }

    el.classList.remove('hidden');
    toastTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, opts.duration || 2200);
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
    if (meters < 1000) return `${Math.round(meters)} m`;
    return `${(meters / 1000).toFixed(1)} km`;
  }

  function getTopbarHeight() {
    const bar = document.querySelector('.mobile-top-bar');
    if (bar && isMobileViewport()) {
      const h = bar.getBoundingClientRect().height;
      if (h > 0) return h;
    }
    return 56;
  }

  function getHalfSheetHeight() {
    return Math.max(364, Math.min(456, Math.round(window.innerHeight * 0.54)));
  }

  function getTargetSheetHeight() {
    if (state.sheetState === 'collapsed') return 92;
    return getHalfSheetHeight();
  }

  function getMapFlyPadding() {
    if (isMobileViewport()) {
      const topH = getTopbarHeight();
      const targetSheetH = getTargetSheetHeight();
      return {
        paddingTopLeft: [28, Math.round(topH + 16)],
        paddingBottomRight: [72, Math.min(targetSheetH + 24, window.innerHeight - topH - 64)]
      };
    }
    const leftPad = state.sidebarCollapsed ? 60 : 456;
    return {
      paddingTopLeft: [leftPad, 56],
      paddingBottomRight: [72, 56]
    };
  }

  function flyToBoundsSafe(bounds, maxZoom) {
    const pad = getMapFlyPadding();
    if (prefersReducedMotion()) {
      map.fitBounds(bounds, { ...pad, maxZoom, animate: false });
    } else {
      map.flyToBounds(bounds, { ...pad, maxZoom, duration: 0.45 });
    }
  }

  // P0 #1: Center target latLng in the VISIBLE map area (above mobile sheet / right of desktop sidebar)
  function flyToSafe(latLng, zoom) {
    const size = map.getSize();
    let dx = 0;
    let dy = 0;
    if (isMobileViewport()) {
      const topH = getTopbarHeight();
      const visibleMidY = (topH + size.y - getTargetSheetHeight()) / 2;
      dy = size.y / 2 - visibleMidY;
    } else if (!state.sidebarCollapsed) {
      dx = -210;
    }
    const center = map.unproject(map.project(latLng, zoom).add([dx, dy]), zoom);
    if (prefersReducedMotion()) {
      map.setView(center, zoom, { animate: false });
    } else {
      map.flyTo(center, zoom, { duration: 0.45 });
    }
  }

  /* ========================================================================
     Map Initialization & Wave 2 No-Rebuild 3-Tier Rendering
     ======================================================================== */

  function initMap() {
    map = L.map('map', {
      center: [33.38, 126.55],
      zoom: 10,
      zoomControl: false,
      attributionControl: true
    });

    // Google Maps standard street tiles with zh-CN/ko labels (works over file:// and https://)
    L.tileLayer('https://mt{s}.google.com/vt/lyrs=m&hl=zh-CN&x={x}&y={y}&z={z}', {
      subdomains: ['0', '1', '2', '3'],
      attribution: '&copy; Google Maps',
      maxZoom: 19,
      className: 'jeju-light-tiles'
    }).addTo(map);

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    hotelLayerGroup = L.layerGroup().addTo(map);
    dayLayerGroup = L.layerGroup().addTo(map);

    map.on('zoomend moveend', updateHotelMarkers);
    map.on('dragstart', () => {
      if (gpsFollowing) {
        gpsFollowing = false;
        const btn = document.getElementById('btn-locate-me');
        if (btn) btn.classList.remove('loc-active');
      }
    });

    renderHotelPins();
  }

  function renderHotelPins() {
    hotelLayerGroup.clearLayers();
    hotelMarkers.length = 0;

    Object.values(DATA.hotels).forEach((h) => {
      const icon = L.divIcon({
        className: 'custom-stop-marker',
        html: `<div class="hotel-dot-wrap" data-hotel-id="${escapeHtml(h.id)}"><div class="hotel-dot">${SVG_BED}</div><span class="hotel-label">${escapeHtml(h.shortName)}</span></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11]
      });

      const marker = L.marker([h.lat, h.lng], { icon, zIndexOffset: 220 });
      const popupHtml = `
        <div class="popup-title">${escapeHtml(h.nameZh)}</div>
        <div class="popup-ko" lang="ko">${escapeHtml(h.nameKo)} · ${escapeHtml(h.addressKo)}</div>
        <div class="popup-sub">${escapeHtml(h.stayDays)}</div>
      `;
      marker.bindPopup(popupHtml, { closeButton: false, autoPan: false });
      marker.addTo(hotelLayerGroup);
      hotelMarkers.push({ marker, hotel: h });
    });
    updateHotelMarkers();
  }

  function updateHotelMarkers() {
    if (!map) return;
    const canvas = document.getElementById('map');
    const zoomed = map.getZoom() >= 14;
    if (canvas) canvas.classList.toggle('is-zoomed', zoomed);

    const mapW = map.getSize().x;
    hotelMarkers.forEach(({ marker }) => {
      const el = marker.getElement();
      if (!el) return;
      const wrap = el.querySelector('.hotel-dot-wrap');
      if (!wrap) return;
      const pt = map.latLngToContainerPoint(marker.getLatLng());
      wrap.classList.toggle('is-flip-left', pt.x > mapW - 120);
    });
  }

  function makeStartIcon(stepNum, color, isActive, isDone) {
    return L.divIcon({
      className: 'custom-stop-marker',
      html: `<div class="stop-hit"><div class="stop-pin ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}" style="--pin-color:${escapeHtml(color)}">${escapeHtml(stepNum)}</div></div>`,
      iconSize: [44, 44],
      iconAnchor: [22, 22]
    });
  }

  function makeEndIcon(color) {
    return L.divIcon({
      className: 'custom-stop-marker',
      html: `<div class="stop-hit"><div class="stop-pin is-end" style="--pin-color:${escapeHtml(color)}"></div></div>`,
      iconSize: [44, 44],
      iconAnchor: [22, 22]
    });
  }

  // Only called when changing day (never on leg switch!)
  function renderDayOnMap(day) {
    dayLayerGroup.clearLayers();
    legLayers.clear();

    day.legs.forEach((leg, idx) => {
      const modeMeta = DATA.transitModes[leg.mode] || DATA.transitModes.taxi;
      const color = getModeColor(leg.mode);
      const coords = leg.routeCoords || [];

      const casing = L.polyline(coords, {
        color: '#FFFFFF',
        weight: 10,
        opacity: 0,
        lineCap: 'round',
        lineJoin: 'round',
        interactive: false
      }).addTo(dayLayerGroup);

      const line = L.polyline(coords, {
        color: '#8A9196',
        weight: 3,
        opacity: 0.55,
        dashArray: modeMeta.dashArray || undefined,
        lineCap: 'round',
        lineJoin: 'round',
        interactive: false
      }).addTo(dayLayerGroup);

      // 20px transparent hit-line for effortless mobile route tapping
      const hitLine = L.polyline(coords, {
        color: '#000000',
        weight: 20,
        opacity: 0,
        interactive: true
      }).addTo(dayLayerGroup);

      hitLine.on('click', () => {
        markInteraction();
        selectLeg(leg.id, { fromMap: true, userPicked: true });
      });

      const startCoord = coords[0] || [leg.boarding.lat, leg.boarding.lng];
      const startMarker = L.marker(startCoord, {
        icon: makeStartIcon(leg.stepNum, color, false, Boolean(state.completed[leg.id])),
        zIndexOffset: 300
      }).addTo(dayLayerGroup);

      startMarker.on('click', () => {
        markInteraction();
        selectLeg(leg.id, { fromMap: true, userPicked: true });
      });

      // End marker: omit if within 60m of start OR within 60m of next leg's start
      const endCoord = coords[coords.length - 1];
      let endMarker = null;
      if (endCoord) {
        const distFromStart = haversineMeters(startCoord[0], startCoord[1], endCoord[0], endCoord[1]);
        const nextLeg = day.legs[idx + 1];
        let overlapsNextStart = false;
        if (nextLeg && nextLeg.routeCoords && nextLeg.routeCoords[0]) {
          const ns = nextLeg.routeCoords[0];
          overlapsNextStart = haversineMeters(endCoord[0], endCoord[1], ns[0], ns[1]) < 60;
        }
        if (distFromStart >= 60) {
          endMarker = L.marker(endCoord, {
            icon: makeEndIcon(color),
            zIndexOffset: 750,
            opacity: 0
          }).addTo(dayLayerGroup);
          endMarker.on('click', () => {
            markInteraction();
            selectLeg(leg.id, { fromMap: true, userPicked: true });
          });
        }
      }

      legLayers.set(leg.id, {
        leg,
        casing,
        line,
        hitLine,
        startMarker,
        endMarker,
        color,
        coords,
        startCoord,
        endCoord
      });
    });

    updateLegStyles(day, false);
  }

  function updateLegStyles(day, overviewMode = false) {
    state.overviewMode = overviewMode;
    const activeEntry = legLayers.get(state.activeLegId);

    day.legs.forEach((leg) => {
      const entry = legLayers.get(leg.id);
      if (!entry) return;
      const isActive = leg.id === state.activeLegId;
      const isDone = Boolean(state.completed[leg.id]);

      if (overviewMode) {
        entry.casing.setStyle({ weight: 7, opacity: 0.85 });
        entry.line.setStyle({ color: entry.color, weight: 4, opacity: 0.85 });
        entry.startMarker.setIcon(makeStartIcon(leg.stepNum, entry.color, isActive, isDone));
        entry.startMarker.setZIndexOffset(isActive ? 900 : 400);
        entry.startMarker.setOpacity(1);
        if (entry.endMarker) entry.endMarker.setOpacity(isActive ? 1 : 0);
        return;
      }

      if (isActive) {
        entry.casing.setStyle({ weight: 10, opacity: 0.95 });
        entry.line.setStyle({ color: entry.color, weight: 6, opacity: 1 });
        entry.startMarker.setIcon(makeStartIcon(leg.stepNum, entry.color, true, isDone));
        entry.startMarker.setZIndexOffset(900);
        entry.startMarker.setOpacity(1);
        if (entry.endMarker) {
          entry.endMarker.setOpacity(1);
          entry.endMarker.setZIndexOffset(850);
        }
      } else {
        entry.casing.setStyle({ opacity: 0 });
        entry.line.setStyle({
          color: '#8A9196',
          weight: 3,
          opacity: isDone ? 0.25 : 0.55
        });
        entry.startMarker.setIcon(makeStartIcon(leg.stepNum, entry.color, false, isDone));
        entry.startMarker.setZIndexOffset(isDone ? 180 : 300);

        // 60m overlap de-cluttering: hide inactive pin if right on top of active leg's start/end
        let hiddenByOverlap = false;
        if (activeEntry && entry.startCoord) {
          if (
            activeEntry.startCoord &&
            haversineMeters(
              entry.startCoord[0],
              entry.startCoord[1],
              activeEntry.startCoord[0],
              activeEntry.startCoord[1]
            ) < 60
          ) {
            hiddenByOverlap = true;
          } else if (
            activeEntry.endCoord &&
            haversineMeters(
              entry.startCoord[0],
              entry.startCoord[1],
              activeEntry.endCoord[0],
              activeEntry.endCoord[1]
            ) < 60
          ) {
            hiddenByOverlap = true;
          }
        }
        entry.startMarker.setOpacity(hiddenByOverlap ? 0 : isDone ? 0.45 : 1);
        if (entry.endMarker) entry.endMarker.setOpacity(0);
      }
    });

    if (activeEntry) {
      activeEntry.casing.bringToFront();
      activeEntry.line.bringToFront();
      activeEntry.hitLine.bringToFront();
    }
  }

  function fitDayOnMap(day) {
    const allCoords = [];
    day.legs.forEach((leg) => {
      (leg.routeCoords || []).forEach((c) => allCoords.push(c));
    });
    if (allCoords.length > 0) {
      flyToBoundsSafe(L.latLngBounds(allCoords), 14);
    }
  }

  function focusLegOnMap(legId) {
    const entry = legLayers.get(legId);
    if (!entry || !entry.coords || entry.coords.length === 0) return;

    // Wave 2 4.1.6: When mobile sheet is expanded, defer fly until lowered back to half
    if (isMobileViewport() && state.sheetState === 'expanded') {
      pendingFlyLegId = legId;
      return;
    }
    pendingFlyLegId = null;

    if (entry.coords.length === 1) {
      flyToSafe(entry.coords[0], 15);
    } else {
      const bounds = L.latLngBounds(entry.coords);
      if (bounds.getNorthEast().equals(bounds.getSouthWest())) {
        flyToSafe(entry.coords[0], 15);
      } else {
        flyToBoundsSafe(bounds, 15);
      }
    }
  }

  /* ========================================================================
     UI Rendering
     ======================================================================== */

  function renderDayTabs() {
    const todayIso = getTodayIso();
    const html = DATA.days
      .map((d) => {
        const isActive = d.id === state.activeDayId;
        const isToday = d.date === todayIso;
        const dayNumText = d.date ? d.date.slice(8) : String(d.dayNum);
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive ? 'true' : 'false'}"
            class="day-tab ${isActive ? 'active' : ''} ${isToday ? 'is-today' : ''}"
            data-day-id="${escapeHtml(d.id)}"
          >
            <span class="day-tab-day">${escapeHtml(dayNumText)}</span>
            <span class="day-tab-wk">${escapeHtml(d.weekday)}</span>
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
      badge.textContent = `全程 ${done}/${total}`;
    }
  }

  function renderMobileBars(day) {
    const w = day.weather;
    const progress = getDayProgress(day);
    const nowInfo = pickNow(day);

    const dayline = document.getElementById('sheet-dayline');
    if (dayline) {
      // P0 #3: Show "回到下一程" whenever active leg != nowInfo.legId
      const showBackBtn = state.activeLegId !== nowInfo.legId;
      const rightHtml = showBackBtn
        ? '<button type="button" class="dayline-jump" data-jump-now="true">回到下一程</button>'
        : `<span class="dayline-right">${progress.done} / ${progress.total}</span>`;
      // P1 #4: Temp shrinks/ellipsizes first, sunset ALWAYS fully visible
      const plan = getDayPlan(day.id);
      const isAlt = plan && plan !== DAY_PLANS[day.id].options[0];
      const delayBtn = plan
        ? `<button type="button" class="delay-pill ${isAlt ? 'is-shifted' : ''}" data-open-plan="${escapeHtml(day.id)}" title="按真实关键班次切换当天方案">${escapeHtml(plan.short)} ▾</button>`
        : '';
      dayline.innerHTML = `
        <span class="dayline-main">
          <b>${escapeHtml(day.weekday)}</b>
          <span class="dayline-temp">${escapeHtml(w.temp)}</span>
          <span class="dayline-sunset">日落 ${escapeHtml(w.sunset)}</span>
        </span>
        <span class="dayline-actions">${delayBtn}${rightHtml}</span>
      `;
    }

    const peek = document.getElementById('sheet-peek');
    if (peek) {
      const activeLeg = day.legs.find((l) => l.id === state.activeLegId) || day.legs[0];
      const pt = effTime(day, activeLeg);
      const plate = effPlate(day, activeLeg);
      const isTextPlate = !/\d/.test(plate);
      const color = getModeColor(activeLeg.mode);
      const endZh = dedupe(activeLeg.alighting.zhName, activeLeg.alighting.koName);
      // P1 #3: Show destination only so it's never truncated out of sight
      peek.innerHTML = `
        <span class="plate is-compact ${isTextPlate ? 'is-text' : ''}" style="--mode:${escapeHtml(color)}">${escapeHtml(plate)}</span>
        <span class="sheet-peek-text">${escapeHtml(pt.s)} → ${escapeHtml(endZh)}</span>
      `;
    }
  }

  function renderDayOverview(day) {
    const w = day.weather;
    const hotel = DATA.hotels[day.baseHotelId];
    const progress = getDayProgress(day);
    const nowInfo = pickNow(day);
    const showBackBtn = state.activeLegId !== nowInfo.legId;
    const container = document.getElementById('day-header-card');
    if (!container) return;

    container.innerHTML = `
      <div class="day-overview-top">
        <h2 class="day-overview-title">${escapeHtml(day.shortDate)} ${escapeHtml(day.weekday)} · ${escapeHtml(day.title)}</h2>
        ${hotel ? `<span class="day-base-tag">住 ${escapeHtml(hotel.shortName)}</span>` : ''}
      </div>
      <div class="day-weather-line">${escapeHtml(w.condition)}　${escapeHtml(w.temp)}　降雨 ${escapeHtml(w.rain)}　风力 ${escapeHtml(w.wind)}　日落 ${escapeHtml(w.sunset)}</div>
      <div class="day-progress-row">
        <span class="progress-text">今日进度 ${progress.done} / ${progress.total}</span>
        ${showBackBtn ? '<button type="button" class="btn-next-step" data-jump-now="true">回到下一程</button>' : ''}
      </div>
    `;
  }

  function renderDayAlerts(day) {
    const box = document.getElementById('day-alerts-box');
    if (!box) return;
    if (!day.dayAlerts || day.dayAlerts.length === 0) {
      box.innerHTML = '';
      return;
    }

    const isOpen = Boolean(state.alertsOpenByDay[day.id]);
    const primaryAlert = day.dayAlerts.find((a) => a.level === 'critical') || day.dayAlerts[0];
    const isCritical = primaryAlert.level === 'critical';
    // P1 #10: When expanded, replace summary text with "今日提醒" to avoid duplicating first alert
    const summaryText = isOpen ? '今日提醒' : primaryAlert.text;

    const listHtml = isOpen
      ? `<div class="notice-list">
          ${day.dayAlerts
            .map(
              (a) =>
                `<div class="notice-item level-${escapeHtml(a.level)}">${linkifyPhones(a.text)}</div>`
            )
            .join('')}
        </div>`
      : '';

    box.innerHTML = `
      <button
        type="button"
        class="notice-toggle ${isCritical ? '' : 'is-calm'}"
        data-toggle-alerts="${escapeHtml(day.id)}"
        aria-expanded="${isOpen ? 'true' : 'false'}"
      >
        ${SVG_ALERT}
        <span class="notice-summary">${escapeHtml(summaryText)}</span>
        <span class="notice-count">${day.dayAlerts.length} 条 ${SVG_NOTICE_CHEVRON}</span>
      </button>
      ${listHtml}
    `;
  }

  function renderActionButtons(leg, isDone) {
    const isTaxi = leg.mode === 'taxi';
    const isWalk = leg.mode === 'walk';
    const naverQuery = isTaxi || isWalk ? leg.alighting.koName : leg.boarding.koName;
    const naverUrl = buildNaverMapUrl(naverQuery);
    const naverLabel = isTaxi || isWalk ? 'Naver 查终点' : 'Naver 查站';

    const taxiBtnPrimary = `<button type="button" class="act-btn is-primary" data-open-taxi="${escapeHtml(leg.id)}">给司机看</button>`;
    const taxiBtnSecondary = `<button type="button" class="act-btn" data-open-taxi="${escapeHtml(leg.id)}">给司机看</button>`;
    const naverBtnPrimary = `<a class="act-btn is-primary" href="${escapeHtml(naverUrl)}" target="_blank" rel="noopener noreferrer">${naverLabel}</a>`;
    const naverBtnSecondary = `<a class="act-btn" href="${escapeHtml(naverUrl)}" target="_blank" rel="noopener noreferrer">${naverLabel}</a>`;

    const doneBtn = `
      <button
        type="button"
        class="act-btn act-done ${isDone ? 'is-done' : ''}"
        data-toggle-done="${escapeHtml(leg.id)}"
        aria-label="${isDone ? '取消已完成' : '标记此段已完成'}"
        aria-pressed="${isDone ? 'true' : 'false'}"
      >${SVG_CHECK}</button>
    `;

    if (isTaxi) {
      return `${taxiBtnPrimary}${naverBtnSecondary}${doneBtn}`;
    }
    return `${naverBtnPrimary}${taxiBtnSecondary}${doneBtn}`;
  }

  const KO_TO_EN = {
    '제주국제공항': 'Jeju Intl Airport (CJU)',
    '엘린호텔': 'Hotel Elin',
    '웨이브리스': 'Waveless Cafe',
    '이호테우해수욕장': 'Iho Tewoo Beach',
    '도두해수파크': 'Dodu Haesupark',
    '누웨마루거리': 'Nuwemaru St (Baojian Rd)',
    '담김밥': 'Dam Kimbap',
    '제주버스터미널': 'Jeju Bus Terminal',
    '성산항': 'Seongsan Port',
    '성산항 여객터미널': 'Seongsan Ferry Terminal',
    '우도 천진항': 'Udo Cheonjin Port',
    '성산일출봉': 'Seongsan Ilchulbong',
    '성산일출봉입구[동]': 'Seongsan Ilchulbong Entrance [East]',
    '영락마을회관국수 연동본점': 'Yeongnak Village Noodles',
    '무정해장국': 'Mujeong Haejangguk',
    '제주민속오일장': 'Jeju Folk 5-Day Market',
    '제주민속오일장[북]': 'Jeju Folk 5-Day Market [North]',
    '한담동': 'Handam-dong (Aewol)',
    '한담해안산책로': 'Handam Coastal Walk',
    '곽지해수욕장': 'Gwakji Beach',
    '협재해수욕장': 'Hyeopjae Beach',
    '협재해수욕장[동]': 'Hyeopjae Beach [East]',
    '제주 썬호텔[북]': 'Jeju Sun Hotel [North]',
    '샛기정공원': 'Saetgijeong Park',
    '호텔연': 'Hotel Yeon',
    '제주산방산탄산온천': 'Sanbangsan Carbonate Hot Springs',
    '이중섭거주지': 'Lee Jung-seop Residence',
    '서귀포매일올레시장': 'Seogwipo Maeil Olle Market',
    '솔동산고기국수': 'Soldongsan Pork Noodles',
    '1100고지휴게소': '1100 Highland Rest Area',
    '1100도로입구': '1100 Road Entrance (Jungmun)',
    '중문환승정류장(중문우체국)': 'Jungmun Transfer Stop (Post Office)',
    '서귀포등기소': 'Seogwipo Registry Office',
    '정방폭포': 'Jeongbang Waterfall',
    '외돌개': 'Oedolgae Rock',
    '샛기정공원[북]': 'Saetgijeong Park [North]',
    '제주시 연동 방면': 'To Yeon-dong (Jeju City)',
    '도두·이호 해안도로 방면': 'To Dodu / Iho Coast',
    '도두해수파크 방면': 'To Dodu Haesupark',
    '누웨마루거리 (바오젠거리)': 'Nuwemaru St (Baojian Rd)',
    '제주버스터미널 방면': 'To Jeju Bus Terminal',
    '성산항 방면': 'To Seongsan Port',
    '검멀레(黑沙滩) → 하고수동(午餐) → 서빈백사(白沙滩)': 'Geommeolle → Hagosudong → Seobin Baeksa',
    '성산일출봉 방면': 'To Seongsan Ilchulbong',
    '제주민속오일장 정류장 (한림 방면)': 'Jeju 5-Day Market Stop (To Hallim)',
    '한림 / 고산 방면': 'To Hallim / Gosan (West)',
    '한담동 → 곽지해수욕장': 'Handam-dong → Gwakji Beach',
    '협재·고산 방면': 'To Hyeopjae / Gosan',
    '제주시 / 오일시장 방면': 'To Jeju City / 5-Day Market',
    '서귀포칼호텔 방면': 'To Seogwipo KAL Hotel (South)',
    '온라인 면세점 주문': 'Online Duty-Free Checkout',
    '제주산방산탄산온천 방면': 'To Sanbangsan Hot Springs',
    '서귀포 호텔연 방면': 'To Hotel Yeon (Seogwipo)',
    '이중섭거주지 → 안거리밖거리 → 서귀포매일올레시장': 'Lee Jung-seop → Dinner → Olle Market',
    '1100도로 CCTV / 통제 확인': 'Check 1100 Road CCTV & Snow Control',
    '1100도로 → 1100고지 휴게소': 'Via 1100 Rd → 1100 Highland',
    '중문 / 1100도로입구 방면': 'To Jungmun / 1100 Rd Entrance',
    '서귀포등기소 방면': 'To Seogwipo Registry Office',
    '정방폭포 → 외돌개 (올레 7코스)': 'Jeongbang → Oedolgae (Olle 7)',
    '샛기정공원 북측 정류장 (공항 방면)': 'Saetgijeong Park North Stop (To Airport)',
    '제주국제공항 방면': 'To Jeju Intl Airport (CJU)'
  };

  function formatKoWithEn(ko) {
    if (!ko) return '';
    const en = KO_TO_EN[ko];
    if (!en || state.hideEn) return escapeHtml(ko);
    return `${escapeHtml(ko)} <span class="en-sub">· ${escapeHtml(en)}</span>`;
  }

  /* ========================================================================
     Discrete timetable scenarios (ui9)
     Only real, verified departures (bus.jeju.go.kr / ferry schedule / data.js).
     t = 真实时刻表班次, e = 估算 (activity / ride-length estimate).
     No minute-level shifting: each option snaps every downstream leg to a
     real departure, and checkpoints warn when the chosen one has passed.
     ======================================================================== */
  const DAY_PLANS = {
    day2: {
      title: 'Day 2 · 按真实船班切换',
      options: [
        {
          id: 'a',
          short: '11:00船',
          label: '11:00 船（原计划）',
          sub: '09:10 111 → 10:26 到港 · 回程 14:30 船 · 16:33 101 → 17:59',
          legs: {},
          checks: [
            { after: 'd2-leg1', t: '09:10', msg: '09:10 的 111 路已过（总站段未打勾）', fb: 'b' },
            { after: 'd2-leg2', t: '11:00', msg: '11:00 船已过（到港段未打勾）', fb: 'b' },
            { after: 'd2-leg4', t: '16:33', msg: '16:33 的 101 路已过', tip: '接着坐 16:40 的 211 路（→17:50）或 16:55 的 111 路（→18:06）' }
          ]
        },
        {
          id: 'b',
          short: '11:30船',
          label: '11:30 船（坐 09:30 211 / 09:19 101）',
          sub: '09:30 211 → 10:43 到港 · 回程 15:00 船 · 16:55 111 → 18:06',
          legs: {
            'd2-leg2': { gate: '到港后：去程、回程各填 1 份乘船申报单（共 2 份），出示护照原件买往返船票（约 ₩11,000/人）！', dur: '约 73 分钟（10:43 抵达）', s: '09:30', e: '10:43', st: 't', et: 't', plate: '211', note: '09:30 坐 211 路 → 10:43 到城山港（09:19 的 101 路同样 10:43 到）' },
            'd2-leg3': { gate: '离岛硬闸门：赶 15:00 船在 하고수동 首推 13:53 上车，最晚必须坐 14:13 班次直接回港！冬季末班船按 17:00 算，切勿碰末班。', s: '11:30', e: '15:00', st: 't', et: 't', note: '11:30 船 → 下古水洞环岛车首推 13:53、最晚 14:13 上车 → 15:00 船离岛（两港轮流，不在你的港就等 15:30，切勿跨港追船）' },
            'd2-leg4': { dur: '车程 5 分钟 · 游览至 16:45（估）', gate: '硬闸门：16:45 前出园，走到 성산일출봉입구[동] 站等 16:55 的 111 路！', s: '15:25', e: '16:45', st: 'e', et: 'e', note: '15:00 船约 15:15 靠岸 + 打车 5 分（估）；16:45 必须出园走到站台' },
            'd2-leg5': { dur: '111 路约 71 分钟（18:06 到）+ 打车回莲洞约 15 分钟（估）', s: '16:55', e: '18:06', st: 't', et: 't', plate: '111', note: '16:55 坐 111 路 → 18:06 到济州市；若 16:30 前已出园，可提早坐 16:40 的 211 路（→17:50）' }
          },
          checks: [
            { after: 'd2-leg1', t: '09:30', msg: '09:30 的 211 路已过（总站段未打勾）', fb: 'c' },
            { after: 'd2-leg2', t: '11:30', msg: '11:30 船已过（到港段未打勾）', fb: 'c' },
            { after: 'd2-leg4', t: '16:55', msg: '16:55 的 111 路已过', tip: '后续班次未核实：以站牌 / 카카오맵为准，或直接打车回莲洞（约 55 分钟）' }
          ]
        },
        {
          id: 'c',
          short: '12:00船',
          label: '12:00 船（坐 09:50 111）',
          sub: '09:50 111 → 11:06 到港 · 回程 15:30 船 · 16:55 111 → 18:06',
          legs: {
            'd2-leg2': { gate: '到港后：去程、回程各填 1 份乘船申报单（共 2 份），出示护照原件买往返船票（约 ₩11,000/人）！', dur: '约 76 分钟（11:06 抵达）', s: '09:50', e: '11:06', st: 't', et: 't', plate: '111', note: '09:50 坐 111 路 → 11:06 到城山港（已在 211 / 101 上、只是想放慢也可选本方案）' },
            'd2-leg3': { gate: '离岛硬闸门：赶 15:30 船在 하고수동 首推 14:33 上车，最晚必须坐 14:53 班次直接回港！冬季末班船按 17:00 算，切勿碰末班。', s: '12:00', e: '15:30', st: 't', et: 't', note: '12:00 船 → 下古水洞环岛车首推 14:33、最晚 14:53 上车 → 15:30 船离岛（末班 17:00 是红线，切勿碰）' },
            'd2-leg4': { dur: '车程 5 分钟 · 游览约 50 分钟至 16:45（估）', gate: '', s: '15:55', e: '16:45', st: 'e', et: 'e', note: '15:30 船约 15:45 靠岸 + 打车 5 分（估）', warn: '城山日出峰只剩约 50 分钟：建议只登到半山观景点，16:45 必须出园赶 16:55 的 111 路' },
            'd2-leg5': { dur: '111 路约 71 分钟（18:06 到）+ 打车回莲洞约 15 分钟（估）', s: '16:55', e: '18:06', st: 't', et: 't', plate: '111', note: '16:55 坐 111 路 → 18:06 到济州市' }
          },
          checks: [
            { after: 'd2-leg1', t: '09:50', msg: '09:50 的 111 路已过', tip: '12:00 船已赶不上：后续班次未核实，到港后以售票处为准；离岛船仍以 17:00 末班为红线' },
            { after: 'd2-leg2', t: '12:00', msg: '12:00 船已过', tip: '后续船班未核实，以售票处为准；离岛船以 17:00 末班为红线，考虑放弃牛岛直接登城山日出峰' },
            { after: 'd2-leg4', t: '16:55', msg: '16:55 的 111 路已过', tip: '后续班次未核实：以站牌 / 카카오맵为准，或直接打车回莲洞（约 55 分钟）' }
          ]
        }
      ]
    },
    day3: {
      title: 'Day 3 · 按 600 路真实班次切换',
      options: [
        {
          id: 'a',
          short: '600·16:37',
          label: '16:37 600 路（原计划）',
          sub: '14:24 202 回程 · 16:37 600 → 18:06 샛기정공원',
          legs: {},
          checks: [
            { after: 'd3-leg4', t: '15:00', msg: '15:00 离开挟才的闸门已过', fb: 'b' },
            { after: 'd3-leg5', t: '16:37', msg: '16:37 的 600 路已过', fb: 'b' }
          ]
        },
        {
          id: 'b',
          short: '600·17:27',
          label: '17:27 600 路（机场 17:20 发）',
          sub: '回程 202 可放宽 · 17:27 600 → 18:56 샛기정공원',
          legs: {
            'd3-leg5': { gate: '17:15 前推行李到 제주 썬호텔 北侧站台，准备坐约 17:27 的 600 路（机场 17:20 发车）！', note: '不用赶 16:37：回程 202 可坐 14:54 或之后的班次（之后的班次以站牌为准），17:15 前推行李到 제주 썬호텔 北侧站台（估）' },
            'd3-leg6': { dur: '约 89 分钟（18:56 抵达）', s: '17:27', e: '18:56', st: 't', et: 't', plate: '600', note: '机场 17:20 发车，约 17:27 经过 제주 썬호텔 → 18:56 到 샛기정공원；步行 8–10 分到酒店，뽈살집 晚餐顺延到约 19:15（估，营业至 24:00）' }
          },
          checks: [
            { after: 'd3-leg5', t: '17:27', msg: '17:27 的 600 路也已过', tip: '下一班 600 未核实：直接叫车（Kakao T）去 Hotel Yeon' }
          ]
        }
      ]
    },
    day5: {
      title: 'Day 5 · 上山 / 封路二选一（末班 240 不可顺延）',
      options: [
        {
          id: 'a',
          short: '上山',
          label: '14:05 打车上山 · 赶 16:08–16:11 南行末班 240',
          sub: '240 末班锁定 16:08–16:11 → 中文 17:09 202 → 17:36',
          legs: {},
          checks: [
            { after: 'd5-leg1', t: '14:15', msg: '14:15 还没坐上上山的出租车', fb: 'b' },
            { after: 'd5-leg2', t: '16:11', msg: '16:08–16:11 南行末班 240 已过（不可顺延！）', tip: '改坐约 17:35 北行末班 240 到济州市 신제주로터리，换 801（18:34 / 19:39）回西归浦；或直接叫车下山' },
            { after: 'd5-leg3', t: '17:09', msg: '17:09 的 202 路已过', tip: '改坐 17:32 的 202 路回西归浦' }
          ]
        },
        {
          id: 'b',
          short: '封路备选',
          label: '1100 路封路 → 正房瀑布 + 独立岩',
          sub: '14:05 打车 · 16:35 打车回酒店 · 18:00 송정식당',
          legs: {
            'd5-leg2': { skip: true },
            'd5-leg3': { skip: true },
            'd5-backup': { promote: true },
            'd5-leg4': { dur: '晚餐（封路备选无需坐 202）', fare: '无需公交', s: '18:00', e: '20:00', st: 'e', et: 'e', plate: '晚餐', note: '封路备选不用坐 202：16:35 打车回酒店休整，18:00 照常去 송정식당' }
          },
          checks: []
        }
      ]
    },
    day6: {
      title: 'Day 6 · 按 600 路真实班次切换',
      options: [
        {
          id: 'a',
          short: '600·07:25',
          label: '07:25 600 路（原计划）',
          sub: '07:25 600 → 09:07 到机场',
          legs: {},
          checks: [
            { after: 'd6-leg1', t: '07:38', msg: '07:38 仍未坐上 600 路', fb: 'c' }
          ]
        },
        {
          id: 'b',
          short: '600·08:15',
          label: '08:15 600 路（危险）',
          sub: '08:15 600 → 09:57 到机场 · 12:00 起飞',
          legs: {
            'd6-leg1': { e: '08:05', et: 'e', note: '08:05 前到 샛기정공원 北侧站台（估）' },
            'd6-leg2': { dur: '约 102 分钟（09:57 抵达）', s: '08:15', e: '09:57', st: 't', et: 't', plate: '600', warn: '危险：09:57 才到机场，离 12:00 起飞约 2 小时，值机 + 安检 + 인도장 取货排队可能来不及，能打车就打车！' }
          },
          checks: [
            { after: 'd6-leg1', t: '08:15', msg: '08:15 的 600 路已过', fb: 'c' }
          ]
        },
        {
          id: 'c',
          short: '打车',
          label: '打车兜底（07:38 未见 600 路）',
          sub: 'Kakao T 直奔济州机场 · 车程约 1 小时（估）',
          legs: {
            'd6-leg2': { dur: '打车约 1 小时（估）', fare: '打车费以计价器为准', s: '07:38', e: '', st: 'e', plate: '打车', note: '07:38 仍未见 600 路就立即叫车（Kakao T）直奔济州机场；车程约 1 小时（估，以导航为准）' }
          },
          checks: []
        }
      ]
    }
  };

  const PLAN_STORAGE_KEY = 'jeju_day_plan_v1';

  function loadPlanMap() {
    try {
      const raw = localStorage.getItem(PLAN_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function savePlanMap(mapObj) {
    try {
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(mapObj));
    } catch (e) {}
  }

  const dayPlanMap = loadPlanMap();

  function getDayPlan(dayId) {
    const cfg = DAY_PLANS[dayId];
    if (!cfg) return null;
    return cfg.options.find((o) => o.id === dayPlanMap[dayId]) || cfg.options[0];
  }

  function getLegOverride(dayId, legId) {
    const plan = getDayPlan(dayId);
    return plan && plan.legs[legId] ? plan.legs[legId] : null;
  }

  function isLegSkipped(dayId, legId) {
    const ov = getLegOverride(dayId, legId);
    return Boolean(ov && ov.skip);
  }

  // Effective {s,e,x} for a leg under the chosen scenario
  function effTime(day, leg) {
    const pt = parseTime(leg.time);
    const ov = getLegOverride(day.id, leg.id);
    if (!ov) return pt;
    return {
      s: ov.s != null ? ov.s : pt.s,
      e: ov.e != null ? ov.e : pt.e,
      x: ov.s != null || ov.e != null ? '' : pt.x
    };
  }

  function effPlate(day, leg) {
    const ov = getLegOverride(day.id, leg.id);
    return ov && ov.plate ? ov.plate : plateOf(leg);
  }

  function hhmmToMin(hhmm) {
    const m = String(hhmm || '').match(/^(\d{1,2}):(\d{2})$/);
    return m ? Number(m[1]) * 60 + Number(m[2]) : null;
  }

  // A checkpoint is "passed" when today is that day, its departure time is
  // behind us, and the leg that should get us there is not yet ticked.
  function getPassedChecks(day, plan) {
    if (!plan || !plan.checks || !plan.checks.length) return [];
    const seoul = getSeoulNow();
    if (seoul.date !== day.date) return [];
    return plan.checks.filter((c) => {
      const t = hhmmToMin(c.t);
      return t != null && seoul.minutes > t && !state.completed[c.after];
    });
  }

  function renderPlanBannerHtml(day) {
    const cfg = DAY_PLANS[day.id];
    if (!cfg) return '';
    const plan = getDayPlan(day.id);
    const passed = getPassedChecks(day, plan);
    if (!passed.length) return '';
    const c = passed[passed.length - 1];
    const fbOpt = c.fb ? cfg.options.find((o) => o.id === c.fb) : null;
    const action = fbOpt
      ? `<button type="button" class="plan-banner-btn" data-pick-plan="${escapeHtml(day.id)}:${escapeHtml(fbOpt.id)}">切到「${escapeHtml(fbOpt.label)}」</button>`
      : '';
    return `<div class="plan-banner gate level-critical" data-stop-prop="true">⏱ ${escapeHtml(c.msg)}${c.tip ? `：${escapeHtml(c.tip)}` : '，若还没上车：'}${action}</div>`;
  }

  function updatePlanBanner(day) {
    const box = document.getElementById('plan-banner-slot');
    if (box) box.innerHTML = renderPlanBannerHtml(day);
  }

  function closePlanPicker() {
    const el = document.getElementById('plan-picker');
    if (el) el.remove();
  }

  function openPlanPicker(dayId) {
    const cfg = DAY_PLANS[dayId];
    const day = DATA.days.find((d) => d.id === dayId);
    if (!cfg || !day) return;
    closePlanPicker();
    const cur = getDayPlan(dayId);
    const seoul = getSeoulNow();
    const optsHtml = cfg.options
      .map((o) => {
        const passed = seoul.date === day.date ? getPassedChecks(day, o).filter((c) => c.fb) : [];
        return `
          <button type="button" class="plan-opt ${o.id === cur.id ? 'is-current' : ''} ${passed.length ? 'is-passed' : ''}" data-pick-plan="${escapeHtml(dayId)}:${escapeHtml(o.id)}">
            <span class="plan-opt-label">${o.id === cur.id ? '● ' : ''}${escapeHtml(o.label)}</span>
            <span class="plan-opt-sub">${escapeHtml(o.sub)}</span>
            ${passed.length ? `<span class="plan-opt-warn">⏱ ${escapeHtml(passed[0].msg)}</span>` : ''}
          </button>`;
      })
      .join('');
    const el = document.createElement('div');
    el.id = 'plan-picker';
    el.className = 'plan-picker';
    el.innerHTML = `
      <div class="plan-picker-card" role="dialog" aria-label="${escapeHtml(cfg.title)}">
        <div class="plan-picker-head">
          <b>${escapeHtml(cfg.title)}</b>
          <button type="button" class="plan-picker-close" data-close-plan="true" aria-label="关闭">×</button>
        </div>
        <div class="plan-picker-list">${optsHtml}</div>
        <div class="plan-picker-foot"><span class="tt-tag is-t">班次</span> 真实时刻表 · <span class="tt-tag is-e">估</span> 估算（游玩 / 车程）</div>
      </div>`;
    document.body.appendChild(el);
  }

  function pickDayPlan(dayId, optId) {
    const cfg = DAY_PLANS[dayId];
    if (!cfg) return;
    const opt = cfg.options.find((o) => o.id === optId);
    if (!opt) return;
    dayPlanMap[dayId] = optId;
    savePlanMap(dayPlanMap);
    closePlanPicker();
    const day = getActiveDay();
    if (day && day.id === dayId) {
      renderMobileBars(day);
      renderDayOverview(day);
      renderLegs(day);
    }
    showToast(`已切换：${opt.label}`);
  }

  function formatLegFare(leg) {
    const raw = (leg && leg.alighting && leg.alighting.fare) ? String(leg.alighting.fare).trim() : '';
    if (!raw) return '';
    if (/免费|(^|[^\d,])0 KRW/.test(raw)) return '免费';
    if (raw.includes('¥')) return raw;
    // Append quick RMB approx (~1 CNY = 200 KRW) for pure KRW fares
    const nums = [...raw.matchAll(/(\d[\d,]*)\s*(?:KRW)?/g)].map((m) => Number(m[1].replace(/,/g, ''))).filter((n) => n >= 500);
    if (nums.length === 1) {
      return `${raw} (≈¥${Math.round(nums[0] / 200)})`;
    }
    if (nums.length === 2 && raw.includes('+')) {
      const sum = nums[0] + nums[1];
      return `${raw} (合≈¥${Math.round(sum / 200)})`;
    }
    return raw;
  }

  function renderLegSubtabs(leg) {
    const openTab = state.openSubtabByLeg[leg.id] || null;
    const hasDining = Array.isArray(leg.dining) && leg.dining.length > 0;
    const hasGuide = Boolean(leg.guide);

    const tabs = [{ key: 'details', label: '细节' }];
    if (hasDining) tabs.push({ key: 'dining', label: `点菜 ${leg.dining.length}` });
    if (hasGuide) tabs.push({ key: 'guide', label: '讲解' });

    const tabButtonsHtml = tabs
      .map(
        (t) => `
        <button
          type="button"
          role="tab"
          class="subtab-btn"
          id="tab-${escapeHtml(leg.id)}-${t.key}"
          aria-selected="${openTab === t.key ? 'true' : 'false'}"
          aria-controls="panel-${escapeHtml(leg.id)}-${t.key}"
          data-subtab-leg="${escapeHtml(leg.id)}"
          data-subtab-key="${t.key}"
        >${escapeHtml(t.label)}</button>
      `
      )
      .join('');

    // Details panel
    const googleUrl = buildGoogleMapsDirUrl(leg);
    const detailItems = [
      { label: '完整行程', val: leg.title },
      { label: '路线与班次', val: leg.transit.lineBadge },
      { label: '上车提示', val: leg.boarding.walkHint },
      { label: '方向说明', val: leg.transit.directionZh },
      { label: '班次间隔', val: leg.transit.interval },
      { label: '票价', val: leg.alighting.fare },
      { label: '刷卡提示', val: leg.alighting.tmoneyHint },
      {
        label: 'Plan B 打车',
        val: `${leg.taxiPlanB.duration} · ${leg.taxiPlanB.costKrw}（${leg.taxiPlanB.costCny}）— ${leg.taxiPlanB.note}`
      }
    ];
    if (leg.notes) detailItems.push({ label: '备注', val: leg.notes });

    const detailsPanelHtml = `
      <div
        role="tabpanel"
        class="subtab-panel"
        id="panel-${escapeHtml(leg.id)}-details"
        aria-labelledby="tab-${escapeHtml(leg.id)}-details"
        ${openTab === 'details' ? '' : 'hidden'}
      >
        <div class="leg-more-body">
          ${detailItems
            .filter((it) => it.val)
            .map(
              (it) => `
              <div class="detail-item">
                <div class="detail-label">${escapeHtml(it.label)}</div>
                <div class="detail-val">${escapeHtml(it.val)}</div>
              </div>
            `
            )
            .join('')}
          <a class="detail-link" href="${escapeHtml(googleUrl)}" target="_blank" rel="noopener noreferrer">在 Google Maps 查看路线</a>
        </div>
      </div>
    `;

    // Dining panel (compact rows + 2 taps to big-text order card)
    let diningPanelHtml = '';
    if (hasDining) {
      const entriesHtml = leg.dining
        .map(
          (d, idx) => `
          <div class="dining-entry">
            <div class="dining-row">
              <button
                type="button"
                class="dining-row-btn"
                aria-expanded="false"
                data-toggle-dining-detail="${escapeHtml(leg.id)}-${idx}"
              >
                <span class="dining-name">${escapeHtml(d.nameZh)}</span>
                <span class="dining-name-ko" lang="ko">${escapeHtml(d.nameKo)}</span>
                <span class="dining-meta">${escapeHtml(d.mealTag)} · ${escapeHtml(d.hours)}</span>
              </button>
              <button
                type="button"
                class="btn-order-card"
                data-open-order="${escapeHtml(leg.id)}"
                data-dining-idx="${idx}"
              >给店员看</button>
            </div>
            <div class="dining-expand" id="dining-exp-${escapeHtml(leg.id)}-${idx}" hidden>
              <div class="dining-addr" lang="ko">${escapeHtml(d.addressKo)}</div>
              <div class="dining-order-ko" lang="ko">${escapeHtml(d.orderKo)}</div>
              <div class="dining-order-zh">${escapeHtml(d.orderZh)}</div>
              <div class="dining-how">吃法：${escapeHtml(d.howToEat)}</div>
              <button type="button" class="btn-copy-order" data-copy-ko="${escapeHtml(d.orderKo)}">复制点菜韩文</button>
            </div>
          </div>
        `
        )
        .join('');

      diningPanelHtml = `
        <div
          role="tabpanel"
          class="subtab-panel"
          id="panel-${escapeHtml(leg.id)}-dining"
          aria-labelledby="tab-${escapeHtml(leg.id)}-dining"
          ${openTab === 'dining' ? '' : 'hidden'}
        >
          <div class="dining-list">${entriesHtml}</div>
        </div>
      `;
    }

    // Guide panel (16/26 booklet reading)
    let guidePanelHtml = '';
    if (hasGuide) {
      guidePanelHtml = `
        <div
          role="tabpanel"
          class="subtab-panel"
          id="panel-${escapeHtml(leg.id)}-guide"
          aria-labelledby="tab-${escapeHtml(leg.id)}-guide"
          ${openTab === 'guide' ? '' : 'hidden'}
        >
          <div class="guide-booklet">
            <h4 class="guide-place-title">${escapeHtml(leg.guide.placeTitle)}</h4>
            <div class="guide-row">
              <div class="guide-tag">看什么</div>
              <div class="guide-text">${escapeHtml(leg.guide.whatToSee)}</div>
            </div>
            <div class="guide-row">
              <div class="guide-tag">怎么看</div>
              <div class="guide-text">${escapeHtml(leg.guide.howToSee)}</div>
            </div>
            <div class="guide-row">
              <div class="guide-tag">背后历史</div>
              <div class="guide-text">${escapeHtml(leg.guide.history)}</div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="leg-subtabs-wrap" data-stop-prop="true">
        <div class="leg-subtabs" role="tablist" aria-label="行程详情页签">${tabButtonsHtml}</div>
        ${detailsPanelHtml}
        ${diningPanelHtml}
        ${guidePanelHtml}
      </div>
    `;
  }

  function renderLegs(day) {
    const container = document.getElementById('legs-container');
    if (!container) return;

    container.innerHTML = `<div id="plan-banner-slot">${renderPlanBannerHtml(day)}</div>` + day.legs
      .map((leg) => {
        const color = getModeColor(leg.mode);
        const isActive = leg.id === state.activeLegId;
        const isDone = Boolean(state.completed[leg.id]);
        const pt = parseTime(leg.time);
        const ov = getLegOverride(day.id, leg.id);
        const eff = effTime(day, leg);
        const isSkipped = Boolean(ov && ov.skip);
        const sChanged = Boolean(ov && ov.s != null && ov.s !== pt.s);
        const dispS = eff.s;
        const dispE = eff.e;
        const ttTag = (kind) => (kind ? `<span class="tt-tag is-${kind}">${kind === 't' ? '班次' : '估'}</span>` : '');
        const planNoteHtml = ov && (ov.note || ov.skip)
          ? `<div class="plan-note">${ov.skip ? '本方案不走这一段（已切换备选）' : `方案：${escapeHtml(ov.note)}`}</div>`
          : '';
        const plate = effPlate(day, leg);
        const isTextPlate = !/\d/.test(plate);
        const startZh = dedupe(leg.boarding.zhName, leg.boarding.koName);
        const endZh = dedupe(leg.alighting.zhName, leg.alighting.koName);
        const statusInfo = getLegStatus(day, leg);

        // Scenario may replace the leg's gate text (string) or hide it ('')
        const gateText = ov && ov.gate != null ? ov.gate : leg.gateAlert ? leg.gateAlert.text : '';
        const gateLevel = ov && ov.gate != null ? 'critical' : leg.gateAlert ? leg.gateAlert.level : 'info';
        const gateHtml = gateText
          ? `<div class="gate level-${escapeHtml(gateLevel)}">${linkifyPhones(gateText)}</div>`
          : '';

        const rowRightHtml =
          isSkipped
            ? '<span class="leg-row-right">跳过</span>'
            : leg.id === 'd5-backup' && !(ov && ov.promote)
            ? '<span class="leg-row-right">备选</span>'
            : isDone
            ? `<span class="leg-row-right">${SVG_CHECK_SM}</span>`
            : '<span class="leg-row-right"></span>';

        return `
          <article
            class="leg-card mode-${escapeHtml(leg.mode)} ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''} ${isSkipped ? 'is-skipped' : ''}"
            data-leg-id="${escapeHtml(leg.id)}"
            style="--mode: ${escapeHtml(color)}"
          >
            <button
              type="button"
              class="leg-row-btn"
              aria-expanded="${isActive ? 'true' : 'false'}"
              data-select-leg="${escapeHtml(leg.id)}"
            >
              <span class="leg-row-time ${sChanged ? 'is-shifted' : ''}">${escapeHtml(dispS)}</span>
              <span class="plate is-compact ${isTextPlate ? 'is-text' : ''}">${escapeHtml(plate)}</span>
              <span class="leg-row-title clamp2">${escapeHtml(endZh)}</span>
              ${rowRightHtml}
            </button>

            <div class="leg-full">
              <div class="lh">
                <time class="${sChanged ? 'is-shifted' : ''}">${escapeHtml(dispS)}</time>${ttTag(ov && ov.s != null ? ov.st : '')}
                <span class="lh-end">${dispE ? `– ${escapeHtml(dispE)}` : ''}${ov && ov.e ? ttTag(ov.et) : ''}${eff.x ? ` ${escapeHtml(eff.x)}` : ''}${sChanged ? ` <em class="lh-orig">原 ${escapeHtml(pt.s)}</em>` : ''}</span>
                <span class="lh-st ${statusInfo.cls}" data-leg-status="${escapeHtml(leg.id)}">${escapeHtml(statusInfo.text)}</span>
              </div>
              ${planNoteHtml}
              ${ov && ov.warn ? `<div class="gate level-critical">${escapeHtml(ov.warn)}</div>` : ''}
              ${leg.optionTag ? `<div class="lh-opt">${escapeHtml(leg.optionTag)}</div>` : ''}

              <div class="tl">
                <div class="tl-rail" aria-hidden="true"></div>
                <div class="tl-dot a" aria-hidden="true"></div>
                <div class="tl-stop is-start">
                  <div class="tl-stop-text">
                    <div class="zh clamp2">${escapeHtml(startZh)}</div>
                    <div class="ko" lang="ko">${formatKoWithEn(leg.boarding.koName)}</div>
                    <div class="gps-dist-hint" data-gps-dist="${escapeHtml(leg.id)}"></div>
                  </div>
                  <button
                    type="button"
                    class="ko-copy-icon-btn"
                    data-copy-ko="${escapeHtml(leg.boarding.koName)}"
                    aria-label="复制上车点韩文站名"
                  >${SVG_COPY}</button>
                </div>

                <div class="ride">
                  <span class="plate ${isTextPlate ? 'is-text' : ''}">${escapeHtml(plate)}</span>
                  <div class="rd">
                    <b class="rd-dir" lang="ko">${formatKoWithEn(leg.transit.directionKo)}</b>
                    <span class="rd-dur clamp1">${escapeHtml(ov && ov.dur ? ov.dur : leg.alighting.duration)}${(ov && ov.fare) || formatLegFare(leg) ? ` · <span class="rd-fare">${escapeHtml((ov && ov.fare) || formatLegFare(leg))}</span>` : ''}</span>
                  </div>
                </div>

                <div class="tl-dot z" aria-hidden="true"></div>
                <div class="tl-stop is-end">
                  <div class="tl-stop-text">
                    <div class="zh clamp2">${escapeHtml(endZh)}</div>
                    <div class="ko" lang="ko">${formatKoWithEn(leg.alighting.koName)}</div>
                  </div>
                  <button
                    type="button"
                    class="ko-copy-icon-btn"
                    data-copy-ko="${escapeHtml(leg.alighting.koName)}"
                    aria-label="复制下车点韩文站名"
                  >${SVG_COPY}</button>
                </div>
              </div>

              <div class="act" data-stop-prop="true">
                ${renderActionButtons(leg, isDone)}
              </div>

              ${gateHtml}

              ${renderLegSubtabs(leg)}
            </div>
          </article>
        `;
      })
      .join('');

    updateGpsDistanceHint();
  }

  function updateLegStatuses(day) {
    day.legs.forEach((leg) => {
      const el = document.querySelector(`[data-leg-status="${CSS.escape(leg.id)}"]`);
      if (!el) return;
      const info = getLegStatus(day, leg);
      el.textContent = info.text;
      el.className = `lh-st ${info.cls}`;
    });
  }

  function renderLegend() {
    const list = document.getElementById('legend-list');
    if (list) {
      list.innerHTML = Object.entries(DATA.transitModes)
        .map(
          ([modeKey, m]) => `
          <div class="legend-item">
            <span class="legend-line ${m.dashArray ? 'is-dashed' : ''}" style="border-top-color:${escapeHtml(getModeColor(modeKey))}"></span>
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
          <a class="emergency-item" href="tel:${escapeHtml(c.phone)}">
            <span class="emergency-info">
              <span class="emergency-name">${escapeHtml(c.label)}</span>
              <span class="emergency-note">${escapeHtml(c.note)}</span>
            </span>
            <span class="emergency-tel-num">${escapeHtml(c.phone)}</span>
          </a>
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

  function scrollLegToTop(legId, instant) {
    const scrollBody = document.getElementById('panel-scroll-body');
    const cardEl = document.querySelector(`.leg-card[data-leg-id="${CSS.escape(legId)}"]`);
    if (!scrollBody || !cardEl) return;
    const top = Math.max(
      0,
      scrollBody.scrollTop + cardEl.getBoundingClientRect().top - scrollBody.getBoundingClientRect().top - 8
    );
    scrollBody.scrollTo({
      top,
      behavior: instant || prefersReducedMotion() ? 'auto' : 'smooth'
    });
  }

  function selectDay(dayId) {
    const day = DATA.days.find((d) => d.id === dayId);
    if (!day) return;

    clearTimeout(autoAdvanceTimer);
    state.activeDayId = day.id;
    state.userPickedLeg = false;
    state.activeLegId = pickNow(day).legId;

    renderDayTabs();
    renderOverallProgress();
    renderMobileBars(day);
    renderDayOverview(day);
    renderDayAlerts(day);
    renderLegs(day);
    renderDayOnMap(day);

    // P1 #5: On today, fly to current leg; on other days, fit entire day
    if (day.date === getTodayIso()) {
      focusLegOnMap(state.activeLegId);
    } else {
      fitDayOnMap(day);
    }

    const scrollBody = document.getElementById('panel-scroll-body');
    if (scrollBody) {
      if (state.activeLegId && day.legs[0] && state.activeLegId !== day.legs[0].id) {
        scrollLegToTop(state.activeLegId, true);
      } else {
        scrollBody.scrollTop = 0;
      }
    }
  }

  function selectLeg(legId, opts = {}) {
    const day = getActiveDay();
    const leg = day.legs.find((l) => l.id === legId);
    if (!leg) return;

    state.activeLegId = legId;
    if (opts.userPicked) {
      state.userPickedLeg = legId !== pickNow(day).legId;
    } else if (opts.resetUserPick) {
      state.userPickedLeg = false;
    }

    // Toggle accordion without rebuilding DOM
    document.querySelectorAll('.leg-card').forEach((card) => {
      const active = card.dataset.legId === legId;
      card.classList.toggle('is-active', active);
      const rowBtn = card.querySelector('.leg-row-btn');
      if (rowBtn) rowBtn.setAttribute('aria-expanded', active ? 'true' : 'false');
    });

    updateLegStatuses(day);
    renderMobileBars(day);
    renderDayOverview(day);
    updateGpsDistanceHint();

    if (opts.fromMap && isMobileViewport() && state.sheetState === 'collapsed') {
      setSheetState('half');
    }

    // Wave 2 4.1.1: Update map styles without rebuilding layers
    updateLegStyles(day, false);
    focusLegOnMap(legId);

    if (opts.fromMap || opts.scrollCard) {
      scrollLegToTop(legId);
    }
  }

  function toggleSubtab(legId, key) {
    const current = state.openSubtabByLeg[legId] || null;
    const next = current === key ? null : key;
    state.openSubtabByLeg[legId] = next;

    const card = document.querySelector(`.leg-card[data-leg-id="${CSS.escape(legId)}"]`);
    if (!card) return;
    card.querySelectorAll('.subtab-btn').forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.subtabKey === next ? 'true' : 'false');
    });
    card.querySelectorAll('.subtab-panel').forEach((panel) => {
      const panelKey = panel.id.split('-').pop();
      panel.hidden = panelKey !== next;
    });
  }

  function applyLegDoneUI(legId, isDone) {
    const day = getActiveDay();
    renderOverallProgress();
    updatePlanBanner(day);
    renderMobileBars(day);
    renderDayOverview(day);

    const card = document.querySelector(`.leg-card[data-leg-id="${CSS.escape(legId)}"]`);
    if (card) {
      card.classList.toggle('is-done', isDone);
      const doneBtn = card.querySelector('[data-toggle-done]');
      if (doneBtn) {
        doneBtn.classList.toggle('is-done', isDone);
        doneBtn.setAttribute('aria-pressed', isDone ? 'true' : 'false');
        doneBtn.setAttribute('aria-label', isDone ? '取消已完成' : '标记此段已完成');
      }
      const rowRight = card.querySelector('.leg-row-right');
      if (rowRight && legId !== 'd5-backup' && !isLegSkipped(day.id, legId)) {
        rowRight.innerHTML = isDone ? SVG_CHECK_SM : '';
      }
    }
    updateLegStatuses(day);
    updateLegStyles(day, state.overviewMode);
  }

  function toggleLegDone(legId) {
    clearTimeout(autoAdvanceTimer);
    const day = getActiveDay();
    const leg = day.legs.find((l) => l.id === legId);
    if (!leg) return;

    const nextChecked = !state.completed[legId];
    if (nextChecked) {
      state.completed[legId] = true;
    } else {
      delete state.completed[legId];
    }
    saveCompleted();
    applyLegDoneUI(legId, nextChecked);

    if (!nextChecked) return;

    // Wave 2 4.3: 400ms auto-advance + 5s Undo toast (or "今日走完" + "看明天")
    const main = getMainLegs(day);
    let nextUncompleted;
    if (day.date === getTodayIso()) {
      const nowId = pickNow(day).legId;
      nextUncompleted = main.find((l) => l.id === nowId && !state.completed[l.id]);
    } else {
      const doneIdx = main.findIndex((l) => l.id === legId);
      nextUncompleted = main.slice(doneIdx + 1).find((l) => !state.completed[l.id]);
    }
    const dayIdx = DATA.days.findIndex((d) => d.id === day.id);
    const nextDay = DATA.days[dayIdx + 1];

    if (nextUncompleted) {
      autoAdvanceTimer = setTimeout(() => {
        selectLeg(nextUncompleted.id, { fromMap: false, scrollCard: true, resetUserPick: true });
      }, 400);

      showToast(`第 ${leg.stepNum} 段已完成`, {
        duration: 5000,
        actionLabel: '撤销',
        onAction: () => {
          clearTimeout(autoAdvanceTimer);
          delete state.completed[legId];
          saveCompleted();
          applyLegDoneUI(legId, false);
          selectLeg(legId, { fromMap: false, scrollCard: true, userPicked: true });
        }
      });
    } else if (nextDay) {
      showToast('今日走完', {
        duration: 5000,
        actionLabel: '看明天',
        onAction: () => selectDay(nextDay.id)
      });
    } else {
      showToast('全程 6 日行程已走完', { duration: 4000 });
    }
  }

  // P0 #3: Never auto-switch while user is reading details/subtabs or interacted within 2 min
  function isUserActivelyReading() {
    if (state.openSubtabByLeg[state.activeLegId]) return true;
    const activeCard = document.querySelector('.leg-card.is-active');
    if (activeCard && activeCard.querySelector('details[open]')) return true;
    if (lastInteractionAt > 0 && Date.now() - lastInteractionAt < 120000) return true;
    return false;
  }

  function refreshTimeState() {
    const day = getActiveDay();
    if (!day) return;
    renderDayTabs();
    updateGpsDistanceHint();

    const nowInfo = pickNow(day);
    const shouldAutoSwitch =
      !state.userPickedLeg &&
      !isUserActivelyReading() &&
      nowInfo.legId !== state.activeLegId;

    if (shouldAutoSwitch) {
      selectLeg(nowInfo.legId, { fromMap: false, resetUserPick: true, scrollCard: true });
    } else {
      updateLegStatuses(day);
      renderMobileBars(day);
      renderDayOverview(day);
    }
    updatePlanBanner(day);
  }

  function setSheetState(nextState) {
    if (!['collapsed', 'half', 'expanded'].includes(nextState)) return;
    state.sheetState = nextState;
    document.documentElement.dataset.sheet = nextState;
    document.documentElement.style.removeProperty('--sheet-h');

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

    setTimeout(() => {
      if (map) map.invalidateSize({ pan: false });
      if (pendingFlyLegId && nextState !== 'expanded') {
        const legId = pendingFlyLegId;
        pendingFlyLegId = null;
        focusLegOnMap(legId);
      }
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
    if (!open) {
      state.confirmReset = false;
      const resetBtn = document.getElementById('btn-reset-progress');
      if (resetBtn) resetBtn.textContent = '清空已完成打卡';
    }
    const btn = document.getElementById('btn-toggle-tools');
    const pop = document.getElementById('map-tools-popover');
    const backdrop = document.getElementById('tools-backdrop');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (pop) pop.classList.toggle('hidden', !open);
    if (backdrop) backdrop.classList.toggle('hidden', !open);
  }

  /* ========================================================================
     Wave 2 4.5 Full-Screen Big-Text Modal (Taxi / Order / Phrase Zoom + A11y)
     ======================================================================== */

  async function requestWakeLock() {
    try {
      if (navigator.wakeLock && navigator.wakeLock.request) {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
      }
    } catch (_e) {
      // Silent fallback
    }
  }

  function releaseWakeLock() {
    if (wakeLockSentinel) {
      try {
        wakeLockSentinel.release();
      } catch (_e) {}
      wakeLockSentinel = null;
    }
  }

  function showModalAndFocus() {
    const modal = document.getElementById('taxi-modal');
    if (modal.classList.contains('hidden')) {
      lastFocusedEl = document.activeElement;
      modal.classList.remove('hidden');
      requestWakeLock();
      const closeBtn = document.getElementById('btn-close-taxi');
      if (closeBtn) closeBtn.focus();
    }
    const scrollEl = document.getElementById('taxi-modal-scroll');
    if (scrollEl) scrollEl.scrollTop = 0;
  }

  function exitPhraseZoom() {
    document.getElementById('taxi-main-view')?.classList.remove('hidden');
    document.getElementById('taxi-phrase-zoom')?.classList.add('hidden');
  }

  function openPhraseZoom(ko, zh) {
    document.getElementById('taxi-zoom-ko').textContent = ko;
    document.getElementById('taxi-zoom-zh').textContent = zh;
    document.getElementById('taxi-main-view')?.classList.add('hidden');
    document.getElementById('taxi-phrase-zoom')?.classList.remove('hidden');
    const scrollEl = document.getElementById('taxi-modal-scroll');
    if (scrollEl) scrollEl.scrollTop = 0;
  }

  function openTaxiCardByLegId(legId) {
    const day = getActiveDay();
    const leg = day.legs.find((l) => l.id === legId);
    if (!leg || !leg.taxiCard) return;

    exitPhraseZoom();
    currentModal = {
      type: 'taxi',
      legId,
      diningIdx: 0,
      copyText: `${leg.taxiCard.destKo} ${leg.taxiCard.addressKo}`,
      copyLabel: leg.taxiCard.addressKo
    };

    document.getElementById('taxi-badge').textContent = `给司机看 · ${leg.taxiCard.destZh}`;
    const destEl = document.getElementById('taxi-dest-ko');
    destEl.classList.remove('is-order-mode');
    destEl.textContent = leg.taxiCard.destKo;

    document.getElementById('taxi-note-ko').textContent =
      leg.taxiCard.noteKo || '기사님, 여기로 가주세요.';
    document.getElementById('taxi-address-ko').textContent = leg.taxiCard.addressKo;
    document.getElementById('taxi-dest-zh').textContent = `中文对照：${leg.taxiCard.destZh}`;

    const extraEl = document.getElementById('taxi-self-extra');
    extraEl.textContent = '';
    extraEl.classList.add('hidden');

    document.getElementById('taxi-phrases-box').classList.add('hidden');
    document.getElementById('taxi-dining-switcher').classList.add('hidden');
    document.getElementById('btn-copy-taxi-addr').textContent = '复制韩文地址';

    const naverLink = document.getElementById('taxi-naver-link');
    naverLink.href = buildNaverMapUrl(leg.taxiCard.addressKo || leg.taxiCard.destKo);
    naverLink.textContent = 'Naver 打开';

    showModalAndFocus();
  }

  function openOrderCard(legId, diningIdx) {
    const day = getActiveDay();
    const leg = day.legs.find((l) => l.id === legId);
    if (!leg || !Array.isArray(leg.dining) || !leg.dining[diningIdx]) return;

    exitPhraseZoom();
    const total = leg.dining.length;
    const d = leg.dining[diningIdx];
    currentModal = {
      type: 'order',
      legId,
      diningIdx,
      copyText: d.orderKo,
      copyLabel: d.orderKo
    };

    document.getElementById('taxi-badge').textContent =
      total > 1 ? `给店员看 · ${d.nameZh}（${diningIdx + 1}/${total}）` : `给店员看 · ${d.nameZh}`;

    const destEl = document.getElementById('taxi-dest-ko');
    destEl.classList.add('is-order-mode');
    destEl.textContent = d.orderKo;

    document.getElementById('taxi-note-ko').textContent = `${d.nameKo} · 저기요, 주문할게요!`;
    // Keep them-zone strictly Korean: clear address-ko in order mode (orderZh belongs in self-zone)
    document.getElementById('taxi-address-ko').textContent = '';

    document.getElementById('taxi-dest-zh').textContent = `点菜对照：${d.orderZh}`;
    const extraEl = document.getElementById('taxi-self-extra');
    extraEl.textContent = `吃法：${d.howToEat} · 营业：${d.hours}`;
    extraEl.classList.remove('hidden');

    const phrasesBox = document.getElementById('taxi-phrases-box');
    if (phrasesBox && Array.isArray(DATA.universalOrderPhrases)) {
      phrasesBox.innerHTML = `
        <div class="taxi-phrases-title">万能三句 · 点一句全屏放大</div>
        ${DATA.universalOrderPhrases
          .map((p) => {
            const extraNote = p.ko.includes('○○') ? ' · 先说出过敏食材' : '';
            const zhText = `${p.label}：${p.zh}${extraNote}`;
            return `
              <button type="button" class="phrase-row" data-zoom-ko="${escapeHtml(p.ko)}" data-zoom-zh="${escapeHtml(zhText)}">
                <span class="phrase-row-ko" lang="ko">${escapeHtml(p.ko)}</span>
                <span class="phrase-row-zh">${escapeHtml(zhText)}</span>
              </button>
            `;
          })
          .join('')}
      `;
      phrasesBox.classList.remove('hidden');
    }

    const switcher = document.getElementById('taxi-dining-switcher');
    if (total > 1) {
      document.getElementById('taxi-dining-counter').textContent = `${diningIdx + 1} / ${total}`;
      switcher.classList.remove('hidden');
    } else {
      switcher.classList.add('hidden');
    }

    document.getElementById('btn-copy-taxi-addr').textContent = '复制点菜韩文';
    const naverLink = document.getElementById('taxi-naver-link');
    naverLink.href = buildNaverMapUrl(`${d.nameKo} ${d.addressKo}`);
    naverLink.textContent = 'Naver 查店址';

    showModalAndFocus();
  }

  function closeTaxiCard() {
    const modal = document.getElementById('taxi-modal');
    if (modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    exitPhraseZoom();
    currentModal = null;
    releaseWakeLock();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function trapModalFocus(e) {
    const modal = document.getElementById('taxi-modal');
    if (!modal || modal.classList.contains('hidden')) return;
    const focusables = Array.from(
      modal.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ========================================================================
     Wave 2 4.2 Smooth Pointer Sheet Drag Gesture
     ======================================================================== */

  function bindSheetDrag() {
    const dragZone = document.getElementById('sheet-drag-zone');
    if (!dragZone) return;

    let pointerId = null;
    let startY = 0;
    let startH = 0;
    let lastY = 0;
    let lastT = 0;
    let velocity = 0;
    let moved = false;
    let downOnGrip = false;

    const getBounds = () => {
      const topH = getTopbarHeight();
      return {
        collapsed: 92,
        half: getHalfSheetHeight(),
        expanded: Math.max(getHalfSheetHeight() + 80, window.innerHeight - topH - 8)
      };
    };

    dragZone.addEventListener('pointerdown', (e) => {
      if (!isMobileViewport()) return;
      if (e.target.closest('[data-jump-now], [data-open-plan]')) return;
      markInteraction();

      pointerId = e.pointerId;
      downOnGrip = Boolean(e.target.closest('#btn-sheet-toggle'));
      startY = e.clientY;
      lastY = e.clientY;
      lastT = performance.now();
      velocity = 0;
      moved = false;

      const panel = document.getElementById('execution-panel');
      startH = panel ? panel.getBoundingClientRect().height : getHalfSheetHeight();
      try {
        dragZone.setPointerCapture(pointerId);
      } catch (_err) {}
    });

    dragZone.addEventListener('pointermove', (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      const dy = e.clientY - startY;
      if (!moved && Math.abs(dy) >= 6) {
        moved = true;
        document.documentElement.classList.add('is-dragging');
      }
      if (!moved) return;

      const now = performance.now();
      const dt = Math.max(1, now - lastT);
      velocity = (e.clientY - lastY) / dt; // px/ms (+ down, - up)
      lastY = e.clientY;
      lastT = now;

      const b = getBounds();
      const nextH = Math.max(b.collapsed, Math.min(b.expanded, startH - dy));
      document.documentElement.style.setProperty('--sheet-h', `${Math.round(nextH)}px`);
    });

    const finishDrag = (e) => {
      if (pointerId === null || e.pointerId !== pointerId) return;
      try {
        dragZone.releasePointerCapture(pointerId);
      } catch (_err) {}
      pointerId = null;
      document.documentElement.classList.remove('is-dragging');

      if (e.type === 'pointercancel') {
        setSheetState(state.sheetState);
        return;
      }

      if (!moved) {
        // Click behavior
        if (state.sheetState === 'collapsed') {
          setSheetState('half');
        } else if (downOnGrip) {
          setSheetState(state.sheetState === 'half' ? 'expanded' : 'half');
        }
        return;
      }

      const b = getBounds();
      const currentH = Math.max(b.collapsed, Math.min(b.expanded, startH - (e.clientY - startY)));
      let target = state.sheetState;

      if (Math.abs(velocity) > 0.5) {
        if (velocity < 0) {
          target = state.sheetState === 'collapsed' ? 'half' : 'expanded';
        } else {
          target = state.sheetState === 'expanded' ? 'half' : 'collapsed';
        }
      } else {
        const candidates = [
          { s: 'collapsed', d: Math.abs(currentH - b.collapsed) },
          { s: 'half', d: Math.abs(currentH - b.half) },
          { s: 'expanded', d: Math.abs(currentH - b.expanded) }
        ];
        candidates.sort((a, c) => a.d - c.d);
        target = candidates[0].s;
      }

      setSheetState(target);
    };

    dragZone.addEventListener('pointerup', finishDrag);
    dragZone.addEventListener('pointercancel', finishDrag);

    // Keyboard fallback on grip & peek buttons
    document.getElementById('btn-sheet-toggle')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (state.sheetState === 'collapsed') setSheetState('half');
        else setSheetState(state.sheetState === 'half' ? 'expanded' : 'half');
      }
    });
  }

  /* ========================================================================
     Event Binding
     ======================================================================== */

  function bindEvents() {
    // Track user activity to protect against auto-switch while reading (P0 #3)
    ['pointerdown', 'keydown'].forEach((ev) => {
      document.addEventListener(ev, markInteraction, { passive: true });
    });
    document.getElementById('panel-scroll-body')?.addEventListener('scroll', markInteraction, {
      passive: true
    });

    document.addEventListener('click', (e) => {
      const tab = e.target.closest('.day-tab');
      if (tab && tab.dataset.dayId) {
        selectDay(tab.dataset.dayId);
        return;
      }

      const jumpBtn = e.target.closest('[data-jump-now]');
      if (jumpBtn) {
        e.stopPropagation();
        const day = getActiveDay();
        const nowInfo = pickNow(day);
        selectLeg(nowInfo.legId, { fromMap: false, scrollCard: true, resetUserPick: true });
        return;
      }

      const alertToggle = e.target.closest('[data-toggle-alerts]');
      if (alertToggle) {
        const dayId = alertToggle.dataset.toggleAlerts;
        state.alertsOpenByDay[dayId] = !state.alertsOpenByDay[dayId];
        renderDayAlerts(getActiveDay());
        return;
      }

      const subtabBtn = e.target.closest('[data-subtab-key]');
      if (subtabBtn) {
        toggleSubtab(subtabBtn.dataset.subtabLeg, subtabBtn.dataset.subtabKey);
        return;
      }

      const diningDetailBtn = e.target.closest('[data-toggle-dining-detail]');
      if (diningDetailBtn) {
        const key = diningDetailBtn.dataset.toggleDiningDetail;
        const exp = document.getElementById(`dining-exp-${key}`);
        if (exp) {
          exp.hidden = !exp.hidden;
          diningDetailBtn.setAttribute('aria-expanded', exp.hidden ? 'false' : 'true');
        }
        return;
      }

      const copyBtn = e.target.closest('[data-copy-ko]');
      if (copyBtn) {
        e.stopPropagation();
        copyText(copyBtn.dataset.copyKo, copyBtn.dataset.copyKo);
        return;
      }

      const taxiBtn = e.target.closest('[data-open-taxi]');
      if (taxiBtn) {
        e.stopPropagation();
        openTaxiCardByLegId(taxiBtn.dataset.openTaxi);
        return;
      }

      const orderBtn = e.target.closest('[data-open-order]');
      if (orderBtn) {
        e.stopPropagation();
        openOrderCard(orderBtn.dataset.openOrder, Number(orderBtn.dataset.diningIdx || 0));
        return;
      }

      const zoomPhraseBtn = e.target.closest('[data-zoom-ko]');
      if (zoomPhraseBtn) {
        openPhraseZoom(zoomPhraseBtn.dataset.zoomKo, zoomPhraseBtn.dataset.zoomZh);
        return;
      }

      const doneBtn = e.target.closest('[data-toggle-done]');
      if (doneBtn) {
        e.stopPropagation();
        toggleLegDone(doneBtn.dataset.toggleDone);
        return;
      }

      if (e.target.closest('[data-close-taxi]')) {
        closeTaxiCard();
        return;
      }

      if (e.target.closest('[data-close-tools]')) {
        setToolsOpen(false);
        return;
      }

      const selectLegBtn = e.target.closest('[data-select-leg]');
      if (selectLegBtn) {
        selectLeg(selectLegBtn.dataset.selectLeg, {
          fromMap: false,
          userPicked: true,
          scrollCard: true
        });
        return;
      }

      const toolChip = e.target.closest('[data-action]');
      if (toolChip) {
        const action = toolChip.dataset.action;
        const day = getActiveDay();
        if (action === 'fit-day') {
          updateLegStyles(day, true);
          fitDayOnMap(day);
        } else if (action === 'fit-island') {
          flyToBoundsSafe(
            [
              [33.1, 126.14],
              [33.57, 126.98]
            ],
            11
          );
        } else if (action === 'focus-elin') {
          const h = DATA.hotels.elin;
          flyToSafe([h.lat, h.lng], 15);
        } else if (action === 'focus-yeon') {
          const h = DATA.hotels.yeon;
          flyToSafe([h.lat, h.lng], 15);
        }
        setToolsOpen(false);
        return;
      }

      if (state.toolsOpen && !e.target.closest('.map-tools-anchor')) {
        setToolsOpen(false);
      }
    });

    // Subtab keyboard navigation (ArrowLeft / ArrowRight)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        trapModalFocus(e);
        return;
      }
      if (e.key === 'Escape') {
        closeTaxiCard();
        setToolsOpen(false);
        return;
      }
      if (
        (e.key === 'ArrowLeft' || e.key === 'ArrowRight') &&
        document.activeElement?.classList.contains('subtab-btn')
      ) {
        const list = document.activeElement.closest('.leg-subtabs');
        if (!list) return;
        const btns = Array.from(list.querySelectorAll('.subtab-btn'));
        const idx = btns.indexOf(document.activeElement);
        const nextIdx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length;
        btns[nextIdx].focus();
        toggleSubtab(btns[nextIdx].dataset.subtabLeg, btns[nextIdx].dataset.subtabKey);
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

    // Two-step Reset Progress confirmation (Wave 2 4.7)
    document.getElementById('btn-reset-progress')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      if (!state.confirmReset) {
        state.confirmReset = true;
        btn.textContent = '确认清空全部打卡？';
        return;
      }
      state.confirmReset = false;
      btn.textContent = '清空已完成打卡';
      state.completed = {};
      saveCompleted();
      const day = getActiveDay();
      renderOverallProgress();
      renderMobileBars(day);
      renderDayOverview(day);
      renderLegs(day);
      updateLegStyles(day, false);
      setToolsOpen(false);
      showToast('已清空全部完成打卡');
    });

    // Taxi / Order modal controls
    document.getElementById('btn-close-taxi')?.addEventListener('click', closeTaxiCard);
    document.getElementById('btn-phrase-back')?.addEventListener('click', exitPhraseZoom);
    document.getElementById('btn-copy-taxi-addr')?.addEventListener('click', () => {
      if (currentModal) {
        copyText(currentModal.copyText, currentModal.copyLabel);
      }
    });
    document.getElementById('btn-dining-prev')?.addEventListener('click', () => {
      if (!currentModal || currentModal.type !== 'order') return;
      const day = getActiveDay();
      const leg = day.legs.find((l) => l.id === currentModal.legId);
      if (!leg || !leg.dining) return;
      const nextIdx = (currentModal.diningIdx - 1 + leg.dining.length) % leg.dining.length;
      openOrderCard(currentModal.legId, nextIdx);
    });
    document.getElementById('btn-dining-next')?.addEventListener('click', () => {
      if (!currentModal || currentModal.type !== 'order') return;
      const day = getActiveDay();
      const leg = day.legs.find((l) => l.id === currentModal.legId);
      if (!leg || !leg.dining) return;
      const nextIdx = (currentModal.diningIdx + 1) % leg.dining.length;
      openOrderCard(currentModal.legId, nextIdx);
    });

    bindSheetDrag();

    window.addEventListener('resize', () => {
      if (map) {
        map.invalidateSize({ pan: false });
        updateHotelMarkers();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refreshTimeState();
    });

    document.getElementById('btn-locate-me')?.addEventListener('click', handleLocateMe);
  }

  /* ========================================================================
     Wave 2 4.6 Live GPS (Visible-Area Centering, Real Accuracy, Persistent Distance)
     ======================================================================== */

  let userLocWatchId = null;
  let userLocMarker = null;
  let userLocCircle = null;
  let lastUserLatLng = null;
  let lastUserAccuracy = null;
  let lastGpsFixAt = 0;
  let gpsFollowing = false;
  let gpsClickToggle = 0; // 0 -> fly to me; 1 -> fit me + boarding stop

  function updateGpsDistanceHint() {
    document.querySelectorAll('.gps-dist-hint').forEach((el) => {
      el.textContent = '';
    });
    if (!lastUserLatLng) return;

    const day = getActiveDay();
    const leg = day && day.legs.find((l) => l.id === state.activeLegId);
    if (!leg || !leg.boarding || typeof leg.boarding.lat !== 'number') return;

    const el = document.querySelector(`[data-gps-dist="${CSS.escape(leg.id)}"]`);
    if (!el) return;

    const dist = haversineMeters(
      lastUserLatLng[0],
      lastUserLatLng[1],
      leg.boarding.lat,
      leg.boarding.lng
    );
    const stale = lastGpsFixAt > 0 && Date.now() - lastGpsFixAt > 120000;
    const staleSuffix = stale ? ' · 位置可能已过时' : '';

    if (lastUserAccuracy && lastUserAccuracy > 200) {
      el.textContent = `定位误差约 ${formatDist(lastUserAccuracy)}${staleSuffix}`;
    } else if (dist > 3000) {
      el.textContent = `直线 ${formatDist(dist)}${staleSuffix}`;
    } else {
      const walkMin = Math.max(1, Math.round((dist * 1.3) / 70));
      el.textContent = `直线 ${Math.round(dist)} m · 步行约 ${walkMin} 分（估算）${staleSuffix}`;
    }
  }

  function frameUserAndStop() {
    if (!lastUserLatLng) return;
    const day = getActiveDay();
    const leg = day && day.legs.find((l) => l.id === state.activeLegId);
    if (leg && leg.boarding && typeof leg.boarding.lat === 'number') {
      const bounds = L.latLngBounds([lastUserLatLng, [leg.boarding.lat, leg.boarding.lng]]);
      flyToBoundsSafe(bounds, 16);
    } else {
      flyToSafe(lastUserLatLng, Math.max(map.getZoom(), 15));
    }
  }

  function updateUserLocationOnMap(lat, lng, accuracy, shouldFly) {
    lastUserLatLng = [lat, lng];
    lastUserAccuracy = typeof accuracy === 'number' ? accuracy : 30;
    lastGpsFixAt = Date.now();

    const icon = L.divIcon({
      className: 'user-loc-wrapper',
      html: '<div class="user-loc-pulse"></div><div class="user-loc-dot"></div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

    if (!userLocMarker) {
      userLocMarker = L.marker([lat, lng], { icon, zIndexOffset: 2000 }).addTo(map);
    } else {
      userLocMarker.setLatLng([lat, lng]);
    }

    // Real accuracy radius (no 400m cap!)
    const radius = Math.max(lastUserAccuracy, 10);
    if (!userLocCircle) {
      userLocCircle = L.circle([lat, lng], {
        radius,
        color: '#1F6FEB',
        weight: 1.5,
        opacity: 0.45,
        fillColor: '#1F6FEB',
        fillOpacity: 0.12,
        interactive: false
      }).addTo(map);
    } else {
      userLocCircle.setLatLng([lat, lng]);
      userLocCircle.setRadius(radius);
    }

    const btn = document.getElementById('btn-locate-me');
    if (btn) {
      btn.classList.remove('loc-loading', 'loc-error');
      btn.classList.add('loc-active');
    }

    updateGpsDistanceHint();

    if (shouldFly && map) {
      gpsFollowing = true;
      gpsClickToggle = 1;
      flyToSafe([lat, lng], Math.max(map.getZoom(), 15));
    }
  }

  function handleLocateMe() {
    if (!navigator.geolocation) {
      const btn = document.getElementById('btn-locate-me');
      if (btn) btn.classList.add('loc-error');
      showToast('当前浏览器不支持 GPS 定位', { duration: 4000 });
      return;
    }

    const btn = document.getElementById('btn-locate-me');
    if (userLocWatchId !== null && lastUserLatLng) {
      gpsFollowing = true;
      if (btn) {
        btn.classList.remove('loc-error');
        btn.classList.add('loc-active');
      }
      if (gpsClickToggle % 2 === 1) {
        frameUserAndStop();
      } else {
        flyToSafe(lastUserLatLng, Math.max(map.getZoom(), 15));
      }
      gpsClickToggle += 1;
      updateGpsDistanceHint();
      return;
    }

    if (btn) {
      btn.classList.remove('loc-error');
      btn.classList.add('loc-loading');
    }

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
        if (fatal) {
          btn.classList.remove('loc-active');
          btn.classList.add('loc-error');
        }
      }
      if (err && err.code === 1) {
        showToast('定位被拒绝：请在 Safari 设置 → 位置中允许访问', { duration: 4000 });
      } else if (fatal && !flew) {
        showToast('暂时无法获取定位，请打开手机定位开关或移至窗边', { duration: 4000 });
      }
    };

    navigator.geolocation.getCurrentPosition(
      onPos,
      (err) => onErr(err, false),
      { enableHighAccuracy: false, maximumAge: 60000, timeout: 8000 }
    );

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
    document.documentElement.dataset.sheet = state.sheetState;
    initMap();
    renderLegend();
    bindEvents();
    const initialDayId = detectInitialDayId();
    selectDay(initialDayId);
    setInterval(refreshTimeState, 60000);
    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-plan]');
      if (openBtn) {
        e.stopPropagation();
        openPlanPicker(openBtn.dataset.openPlan);
        return;
      }
      const pickBtn = e.target.closest('[data-pick-plan]');
      if (pickBtn) {
        e.stopPropagation();
        const [dId, oId] = pickBtn.dataset.pickPlan.split(':');
        pickDayPlan(dId, oId);
        return;
      }
      if (e.target.closest('[data-close-plan]') || e.target.id === 'plan-picker') {
        closePlanPicker();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
