/* ============================================================================
 * 「末」主题 Apple Liquid Glass 交互增强模块（纯原生 JS，零依赖）
 *
 * 对应 Apple Developer Documentation 四项高阶体验：
 * 1. Scroll Edge Effects：内容滚入顶栏/底栏下方时动态启用渐进柔焦边缘遮罩。
 * 2. Interactive Specular Highlight：鼠标/指针划过玻璃控件时镜面光斑实时跟随。
 * 3. Animated Segmented Control：排序、主题预设、评分方案与导航条的平滑滑动玻璃块。
 * 4. Optical Lens Refraction：在支持的 Chromium 环境下为底部悬浮胶囊提供轻量微折射。
 *
 * 约束与安全：
 * - 全量包裹在 IIFE 中，不污染全局命名空间；不依赖任何内联事件处理器。
 * - 仅在「末」主题（data-theme-preset !== "ocean"）下激活，对「琳」主题零影响。
 * - 遵循 prefers-reduced-motion 与 prefers-reduced-transparency 系统辅助功能偏好。
 * ============================================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceTransparency = window.matchMedia('(prefers-reduced-transparency: reduce)');
  var canHover = window.matchMedia('(hover: hover) and (pointer: fine)');

  function isDefaultPreset() {
    return root.getAttribute('data-theme-preset') !== 'ocean';
  }

  /* --------------------------------------------------------------------------
   * 1. 轻量 SVG 光学边缘微折射滤镜（仅中心零畸变、边缘温和折射）
   * -------------------------------------------------------------------------- */
  function initLensFilter() {
    if (reduceTransparency.matches || !canHover.matches) {
      root.classList.remove('lg-lens-ready');
      return;
    }
    if (document.getElementById('lg-refract')) {
      root.classList.add('lg-lens-ready');
      return;
    }
    // 仅在 Chromium 引擎上渐进启用 backdrop-filter SVG 滤镜，其余浏览器自动平滑回退标准毛玻璃
    var isChromium = typeof window.chrome !== 'undefined' &&
      typeof CSS !== 'undefined' &&
      CSS.supports('backdrop-filter', 'blur(1px)');
    if (!isChromium) return;

    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'lg-svg-defs');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');

    // 边缘位移贴图（128,128 为无偏移中性灰；四边向内轻微偏移形成曲面玻璃透镜折射感）
    var mapSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
      '<defs>' +
      '<linearGradient id="gx" x1="0%" y1="0%" x2="100%" y2="0%">' +
      '<stop offset="0%" stop-color="#a88080"/>' +
      '<stop offset="14%" stop-color="#808080"/>' +
      '<stop offset="86%" stop-color="#808080"/>' +
      '<stop offset="100%" stop-color="#588080"/>' +
      '</linearGradient>' +
      '<linearGradient id="gy" x1="0%" y1="0%" x2="0%" y2="100%">' +
      '<stop offset="0%" stop-color="#80a880"/>' +
      '<stop offset="18%" stop-color="#808080"/>' +
      '<stop offset="82%" stop-color="#808080"/>' +
      '<stop offset="100%" stop-color="#805880"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<rect width="120" height="120" fill="#808080"/>' +
      '<rect width="120" height="120" fill="url(#gx)" opacity="0.65"/>' +
      '<rect width="120" height="120" fill="url(#gy)" opacity="0.65" style="mix-blend-mode:overlay"/>' +
      '</svg>';

    var defs = document.createElementNS(ns, 'defs');
    var filter = document.createElementNS(ns, 'filter');
    filter.setAttribute('id', 'lg-refract');
    filter.setAttribute('x', '0%');
    filter.setAttribute('y', '0%');
    filter.setAttribute('width', '100%');
    filter.setAttribute('height', '100%');
    filter.setAttribute('color-interpolation-filters', 'sRGB');

    var feImage = document.createElementNS(ns, 'feImage');
    feImage.setAttribute('href', 'data:image/svg+xml,' + encodeURIComponent(mapSvg));
    feImage.setAttribute('preserveAspectRatio', 'none');
    feImage.setAttribute('result', 'lensMap');

    var feDisp = document.createElementNS(ns, 'feDisplacementMap');
    feDisp.setAttribute('in', 'SourceGraphic');
    feDisp.setAttribute('in2', 'lensMap');
    feDisp.setAttribute('scale', '4');
    feDisp.setAttribute('xChannelSelector', 'R');
    feDisp.setAttribute('yChannelSelector', 'G');

    filter.appendChild(feImage);
    filter.appendChild(feDisp);
    defs.appendChild(filter);
    svg.appendChild(defs);
    document.body.appendChild(svg);
    root.classList.add('lg-lens-ready');
  }

  /* --------------------------------------------------------------------------
   * 2. Scroll Edge Effects（滚动边缘渐进柔焦遮罩）
   * -------------------------------------------------------------------------- */
  var topEdge = null;
  var bottomEdge = null;
  var scrollRaf = 0;

  function syncScrollEdges() {
    scrollRaf = 0;
    var activePreset = isDefaultPreset() && !reduceTransparency.matches;
    if (topEdge) {
      var showTop = activePreset && window.scrollY > 8;
      var nextTop = showTop ? 'true' : 'false';
      if (topEdge.dataset.active !== nextTop) topEdge.dataset.active = nextTop;
    }
    if (bottomEdge && !activePreset) {
      if (bottomEdge.dataset.active !== 'false') bottomEdge.dataset.active = 'false';
    } else if (bottomEdge) {
      var docHeight = Math.max(document.body.scrollHeight, root.scrollHeight);
      var remaining = docHeight - window.innerHeight - window.scrollY;
      var showBottom = activePreset && docHeight > window.innerHeight + 60 && remaining > 36;
      var nextBottom = showBottom ? 'true' : 'false';
      if (bottomEdge.dataset.active !== nextBottom) bottomEdge.dataset.active = nextBottom;
    }
  }

  function scheduleScrollEdges() {
    if (!scrollRaf) scrollRaf = requestAnimationFrame(syncScrollEdges);
  }

  function initScrollEdges() {
    topEdge = document.createElement('div');
    topEdge.className = 'lg-scroll-edge-top';
    topEdge.setAttribute('aria-hidden', 'true');
    topEdge.dataset.active = 'false';
    document.body.appendChild(topEdge);

    if (root.getAttribute('data-page') === 'index') {
      bottomEdge = document.createElement('div');
      bottomEdge.className = 'lg-scroll-edge-bottom';
      bottomEdge.setAttribute('aria-hidden', 'true');
      bottomEdge.dataset.active = 'false';
      document.body.appendChild(bottomEdge);
    }

    window.addEventListener('scroll', scheduleScrollEdges, { passive: true });
    window.addEventListener('resize', scheduleScrollEdges, { passive: true });
    syncScrollEdges();
  }

  /* --------------------------------------------------------------------------
   * 3. 实时交互镜面高光跟随（Pointer-Tracking Specular Highlight）
   * -------------------------------------------------------------------------- */
  var SPOT_SELECTOR = [
    '.search-bar-bottom.glass',
    '.ex-control.glass:not(.pill-select.open)',
    '.action-pill.glass',
    '.fab-toggle.glass',
    '.nav-toggle.glass',
    '.ex-fab.glass',
    '.theme-selector.glass',
    '.ex-context.glass',
    '.site-header',
    '.motion-toggle'
  ].join(', ');

  var activeSpotEl = null;
  var spotRaf = 0;
  var lastPointerEvent = null;

  function clearSpot() {
    if (activeSpotEl) {
      activeSpotEl.style.setProperty('--lg-spot', '0');
      activeSpotEl = null;
    }
  }

  function applyPointerSpot() {
    spotRaf = 0;
    var e = lastPointerEvent;
    if (!e || !isDefaultPreset() || reduceMotion.matches || reduceTransparency.matches || !canHover.matches) {
      clearSpot();
      return;
    }
    var target = e.target && e.target.closest ? e.target.closest(SPOT_SELECTOR) : null;
    if (target !== activeSpotEl) {
      clearSpot();
      activeSpotEl = target;
    }
    if (!activeSpotEl) return;
    var rect = activeSpotEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    var mx = Math.round(e.clientX - rect.left);
    var my = Math.round(e.clientY - rect.top);
    activeSpotEl.style.setProperty('--lg-mx', mx + 'px');
    activeSpotEl.style.setProperty('--lg-my', my + 'px');
    activeSpotEl.style.setProperty('--lg-spot', '1');
  }

  function initSpecularTracking() {
    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      lastPointerEvent = e;
      if (!spotRaf) spotRaf = requestAnimationFrame(applyPointerSpot);
    }, { passive: true });

    document.addEventListener('pointerleave', clearSpot, { passive: true });
    window.addEventListener('blur', clearSpot, { passive: true });
  }

  /* --------------------------------------------------------------------------
   * 4. 全部分段控制器的平滑滑动玻璃块（Animated Segmented Controls）
   * -------------------------------------------------------------------------- */
  var SEGMENT_SPECS = [
    { container: '#sort-buttons', active: '.sort-btn.active' },
    { container: '#theme-presets', active: '.theme-preset-option.active' },
    { container: '.perf-scheme-options', active: '.perf-scheme-button.active' },
    { container: '.site-nav', active: 'a[aria-current="page"]' }
  ];

  var segRaf = 0;

  function updateOneSegmented(container, activeSelector, instant) {
    if (!container) return;
    if (!isDefaultPreset()) {
      container.removeAttribute('data-lg-seg');
      container.removeAttribute('data-lg-seg-init');
      return;
    }
    var active = container.querySelector(activeSelector);
    if (!active) {
      container.removeAttribute('data-lg-seg');
      return;
    }
    var w = active.offsetWidth;
    var h = active.offsetHeight;
    var x = active.offsetLeft;
    var y = active.offsetTop;
    if (w <= 0 || h <= 0) return;

    var wasReady = container.getAttribute('data-lg-seg') === 'ready';
    if (wasReady && container.style.getPropertyValue('--seg-x') === x + 'px' &&
        container.style.getPropertyValue('--seg-y') === y + 'px' &&
        container.style.getPropertyValue('--seg-w') === w + 'px' &&
        container.style.getPropertyValue('--seg-h') === h + 'px') return;
    if (!wasReady || instant) {
      container.setAttribute('data-lg-seg-init', 'true');
    }

    container.style.setProperty('--seg-x', x + 'px');
    container.style.setProperty('--seg-y', y + 'px');
    container.style.setProperty('--seg-w', w + 'px');
    container.style.setProperty('--seg-h', h + 'px');
    container.setAttribute('data-lg-seg', 'ready');

    if (!wasReady || instant) {
      requestAnimationFrame(function () {
        container.removeAttribute('data-lg-seg-init');
      });
    }
  }

  function syncAllSegmented(instant) {
    segRaf = 0;
    for (var i = 0; i < SEGMENT_SPECS.length; i++) {
      var spec = SEGMENT_SPECS[i];
      var nodes = document.querySelectorAll(spec.container);
      for (var j = 0; j < nodes.length; j++) {
        updateOneSegmented(nodes[j], spec.active, instant);
      }
    }
  }

  function scheduleSegmented(instant) {
    if (instant) {
      if (segRaf) { cancelAnimationFrame(segRaf); segRaf = 0; }
      syncAllSegmented(true);
      return;
    }
    if (!segRaf) segRaf = requestAnimationFrame(function () { syncAllSegmented(false); });
  }

  function initSegmentedControls() {
    syncAllSegmented(true);

    // 仅在分段器变化时测量。图片加载和普通卡片开合无需重新定位全部滑块。
    var segObserver = new MutationObserver(function () { scheduleSegmented(false); });
    document.querySelectorAll('#sort-buttons, #theme-presets, .site-nav').forEach(function (target) {
      segObserver.observe(target, {
        childList: true, subtree: true, attributes: true,
        attributeFilter: ['class', 'aria-pressed', 'aria-checked', 'aria-current']
      });
    });
    var grid = document.getElementById('grid');
    if (grid) {
      var schemeObserver = new MutationObserver(function (records) {
        for (var i = 0; i < records.length; i++) {
          var record = records[i];
          if (record.target === grid || !record.addedNodes.length) continue;
          var node = record.addedNodes[0];
          if (node.nodeType === 1 && (node.matches('.perf-scheme-row') ||
              (node.matches('.card-detail-panel') && node.querySelector('.perf-scheme-options')))) {
            scheduleSegmented(false);
            return;
          }
        }
      });
      schemeObserver.observe(grid, {childList: true, subtree: true});
    }
    var lastWidth = window.innerWidth;
    window.addEventListener('resize', function () {
      if (lastWidth === window.innerWidth) return;
      lastWidth = window.innerWidth;
      scheduleSegmented(false);
    }, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { scheduleSegmented(true); });
    }
  }

  /* --------------------------------------------------------------------------
   * 5. 主题预设与辅助功能变化响应
   * -------------------------------------------------------------------------- */
  function initObservers() {
    var presetObserver = new MutationObserver(function () {
      if (!isDefaultPreset()) clearSpot();
      scheduleScrollEdges();
      scheduleSegmented(true);
    });
    presetObserver.observe(root, { attributes: true, attributeFilter: ['data-theme-preset', 'data-theme'] });

    canHover.addEventListener('change', initLensFilter);
    if (typeof reduceTransparency.addEventListener === 'function') {
      reduceTransparency.addEventListener('change', function () {
        if (reduceTransparency.matches) clearSpot();
        initLensFilter();
        scheduleScrollEdges();
      });
    }
    if (typeof reduceMotion.addEventListener === 'function') {
      reduceMotion.addEventListener('change', function () {
        if (reduceMotion.matches) clearSpot();
      });
    }
  }

  function bootstrap() {
    initLensFilter();
    initScrollEdges();
    initSpecularTracking();
    initSegmentedControls();
    initObservers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
  } else {
    bootstrap();
  }
})();
