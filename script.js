(function () {
  var html = document.documentElement;
  var toggleBtn = document.getElementById('theme-toggle');
  var themeIcon = document.getElementById('theme-icon');
  var themeLabel = document.getElementById('theme-label');
  var metaTheme = document.getElementById('meta-theme-color');
  var emailBtn = document.getElementById('email-copy-btn');
  var emailStatus = document.getElementById('email-status');

  var moonPath = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';
  var sunPath =
    '<circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>';

  function applyTheme(theme) {
    var isDark = theme === 'dark';
    html.classList.toggle('dark', isDark);
    html.classList.toggle('light', !isDark);
    if (themeIcon) themeIcon.innerHTML = isDark ? sunPath : moonPath;
    if (themeLabel) themeLabel.textContent = isDark ? 'Light' : 'Dark';
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', String(isDark));
    if (metaTheme) metaTheme.setAttribute('content', isDark ? '#09090b' : '#ffffff');
  }

  applyTheme(html.classList.contains('dark') ? 'dark' : 'light');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var next = html.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('scd26-theme', next);
      } catch (e) {}
    });
  }

  if (emailBtn && emailStatus) {
    var email = emailBtn.getAttribute('data-email') || 'awssbgbsiotr@gmail.com';
    var copyIconMarkup =
      '<svg class="copy-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">' +
      '<rect x="9" y="9" width="12" height="12"/><path d="M5 15H3V3h12v2"/></svg>';
    var copyTimer = null;

    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch (e) {}
      document.body.removeChild(ta);
    }

    emailBtn.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(function () {
          fallbackCopy(email);
        });
      } else {
        fallbackCopy(email);
      }

      emailStatus.innerHTML = '<span>Copied</span>';
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        emailStatus.innerHTML = '<span>' + email + '</span>' + copyIconMarkup;
      }, 1600);
    });
  }

  /* Geometric tiles sampled from thankYoucard.png — zero-overlap bump, leapfrog & rainbow-crown stack */
  var track = document.getElementById('tile-track');
  if (track) {
    var checkerboardColors = [
      ['#a6360d', '#6ee750', '#013357', '#b052ff', '#8f0a3e'],
      ['#ff6200', '#3b4400', '#0578ff', '#580e98', '#ff4d8b'],
      ['#a6360d', '#6ee750', '#013357', '#b052ff', '#8f0a3e'],
      ['#ff6200', '#3b4400', '#0578ff', '#580e98', '#ff4d8b'],
      ['#a6360d', '#6ee750', '#013357', '#b052ff', '#8f0a3e']
    ];
    var cbRects = '';
    for (var r = 0; r < 5; r++) {
      for (var c = 0; c < 5; c++) {
        cbRects += '<rect x="' + (c * 20) + '" y="' + (r * 20) + '" width="20" height="20" fill="' + checkerboardColors[r][c] + '"/>';
      }
    }

    var tileDefs = [
      {
        name: 'blue-cross',
        rotateOnAction: true,
        svg: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#0578ff"/><g fill="#000"><circle cx="28" cy="28" r="19"/><circle cx="72" cy="28" r="19"/><circle cx="28" cy="72" r="19"/><circle cx="72" cy="72" r="19"/><rect x="24" y="24" width="52" height="52" rx="14"/></g><circle cx="50" cy="50" r="14" fill="#0578ff"/></svg>'
      },
      {
        name: 'green-trio',
        rotateOnAction: false,
        svg: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#6ee750"/><g fill="#000"><circle cx="50" cy="31" r="17"/><circle cx="31" cy="67" r="17"/><circle cx="69" cy="67" r="17"/></g></svg>'
      },
      {
        name: 'pink-dot',
        rotateOnAction: false,
        svg: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ff4d8b"/><circle cx="50" cy="50" r="26" fill="#000"/></svg>'
      },
      {
        name: 'pixel-grid',
        isRainbow: true,
        rotateOnAction: true,
        svg: '<svg viewBox="0 0 100 100" shape-rendering="crispEdges">' + cbRects + '</svg>'
      },
      {
        name: 'orange-arc',
        rotateOnAction: true,
        svg: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#ff6200"/><path d="M28 76 A48 48 0 0 1 76 28" fill="none" stroke="#000" stroke-width="18" stroke-linecap="butt"/></svg>'
      },
      {
        name: 'violet-dumbbell',
        rotateOnAction: true,
        svg: '<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#b052ff"/><g fill="#000" transform="rotate(45 50 50)"><circle cx="24" cy="50" r="18"/><circle cx="76" cy="50" r="18"/><rect x="24" y="39" width="52" height="22"/></g></svg>'
      }
    ];

    var tiles = [];
    var rainbowTile = null;
    var bubbleEl = document.createElement('div');
    bubbleEl.className = 'tile-bubble mono';
    bubbleEl.setAttribute('aria-hidden', 'true');
    bubbleEl.textContent = 'Thank you!';
    track.appendChild(bubbleEl);
    var bubbleVisible = false;
    var trackWidth = track.clientWidth || 320;
    var isDesktop = window.innerWidth >= 1024;
    var tileSize = isDesktop ? 28 : 22;
    var cornerPad = Math.ceil(tileSize * 0.21) + 1; /* 45deg square corner protrusion */
    var MIN_SPEED = isDesktop ? 56 : 38;
    var MAX_CRUISE = isDesktop ? 102 : 66;
    var JUMP_LEAD = isDesktop ? 44 : 32;
    var LEAP_CLEAR = isDesktop ? 14 : 8;
    var DEFAULT_G = isDesktop ? 980 : 860;
    var JUMP_PROB = 0.50;
    var lastPairChoice = {};

    /* Stack showtime state machine: 'intro' | 'free' | 'gather' | 'crown' | 'hold' | 'scatter' */
    var mode = 'intro';
    var introStarted = false;
    var introTimer = 0;
    var modeTimer = 0;
    var nextStackIn = 6.5;   /* First rainbow-on-top stack ~6.5s after free play begins */
    var STACK_INTERVAL = 18;
    var stackSlots = {};     /* Cached slot plan during current stack sequence */
    var stackSide = 1;       /* Side from which rainbow tile leaps in (+1 right / -1 left) */

    function updateMetrics() {
      var prevMax = Math.max(1, trackWidth - tileSize);
      trackWidth = track.clientWidth || 320;
      isDesktop = window.innerWidth >= 1024;
      tileSize = isDesktop ? 28 : 22;
      cornerPad = Math.ceil(tileSize * 0.21) + 1;
      MIN_SPEED = isDesktop ? 56 : 38;
      MAX_CRUISE = isDesktop ? 102 : 66;
      JUMP_LEAD = isDesktop ? 44 : 32;
      LEAP_CLEAR = isDesktop ? 14 : 8;
      DEFAULT_G = isDesktop ? 980 : 860;
      var newMax = Math.max(0, trackWidth - tileSize);
      if (mode === 'free' || mode === 'intro') {
        var ratio = newMax / prevMax;
        for (var i = 0; i < tiles.length; i++) {
          tiles[i].x = Math.min(newMax, Math.max(0, tiles[i].x * ratio));
        }
        if (mode === 'free') separateGrounded(newMax);
      } else {
        assignStackTargets();
      }
    }

    function clamp(v, lo, hi) {
      return v < lo ? lo : (v > hi ? hi : v);
    }

    function easeOutCubic(p) {
      return 1 - Math.pow(1 - p, 3);
    }

    function easeInOutCubic(p) {
      return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    }

    function hasAdjacentGrounded(tile, side) {
      for (var i = 0; i < tiles.length; i++) {
        var o = tiles[i];
        if (o === tile || o.airborne) continue;
        if (side < 0 && o.x < tile.x && tile.x - (o.x + tileSize) < 4) return true;
        if (side > 0 && o.x > tile.x && o.x - (tile.x + tileSize) < 4) return true;
      }
      return false;
    }

    function triggerSquash(tile, sx, sy, origin, dur) {
      var maxPos = Math.max(0, trackWidth - tileSize);
      /* Prevent horizontal widening from poking into a wall or adjacent tile */
      if (sx > 1) {
        var nearL = tile.x < 4 || hasAdjacentGrounded(tile, -1);
        var nearR = tile.x > maxPos - 4 || hasAdjacentGrounded(tile, 1);
        if (nearL && nearR) {
          sx = 1;
        } else if (nearL) {
          origin = 'left bottom';
          sx = Math.min(sx, 1.04);
        } else if (nearR) {
          origin = 'right bottom';
          sx = Math.min(sx, 1.04);
        }
      }
      tile.sx = sx;
      tile.sy = sy;
      tile.origin = origin;
      tile.el.style.transformOrigin = origin;
      tile.squashTime = dur || 0.14;
      tile.squashElapsed = 0;
    }

    function startLeap(tile, peakHeight, gravity, spinDir, anticipation) {
      var maxPos = Math.max(0, trackWidth - tileSize);
      var nearWall = tile.x < cornerPad + 2 || tile.x > maxPos - cornerPad - 2;
      tile.crouchTimer = anticipation || 0;
      tile.pendingLeap = {
        vy: -Math.sqrt(2 * gravity * peakHeight),
        g: gravity,
        spinDir: nearWall ? 0 : spinDir,
        peakHeight: peakHeight
      };
      if (tile.crouchTimer > 0) {
        triggerSquash(tile, 1.0, 0.86, 'center bottom', tile.crouchTimer + 0.04);
      } else {
        executePendingLeap(tile);
      }
    }

    function executePendingLeap(tile) {
      var p = tile.pendingLeap;
      if (!p) return;
      tile.pendingLeap = null;
      tile.vy = p.vy;
      tile.g = p.g;
      tile.y = -0.5;
      tile.airborne = true;
      tile.spinStart = tile.rot;
      tile.spinTarget = (tile.rotateOnAction && p.spinDir !== 0)
        ? tile.rot + (p.spinDir > 0 ? 90 : -90)
        : tile.rot;
      tile.airTime = 0;
      tile.expectedAirTime = Math.max(0.24, (2 * Math.abs(p.vy)) / p.g);
      triggerSquash(tile, 0.9, 1.12, 'center bottom', 0.18);
    }

    function separateGrounded(maxPos) {
      var grounded = [];
      for (var i = 0; i < tiles.length; i++) {
        if (!tiles[i].airborne && Math.abs(tiles[i].y) < 1) {
          grounded.push(tiles[i]);
        }
      }
      grounded.sort(function (a, b) { return a.x - b.x; });
      if (!grounded.length) return;
      if (grounded[0].x < 0) grounded[0].x = 0;
      for (var j = 1; j < grounded.length; j++) {
        var minX = grounded[j - 1].x + tileSize;
        if (grounded[j].x < minX) grounded[j].x = minX;
      }
      var lastIdx = grounded.length - 1;
      if (grounded[lastIdx].x > maxPos) grounded[lastIdx].x = maxPos;
      for (var k = lastIdx - 1; k >= 0; k--) {
        var maxX = grounded[k + 1].x - tileSize;
        if (grounded[k].x > maxX) grounded[k].x = maxX;
      }
      if (grounded[0].x < 0) grounded[0].x = 0;
    }

    /* Prevent two airborne tiles from clipping into each other mid-flight */
    function separateAirborne(maxPos) {
      for (var i = 0; i < tiles.length; i++) {
        for (var j = i + 1; j < tiles.length; j++) {
          var a = tiles[i];
          var b = tiles[j];
          if (!a.airborne || !b.airborne) continue;
          if (mode === 'intro' && (!a.introActive || !b.introActive)) continue;
          var dx = b.x - a.x;
          var dy = b.y - a.y;
          var minSep = tileSize + cornerPad * 0.5;
          if (Math.abs(dx) < minSep && Math.abs(dy) < minSep) {
            var push = (minSep - Math.abs(dx)) * 0.5;
            if (dx >= 0) {
              a.x = clamp(a.x - push, 0, maxPos);
              b.x = clamp(b.x + push, 0, maxPos);
            } else {
              a.x = clamp(a.x + push, 0, maxPos);
              b.x = clamp(b.x - push, 0, maxPos);
            }
          }
        }
      }
    }

    /* Compute 3-2-1 pyramid slot coordinates centered cleanly on track */
    function getPyramidCoords() {
      var S = tileSize;
      var cx = trackWidth * 0.5;
      var baseL = cx - S * 1.5;
      var baseC = cx - S * 0.5;
      var baseR = cx + S * 0.5;
      var midL = cx - S;
      var midR = cx;
      var topX = cx - S * 0.5;
      var parkRight = Math.min(trackWidth - S - 6, baseR + S * 2.2);
      var parkLeft = Math.max(6, baseL - S * 2.2);
      return {
        base: [
          { x: baseL, y: 0 },
          { x: baseC, y: 0 },
          { x: baseR, y: 0 }
        ],
        mid: [
          { x: midL, y: -S },
          { x: midR, y: -S }
        ],
        top: { x: topX, y: -S * 2 },
        parkX: stackSide > 0 ? parkRight : parkLeft
      };
    }

    function assignStackTargets() {
      var coords = getPyramidCoords();
      if (!stackSlots.base || !stackSlots.mid) return;
      for (var i = 0; i < stackSlots.base.length; i++) {
        stackSlots.base[i].tx = coords.base[i].x;
        stackSlots.base[i].ty = coords.base[i].y;
      }
      for (var j = 0; j < stackSlots.mid.length; j++) {
        stackSlots.mid[j].tx = coords.mid[j].x;
        stackSlots.mid[j].ty = coords.mid[j].y;
      }
      if (rainbowTile) {
        if (mode === 'gather') {
          rainbowTile.tx = coords.parkX;
          rainbowTile.ty = 0;
        } else if (mode === 'scatter') {
          assignScatterTargets();
          return;
        } else {
          rainbowTile.tx = coords.top.x;
          rainbowTile.ty = coords.top.y;
        }
      }
    }

    function startStackSequence() {
      mode = 'gather';
      modeTimer = 0;
      stackSide = rainbowTile.x >= trackWidth * 0.5 ? 1 : -1;

      var others = [];
      for (var i = 0; i < tiles.length; i++) {
        var t = tiles[i];
        t.pendingLeap = null;
        t.crouchTimer = 0;
        t.airborne = false;
        t.vy = 0;
        t.sx = 1;
        t.sy = 1;
        t.squashTime = 0;
        t.startX = t.x;
        t.startY = t.y;
        t.startRot = t.rot;
        t.targetRot = Math.round(t.rot / 90) * 90;
        if (!t.isRainbow) others.push(t);
      }

      /* Sort non-rainbow tiles left-to-right so base never crosses mid */
      others.sort(function (a, b) { return a.x - b.x; });
      stackSlots = {
        base: [others[0], others[2], others[4]],
        mid: [others[1], others[3]]
      };
      assignStackTargets();
    }

    function assignScatterTargets() {
      var S = tileSize;
      var pad = isDesktop ? 24 : 8;
      var maxPos = Math.max(0, trackWidth - S);
      var usable = Math.max(0, maxPos - pad * 2);
      var step = usable / 5;
      var baseArr = stackSlots.base || [];
      var midArr = stackSlots.mid || [];
      var slots = [pad, pad + step, pad + step * 2, pad + step * 3, pad + step * 4, pad + step * 5];
      if (midArr.length === 2 && baseArr.length === 3 && rainbowTile) {
        midArr[0].tx = slots[0];
        baseArr[0].tx = slots[1];
        if (stackSide > 0) {
          baseArr[1].tx = slots[2];
          rainbowTile.tx = slots[3];
        } else {
          rainbowTile.tx = slots[2];
          baseArr[1].tx = slots[3];
        }
        baseArr[2].tx = slots[4];
        midArr[1].tx = slots[5];
      }
    }

    function startScatter() {
      mode = 'scatter';
      modeTimer = 0;
      var spreadDir = stackSide > 0 ? -1 : 1;

      for (var i = 0; i < tiles.length; i++) {
        var t = tiles[i];
        t.startX = t.x;
        t.startY = t.y;
        t.startRot = t.rot;
        t.targetRot = Math.round(t.rot / 90) * 90;
        t.sx = 1;
        t.sy = 1;
        t.squashTime = 0;
        t.airborne = false;
        t.vy = 0;
      }

      if (rainbowTile) {
        rainbowTile.targetRot = rainbowTile.startRot + spreadDir * 180;
      }
      assignScatterTargets();
    }

    function updateStack(dt) {
      modeTimer += dt;
      var coords = getPyramidCoords();
      var S = tileSize;

      if (mode === 'gather') {
        var dur = 1.15;
        var p = clamp(modeTimer / dur, 0, 1);
        var e = easeInOutCubic(p);

        /* Base row glides strictly flush on the ground */
        for (var i = 0; i < stackSlots.base.length; i++) {
          var bt = stackSlots.base[i];
          bt.x = bt.startX + (bt.tx - bt.startX) * e;
          bt.y = bt.startY * (1 - e);
          bt.rot = bt.startRot + (bt.targetRot - bt.startRot) * e;
        }

        /* Middle 2 arc cleanly above the base and settle squarely onto -S */
        for (var j = 0; j < stackSlots.mid.length; j++) {
          var mt = stackSlots.mid[j];
          var mp = clamp((modeTimer - 0.14) / (dur - 0.14), 0, 1);
          var me = easeInOutCubic(mp);
          mt.x = mt.startX + (mt.tx - mt.startX) * me;
          mt.y = mt.startY * (1 - me) + (-S) * me - Math.sin(Math.PI * mp) * (isDesktop ? 22 : 16);
          mt.rot = mt.startRot + (mt.targetRot - mt.startRot) * me;
          mt.airborne = mp < 1;
        }

        /* Rainbow box parks out to the side in a clear high arc if it crosses center */
        var rb = rainbowTile;
        rb.x = rb.startX + (coords.parkX - rb.startX) * e;
        var crossCenter = Math.abs(rb.startX - coords.top.x) < S * 2.5 || (rb.startX < coords.top.x && coords.parkX > coords.top.x) || (rb.startX > coords.top.x && coords.parkX < coords.top.x);
        var parkArc = crossCenter ? Math.sin(Math.PI * p) * (S * 2.2) : Math.sin(Math.PI * p) * (isDesktop ? 16 : 12);
        rb.y = rb.startY * (1 - e) - parkArc;
        rb.rot = rb.startRot + (rb.targetRot - rb.startRot) * e;
        rb.airborne = p < 1;

        if (p >= 1) {
          for (var z = 0; z < tiles.length; z++) {
            tiles[z].rot = Math.round(tiles[z].targetRot / 90) * 90;
            tiles[z].airborne = false;
          }
          rb.startX = rb.x;
          rb.startY = 0;
          rb.startRot = rb.rot;
          rb.airborne = true;
          mode = 'crown';
          modeTimer = 0;
          triggerSquash(rb, 1.08, 0.88, 'center bottom', 0.12);
        }
        return;
      }

      if (mode === 'crown') {
        var cDur = 0.78;
        var crouchEnd = 0.12;
        var rb = rainbowTile;
        if (modeTimer <= crouchEnd) {
          /* Brief proud crouch before launching to the top of everyone! */
          rb.airborne = false;
          rb.y = 0;
          return;
        }
        var fp = clamp((modeTimer - crouchEnd) / (cDur - crouchEnd), 0, 1);
        var fe = easeOutCubic(fp);
        var peakExtra = isDesktop ? 22 : 16;
        rb.airborne = true;
        rb.x = rb.startX + (coords.top.x - rb.startX) * fp;
        /* Smooth parabolic flight from y=0 up past peak and down squarely onto y = -2*S */
        rb.y = -2 * S * (fp * (2 - fp)) - Math.sin(Math.PI * fp) * peakExtra;
        /* Clean 360-degree celebratory flip onto the crown */
        var dir = coords.top.x >= rb.startX ? 1 : -1;
        rb.rot = rb.startRot + dir * 360 * fe;

        if (fp >= 1) {
          rb.x = coords.top.x;
          rb.y = coords.top.y;
          rb.rot = Math.round(rb.startRot / 90) * 90;
          rb.airborne = true;
          triggerSquash(rb, 1.08, 0.90, 'center bottom', 0.15);
          /* Gentle ripple squash on the 2 supporting tiles */
          triggerSquash(stackSlots.mid[0], 1.0, 0.94, 'center bottom', 0.12);
          triggerSquash(stackSlots.mid[1], 1.0, 0.94, 'center bottom', 0.12);
          mode = 'hold';
          modeTimer = 0;
        }
        return;
      }

      if (mode === 'hold') {
        /* Lock pyramid pixel-flush with zero gaps or overlap; rainbow crown does 1 happy mini-hop */
        assignStackTargets();
        for (var h = 0; h < stackSlots.base.length; h++) {
          stackSlots.base[h].x = stackSlots.base[h].tx;
          stackSlots.base[h].y = 0;
        }
        for (var hm = 0; hm < stackSlots.mid.length; hm++) {
          stackSlots.mid[hm].x = stackSlots.mid[hm].tx;
          stackSlots.mid[hm].y = -S;
        }
        rainbowTile.x = coords.top.x;
        var hopT = (modeTimer - 0.55) / 0.36;
        var crownHop = (hopT > 0 && hopT < 1) ? Math.sin(Math.PI * hopT) * (isDesktop ? 10 : 7) : 0;
        rainbowTile.y = coords.top.y - crownHop;

        /* Show crisp "Thank you!" speech bubble to the right of the rainbow tile */
        var showNow = modeTimer >= 0.14 && modeTimer < 2.25;
        if (showNow !== bubbleVisible) {
          bubbleVisible = showNow;
          bubbleEl.classList.toggle('is-visible', showNow);
        }
        bubbleEl.style.left = Math.round(coords.top.x + S + 10) + 'px';
        bubbleEl.style.bottom = Math.round(S * 2 + crownHop + (S - 21) * 0.5) + 'px';

        if (modeTimer >= 2.45) {
          if (bubbleVisible) {
            bubbleVisible = false;
            bubbleEl.classList.remove('is-visible');
          }
          startScatter();
        }
        return;
      }

      if (mode === 'scatter') {
        var sDur = 0.78;
        var sp = clamp(modeTimer / sDur, 0, 1);
        var se = easeOutCubic(sp);
        var maxPos = Math.max(0, trackWidth - S);

        /* Base row smoothly slides outward into spaced ground slots (zero crossings) */
        for (var b = 0; b < stackSlots.base.length; b++) {
          var bs = stackSlots.base[b];
          bs.x = clamp(bs.startX + (bs.tx - bs.startX) * se, 0, maxPos);
          bs.y = 0;
          bs.rot = bs.startRot + (bs.targetRot - bs.startRot) * se;
          bs.airborne = false;
        }

        /* Middle 2 arc cleanly over the base tiles out to left & right ends */
        for (var m = 0; m < stackSlots.mid.length; m++) {
          var ms = stackSlots.mid[m];
          var arcH = isDesktop ? 24 : 18;
          ms.x = clamp(ms.startX + (ms.tx - ms.startX) * se, 0, maxPos);
          ms.y = ms.startY * (1 - se) - Math.sin(Math.PI * sp) * arcH;
          ms.rot = ms.startRot + (ms.targetRot - ms.startRot) * se;
          ms.airborne = sp < 1;
        }

        /* Rainbow box stays elevated until middle tiles clear, then sweeps cleanly down */
        if (rainbowTile) {
          var rbArc = isDesktop ? 14 : 10;
          rainbowTile.x = clamp(rainbowTile.startX + (rainbowTile.tx - rainbowTile.startX) * se, 0, maxPos);
          rainbowTile.y = rainbowTile.startY * (1 - sp * sp) - Math.sin(Math.PI * sp) * rbArc;
          rainbowTile.rot = rainbowTile.startRot + (rainbowTile.targetRot - rainbowTile.startRot) * se;
          rainbowTile.airborne = sp < 1;
        }

        if (sp >= 1) {
          var resumeVs = isDesktop ? [76, -64, 88, -72, 62, -84] : [48, -40, 56, -46, 38, -52];
          for (var rIdx = 0; rIdx < tiles.length; rIdx++) {
            var rt = tiles[rIdx];
            rt.x = clamp(rt.tx, 0, maxPos);
            rt.y = 0;
            rt.vy = 0;
            rt.g = DEFAULT_G;
            rt.airborne = false;
            rt.bouncesLeft = 1;
            rt.rot = Math.round(rt.targetRot / 90) * 90;
            rt.vx = resumeVs[rIdx % resumeVs.length];
            triggerSquash(rt, 1.05, 0.94, 'center bottom', 0.12);
          }
          separateGrounded(maxPos);
          mode = 'free';
          modeTimer = 0;
          nextStackIn = STACK_INTERVAL;
          lastPairChoice = {};
        }
      }
    }

    function render() {
      for (var i = 0; i < tiles.length; i++) {
        var t = tiles[i];
        t.el.style.opacity = t.alpha.toFixed(3);
        t.el.style.transform =
          'translate3d(' + t.x.toFixed(2) + 'px,' + t.y.toFixed(2) + 'px,0) scale(' + t.sx.toFixed(3) + ',' + t.sy.toFixed(3) + ')';
        var zBase = t.isRainbow && mode !== 'free' ? 30 : 10;
        t.el.style.zIndex = String(t.airborne || t.y < -1 ? zBase + Math.round(-t.y) : 1);
        t.svgEl.style.transform = 'rotate(' + t.rot.toFixed(2) + 'deg)';

        /* Contact shadow stays hidden while tumbling high above, fades in near footer rule */
        var lift = Math.max(0, -t.y);
        var showShadow = mode === 'free'
          ? lift > 0.5
          : (mode === 'intro'
            ? (t.alpha > 0.05 && lift > 0.5 && lift < 160)
            : (t.isRainbow && (mode === 'crown' || mode === 'gather') && lift > 0.5));
        var shadowAlpha = showShadow
          ? (mode === 'intro'
            ? Math.max(0, (0.24 - lift * 0.0015) * t.alpha)
            : Math.max(0.05, (0.24 - lift * 0.0032) * t.alpha))
          : 0;
        var shadowScale = Math.max(0.42, 1 - lift * 0.008);
        t.shadowEl.style.opacity = shadowAlpha.toFixed(3);
        t.shadowEl.style.transform =
          'translate3d(' + t.x.toFixed(2) + 'px,0,0) scaleX(' + shadowScale.toFixed(3) + ')';
      }
    }

    var startVelocities = isDesktop ? [82, -68, 94, -76, 66, -88] : [54, -44, 62, -50, 42, -58];
    var maxInit = Math.max(tileSize * tileDefs.length, trackWidth - tileSize);
    var spacing = maxInit / tileDefs.length;
    var dropHeight = 960;
    var introHoldAfterSettle = 0.5;
    var introSettleTimer = 0;
    var introHeightsReady = false;
    var introLedges = [];

    function triggerElementBump(el) {
      if (!el || el.classList.contains('tile-bump')) return;
      el.classList.add('tile-bump');
      setTimeout(function () {
        el.classList.remove('tile-bump');
      }, 210);
    }

    function prepareTopDrop() {
      if (introHeightsReady) return;
      introHeightsReady = true;
      var trackRect = track.getBoundingClientRect();
      var groundY = trackRect.bottom;
      var originX = trackRect.left;
      var maxPos = Math.max(0, trackWidth - tileSize);
      dropHeight = clamp(Math.round(groundY + tileSize + 40), window.innerHeight + tileSize + 24, 1360);

      /* Collect real UI element tops in track-local coordinates (y = 0 at footer rule) */
      var selectors = [
        '.headline',
        '.meta',
        '.btn-primary',
        '.btn-secondary',
        '#heading-resources',
        '#heading-socials',
        '.link-row'
      ];
      introLedges = [];
      for (var s = 0; s < selectors.length; s++) {
        var found = document.querySelectorAll(selectors[s]);
        for (var f = 0; f < found.length; f++) {
          var el = found[f];
          var r = el.getBoundingClientRect();
          if (r.width < 32 || r.height < 8) continue;
          var topLocal = r.top - groundY;
          if (topLocal < -dropHeight + tileSize || topLocal > -tileSize * 1.8) continue;
          introLedges.push({
            el: el,
            left: r.left - originX,
            right: r.right - originX,
            top: topLocal,
            isButton: el.classList.contains('btn') || el.classList.contains('link-row')
          });
        }
      }

      /* Aim spawn X directly over hero headline/buttons & index rows while keeping tiles spaced apart */
      var aimSelectors = ['.headline', '.btn-primary', '.btn-secondary', '.link-row-lg', '#heading-socials', '#email-copy-btn'];
      var aimFracs = [0.22, 0.5, 0.5, 0.5, 0.8, 0.5];
      for (var k = 0; k < tiles.length; k++) {
        var t = tiles[k];
        t.y = -dropHeight;
        t.ledgeHits = 0;
        t.hitLedges = {};
        t.stumblingOff = false;
        var aimEl = document.querySelector(aimSelectors[k % aimSelectors.length]);
        if (aimEl) {
          var ar = aimEl.getBoundingClientRect();
          if (ar.width >= 32) {
            var targetX = (ar.left - originX) + ar.width * aimFracs[k % aimFracs.length] - tileSize * 0.5;
            t.x = clamp(targetX + (Math.random() - 0.5) * 14, 0, maxPos);
          }
        }
      }
      /* Ensure initial spawn lanes never start directly on top of each other */
      var spawnOrder = tiles.slice().sort(function (a, b) { return a.x - b.x; });
      var minStartGap = tileSize + 8;
      if (spawnOrder[0].x < 0) spawnOrder[0].x = 0;
      for (var so = 1; so < spawnOrder.length; so++) {
        if (spawnOrder[so].x < spawnOrder[so - 1].x + minStartGap) {
          spawnOrder[so].x = spawnOrder[so - 1].x + minStartGap;
        }
      }
      var lastSo = spawnOrder.length - 1;
      if (spawnOrder[lastSo].x > maxPos) spawnOrder[lastSo].x = maxPos;
      for (var sb = lastSo - 1; sb >= 0; sb--) {
        if (spawnOrder[sb].x > spawnOrder[sb + 1].x - minStartGap) {
          spawnOrder[sb].x = spawnOrder[sb + 1].x - minStartGap;
        }
      }
      if (spawnOrder[0].x < 0) spawnOrder[0].x = 0;
    }

    /* Shuffle drop order so each reload lands in a playful staggered rhythm */
    var dropOrder = [0, 1, 2, 3, 4, 5];
    for (var sh = dropOrder.length - 1; sh > 0; sh--) {
      var pick = Math.floor(Math.random() * (sh + 1));
      var tmpIdx = dropOrder[sh];
      dropOrder[sh] = dropOrder[pick];
      dropOrder[pick] = tmpIdx;
    }

    for (var i = 0; i < tileDefs.length; i++) {
      var def = tileDefs[i];

      var shadowEl = document.createElement('div');
      shadowEl.className = 'tile-shadow';
      track.appendChild(shadowEl);

      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'card-tile';
      el.tabIndex = -1;
      el.innerHTML = def.svg;
      track.appendChild(el);

      var orderPos = dropOrder.indexOf(i);
      var tile = {
        idx: i,
        name: def.name,
        isRainbow: Boolean(def.isRainbow),
        el: el,
        svgEl: el.firstChild,
        shadowEl: shadowEl,
        x: clamp(i * spacing + 4, 0, Math.max(0, trackWidth - tileSize)),
        y: -dropHeight,
        vx: startVelocities[i % startVelocities.length],
        vy: 0,
        g: DEFAULT_G * 1.32,
        airborne: true,
        alpha: 0,
        rot: (i % 2 === 0 ? -1 : 1) * (24 + (i % 3) * 14),
        introSpinVel: (i % 2 === 0 ? 1 : -1) * (260 + (i % 3) * 75),
        introStumbleVx: (i % 2 === 0 ? 1 : -1) * (isDesktop ? 40 + (i % 3) * 14 : 26 + (i % 3) * 10),
        introDelay: 0.06 + orderPos * 0.16,
        introActive: false,
        introSettled: false,
        introBouncesLeft: 2,
        ledgeHits: 0,
        hitLedges: {},
        stumblingOff: false,
        spinStart: 0,
        spinTarget: 0,
        airTime: 0,
        expectedAirTime: 0.4,
        rotateOnAction: def.rotateOnAction,
        sx: 1,
        sy: 1,
        origin: 'center bottom',
        squashTime: 0,
        squashElapsed: 0,
        crouchTimer: 0,
        pendingLeap: null,
        cooldown: 0,
        bouncesLeft: 1,
        tx: 0,
        ty: 0,
        startX: 0,
        startY: 0,
        startRot: 0,
        targetRot: 0
      };
      tiles.push(tile);
      if (tile.isRainbow) rainbowTile = tile;

      (function (item) {
        item.el.addEventListener('click', function () {
          if (mode === 'hold') {
            if (bubbleVisible) {
              bubbleVisible = false;
              bubbleEl.classList.remove('is-visible');
            }
            startScatter();
            return;
          }
          if (mode !== 'free') return;
          var sign = item.vx >= 0 ? 1 : -1;
          item.vx = sign * Math.min(185, Math.abs(item.vx) + 75);
          item.bouncesLeft = 1;
          startLeap(item, tileSize + cornerPad + LEAP_CLEAR, DEFAULT_G, sign, 0.045);
        });
      })(tile);
    }

    function updateIntro(dt) {
      if (!introStarted) return;
      prepareTopDrop();
      introTimer += dt;
      var allSettled = true;
      var maxPos = Math.max(0, trackWidth - tileSize);

      for (var i = 0; i < tiles.length; i++) {
        var t = tiles[i];
        if (t.introSettled) continue;
        allSettled = false;

        if (introTimer < t.introDelay) continue;
        if (!t.introActive) {
          t.introActive = true;
          t.alpha = 1;
          t.vy = isDesktop ? 140 : 110;
          t.g = DEFAULT_G * 1.32;
        }

        var prevY = t.y;
        t.vy += t.g * dt;
        t.y += t.vy * dt;

        /* Playful tumble across the full-page drop, then straighten upright before resting */
        if (t.introBouncesLeft === 2) {
          t.rot += t.introSpinVel * dt;
          var driftScale = t.stumblingOff ? 1.0 : 0.18;
          t.x = clamp(t.x + t.introStumbleVx * driftScale * dt, 0, maxPos);

          /* Swept collision against real UI element ledges (headline, meta, buttons, links, headers) */
          if (t.vy > 0 && t.ledgeHits < 3 && introTimer < 5.4) {
            var cx = t.x + tileSize * 0.5;
            for (var lIdx = 0; lIdx < introLedges.length; lIdx++) {
              if (t.hitLedges[lIdx]) continue;
              var L = introLedges[lIdx];
              if (cx >= L.left - 4 && cx <= L.right + 4 && prevY <= L.top + 3 && t.y >= L.top) {
                t.y = L.top;
                t.hitLedges[lIdx] = true;
                t.ledgeHits++;
                t.stumblingOff = true;
                var midX = (L.left + L.right) * 0.5;
                var dir = cx < midX ? -1 : 1;
                if (t.x < 16) dir = 1;
                else if (t.x > maxPos - 16) dir = -1;
                t.vy = -Math.min(isDesktop ? 255 : 210, Math.max(150, Math.abs(t.vy) * 0.42));
                t.introStumbleVx = dir * (isDesktop ? (L.isButton ? 102 : 76) : 64);
                t.introSpinVel = dir * (290 + (i % 3) * 65);
                triggerSquash(t, 1.18, 0.78, 'center bottom', 0.13);
                triggerElementBump(L.el);
                break;
              }
            }
          }
        } else {
          t.rot += (0 - t.rot) * Math.min(1, dt * 11);
          t.x = clamp(t.x + t.introStumbleVx * dt, 0, maxPos);
          t.introStumbleVx *= Math.pow(0.18, dt);
        }

        if (t.y >= 0) {
          t.y = 0;
          t.alpha = 1;
          var anchor = t.x < 4 ? 'left bottom' : (t.x > maxPos - 4 ? 'right bottom' : 'center bottom');

          if (t.introBouncesLeft === 2) {
            t.introBouncesLeft = 1;
            t.vy = -Math.min(isDesktop ? 420 : 340, Math.abs(t.vy) * 0.36);
            t.rot = t.introSpinVel > 0 ? 22 : -22;
            triggerSquash(t, 1.18, 0.80, anchor, 0.14);
          } else if (t.introBouncesLeft === 1 && Math.abs(t.vy) > 65) {
            t.introBouncesLeft = 0;
            t.vy = -Math.min(isDesktop ? 210 : 165, Math.abs(t.vy) * 0.42);
            t.introStumbleVx *= 0.45;
            t.rot = t.rot * 0.35;
            triggerSquash(t, 1.09, 0.90, anchor, 0.12);
          } else {
            t.vy = 0;
            t.g = DEFAULT_G;
            t.rot = 0;
            t.airborne = false;
            t.introSettled = true;
            triggerSquash(t, 1.04, 0.96, anchor, 0.09);
          }
        }
      }

      /* Prevent falling/bouncing tiles from landing on or overlapping settled tiles */
      var minTileGap = trackWidth > (tileSize + 6) * tiles.length ? tileSize + 4 : tileSize;
      for (var p = 0; p < tiles.length; p++) {
        var falling = tiles[p];
        if (!falling.introActive || falling.introSettled) continue;
        if (falling.y < -tileSize * 2.5) continue;
        for (var q = 0; q < tiles.length; q++) {
          if (p === q) continue;
          var other = tiles[q];
          if (!other.introSettled) continue;
          if (Math.abs(falling.y - other.y) < tileSize && Math.abs(falling.x - other.x) < minTileGap) {
            var pushDir = falling.x >= other.x ? 1 : -1;
            if (other.x < 8) pushDir = 1;
            else if (other.x > maxPos - 8) pushDir = -1;
            var newX = other.x + pushDir * minTileGap;
            if (newX < 0 || newX > maxPos) {
              pushDir = -pushDir;
              newX = other.x + pushDir * minTileGap;
            }
            falling.x = clamp(newX, 0, maxPos);
            falling.introStumbleVx = pushDir * (isDesktop ? 86 : 58);
          }
        }
      }

      /* Keep active airborne and grounded tiles separated every single frame during intro */
      separateAirborne(maxPos);
      separateGrounded(maxPos);

      if (allSettled) {
        /* Guarantee clean visible breathing gap between settled tiles before resuming free play */
        var settledOrder = tiles.slice().sort(function (a, b) { return a.x - b.x; });
        var settleGap = trackWidth > (tileSize + 8) * tiles.length ? tileSize + 6 : tileSize;
        if (settledOrder[0].x < 0) settledOrder[0].x = 0;
        for (var sg = 1; sg < settledOrder.length; sg++) {
          if (settledOrder[sg].x < settledOrder[sg - 1].x + settleGap) {
            settledOrder[sg].x = settledOrder[sg - 1].x + settleGap;
          }
        }
        var lastSg = settledOrder.length - 1;
        if (settledOrder[lastSg].x > maxPos) settledOrder[lastSg].x = maxPos;
        for (var sr = lastSg - 1; sr >= 0; sr--) {
          if (settledOrder[sr].x > settledOrder[sr + 1].x - settleGap) {
            settledOrder[sr].x = settledOrder[sr + 1].x - settleGap;
          }
        }
        if (settledOrder[0].x < 0) settledOrder[0].x = 0;

        introSettleTimer += dt;
        if (introSettleTimer >= introHoldAfterSettle) {
          mode = 'free';
          modeTimer = 0;
          nextStackIn = 6.5;
        }
      }
    }

    render();

    /* Start the top-of-page stumbling drop on every load right after layout settles */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        introStarted = true;
      });
    });

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(function () {
        updateMetrics();
        render();
      }).observe(track);
    }

    window.addEventListener('resize', function () {
      updateMetrics();
      render();
    });

    var last = performance.now();
    function step(now) {
      var dt = Math.min(0.033, Math.max(0, (now - last) / 1000));
      last = now;
      var liveWidth = track.clientWidth;
      var liveDesktop = window.innerWidth >= 1024;
      if (liveWidth && (liveWidth !== trackWidth || liveDesktop !== isDesktop)) {
        updateMetrics();
      }
      var maxPos = Math.max(0, trackWidth - tileSize);

      /* Smooth squash/stretch recovery in all modes */
      for (var sq = 0; sq < tiles.length; sq++) {
        var st = tiles[sq];
        if (st.squashTime > 0) {
          st.squashElapsed += dt;
          var sp = clamp(st.squashElapsed / st.squashTime, 0, 1);
          if (sp >= 1) {
            st.sx = 1;
            st.sy = 1;
            st.squashTime = 0;
          } else {
            var se = easeOutCubic(sp);
            st.sx += (1 - st.sx) * Math.min(1, se * 0.45 + dt * 14);
            st.sy += (1 - st.sy) * Math.min(1, se * 0.45 + dt * 14);
          }
        }
      }

      /* Intro staggered drop OR choreographed rainbow-on-top stack mode */
      if (mode === 'intro') {
        updateIntro(dt);
        render();
        requestAnimationFrame(step);
        return;
      }

      if (mode !== 'free') {
        updateStack(dt);
        render();
        requestAnimationFrame(step);
        return;
      }

      /* Trigger periodic stack showtime once no tile is mid-leap */
      nextStackIn -= dt;
      if (nextStackIn <= 0) {
        var anyAir = false;
        for (var ca = 0; ca < tiles.length; ca++) {
          if (tiles[ca].airborne || tiles[ca].pendingLeap) {
            anyAir = true;
            break;
          }
        }
        if (!anyAir && rainbowTile && trackWidth >= tileSize * 7) {
          startStackSequence();
          render();
          requestAnimationFrame(step);
          return;
        }
      }

      /* Clean old pair decisions */
      for (var key in lastPairChoice) {
        lastPairChoice[key] -= dt;
        if (lastPairChoice[key] <= 0) delete lastPairChoice[key];
      }

      /* 1. Anticipation, velocity regulation & vertical physics */
      for (var i = 0; i < tiles.length; i++) {
        var t = tiles[i];
        if (t.cooldown > 0) t.cooldown -= dt;

        if (t.pendingLeap) {
          t.crouchTimer -= dt;
          if (t.crouchTimer <= 0) {
            executePendingLeap(t);
          } else {
            t.x = clamp(t.x + t.vx * dt * 0.35, 0, maxPos);
            continue;
          }
        }

        var absV = Math.abs(t.vx);
        if (absV > MAX_CRUISE) {
          t.vx *= Math.pow(0.35, dt);
        } else if (absV < MIN_SPEED) {
          t.vx = (t.vx < 0 ? -1 : 1) * (MIN_SPEED + 8);
        }

        t.x += t.vx * dt;

        if (t.airborne) {
          t.airTime += dt;
          t.vy += t.g * dt;
          t.y += t.vy * dt;

          if (t.rotateOnAction) {
            var spinP = clamp(t.airTime / t.expectedAirTime, 0, 1);
            var spinE = spinP < 0.5 ? 2 * spinP * spinP : 1 - Math.pow(-2 * spinP + 2, 2) / 2;
            t.rot = t.spinStart + (t.spinTarget - t.spinStart) * spinE;
          }

          /* Mid-air head-bounce safety: rebound cleanly off any grounded tile top */
          if (t.vy > 0 && t.y > -tileSize && t.y < 0) {
            for (var m = 0; m < tiles.length; m++) {
              var baseTile = tiles[m];
              if (baseTile === t || baseTile.airborne) continue;
              if (Math.abs(t.x - baseTile.x) < tileSize - 0.5) {
                t.y = -tileSize;
                t.vy = -Math.sqrt(2 * DEFAULT_G * (isDesktop ? 22 : 16));
                t.bouncesLeft = 1;
                triggerSquash(t, 1.0, 0.88, 'center bottom', 0.13);
                triggerSquash(baseTile, 1.0, 0.92, 'center bottom', 0.12);
                break;
              }
            }
          }

          if (t.y >= 0) {
            t.y = 0;
            t.rot = Math.round(t.spinTarget / 90) * 90;

            for (var k = 0; k < tiles.length; k++) {
              var other = tiles[k];
              if (other === t || other.airborne) continue;
              var sep = Math.abs(t.x - other.x);
              if (sep < tileSize) {
                var pushDir = t.x >= other.x ? 1 : -1;
                var candidate = other.x + pushDir * tileSize;
                if (candidate >= 0 && candidate <= maxPos) {
                  t.x = candidate;
                } else {
                  t.x = clamp(other.x - pushDir * tileSize, 0, maxPos);
                }
              }
            }

            var landAnchor = t.x < 4 ? 'left bottom' : (t.x > maxPos - 4 ? 'right bottom' : 'center bottom');
            if (t.bouncesLeft > 0 && Math.abs(t.vy) > 120) {
              t.bouncesLeft -= 1;
              t.vy = -Math.abs(t.vy) * 0.34;
              t.spinStart = t.rot;
              t.spinTarget = t.rot;
              triggerSquash(t, 1.08, 0.90, landAnchor, 0.14);
            } else {
              t.vy = 0;
              t.g = DEFAULT_G;
              t.airborne = false;
              t.bouncesLeft = 1;
              triggerSquash(t, 1.06, 0.92, landAnchor, 0.13);
            }
          }
        }

        /* 2. Wall bounces — zero edge overhang */
        if (t.x <= 0) {
          t.x = 0;
          if (t.vx < 0) {
            t.vx = -t.vx;
            triggerSquash(t, 0.85, 1.13, 'left bottom', 0.15);
            if (!t.airborne && !t.pendingLeap && Math.random() < 0.32) {
              t.bouncesLeft = 0;
              startLeap(t, isDesktop ? 16 : 11, DEFAULT_G, 0, 0);
            }
          }
        } else if (t.x >= maxPos) {
          t.x = maxPos;
          if (t.vx > 0) {
            t.vx = -t.vx;
            triggerSquash(t, 0.85, 1.13, 'right bottom', 0.15);
            if (!t.airborne && !t.pendingLeap && Math.random() < 0.32) {
              t.bouncesLeft = 0;
              startLeap(t, isDesktop ? 16 : 11, DEFAULT_G, 0, 0);
            }
          }
        }
      }

      /* 3. Predictive pair interactions: clean early jump-OVER (incl. rotated corner pad!) OR flush BUMP */
      for (var aIdx = 0; aIdx < tiles.length; aIdx++) {
        for (var bIdx = aIdx + 1; bIdx < tiles.length; bIdx++) {
          var a = tiles[aIdx];
          var b = tiles[bIdx];
          var left = a.x <= b.x ? a : b;
          var right = left === a ? b : a;
          var edgeGap = right.x - (left.x + tileSize);
          var closingSpeed = left.vx - right.vx;
          var pairKey = Math.min(a.idx, b.idx) + '-' + Math.max(a.idx, b.idx);

          if (left.airborne || right.airborne || left.pendingLeap || right.pendingLeap) continue;
          if (closingSpeed <= 0) continue;

          if (edgeGap > 0 && edgeGap <= JUMP_LEAD && !lastPairChoice[pairKey]) {
            if (Math.random() < JUMP_PROB) {
              var leaper = Math.abs(left.vx) >= Math.abs(right.vx) ? left : right;
              var under = leaper === left ? right : left;
              var dir = leaper.vx >= 0 ? 1 : -1;

              var landingOk =
                (dir > 0 && under.x + tileSize * 2 + 12 <= maxPos) ||
                (dir < 0 && under.x - tileSize - 12 >= 0);

              if (landingOk) {
                var relV = Math.max(60, closingSpeed);
                var centerDist = tileSize + edgeGap;
                var tPeak = centerDist / relV;
                var tEdge = edgeGap / relV;
                var pad = leaper.rotateOnAction ? cornerPad : 2;
                var edgeFactor = Math.max(0.48, 1 - Math.pow(1 - tEdge / tPeak, 2));
                var minHeightForEdge = (tileSize + pad + 4) / edgeFactor;
                var peakH = clamp(
                  Math.max(tileSize + pad + LEAP_CLEAR, minHeightForEdge),
                  tileSize + pad + LEAP_CLEAR,
                  isDesktop ? 56 : 38
                );
                var exactG = clamp((2 * peakH) / (tPeak * tPeak), 720, 1800);

                leaper.bouncesLeft = 1;
                startLeap(leaper, peakH, exactG, dir, 0.03);
                lastPairChoice[pairKey] = 0.8;
                continue;
              }
            }
            lastPairChoice[pairKey] = 0.6;
          }

          if (edgeGap <= 0) {
            var mid = (left.x + tileSize + right.x) * 0.5;
            left.x = mid - tileSize;
            right.x = mid;

            if (left.x < 0) {
              var shiftR = -left.x;
              left.x = 0;
              right.x = Math.min(maxPos, right.x + shiftR);
            } else if (right.x > maxPos) {
              var shiftL = right.x - maxPos;
              right.x = maxPos;
              left.x = Math.max(0, left.x - shiftL);
            }

            var oldLv = left.vx;
            var oldRv = right.vx;
            left.vx = oldRv;
            right.vx = oldLv;

            triggerSquash(left, 0.86, 1.12, 'right bottom', 0.14);
            triggerSquash(right, 0.86, 1.12, 'left bottom', 0.14);

            if (left.rotateOnAction) left.rot = Math.round((left.rot - 90) / 90) * 90;
            if (right.rotateOnAction) right.rot = Math.round((right.rot + 90) / 90) * 90;
            lastPairChoice[pairKey] = 0.4;
          }
        }
      }

      /* 4. Hard grounded + airborne separation & wall safety pass */
      separateGrounded(maxPos);
      separateAirborne(maxPos);
      for (var s = 0; s < tiles.length; s++) {
        tiles[s].x = clamp(tiles[s].x, 0, maxPos);
      }
      render();
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
})();
