(() => {
  const stage = document.querySelector('.hero-logo');
  if (!stage) return;

  const fallbackImg = stage.querySelector('img');
  if (!fallbackImg) return;

  const reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  const W = 999;
  const H = 1073;
  const GRID_COLOR = 'rgb(218, 174, 66)';
  const GRID_WIDTH = 5;

  // Exact target points covering 100% of the right-side Monte Carlo point-cloud body
  const RIGHT_POINTS = [
    [505, 377], [505, 465], [521, 681], [505, 439], [525, 716], [522, 489], [526, 529],
    [520, 359], [529, 203], [536, 183], [506, 394], [530, 734], [505, 353], [543, 746],
    [531, 637], [547, 222], [557, 624], [550, 645], [519, 417], [527, 545], [543, 488],
    [540, 775], [557, 242], [565, 711], [563, 298], [531, 432], [562, 685], [526, 568],
    [512, 340], [540, 472], [523, 189], [567, 256], [564, 147], [532, 622], [557, 751],
    [543, 200], [579, 356], [572, 748], [532, 787], [576, 85], [560, 670], [538, 761],
    [575, 679], [565, 314], [574, 665], [544, 630], [535, 674], [581, 196], [549, 71],
    [528, 652], [589, 311], [542, 520], [544, 710], [583, 160], [533, 452], [592, 473],
    [576, 375], [527, 510], [569, 639], [592, 296], [556, 580], [555, 210], [532, 581],
    [546, 608], [572, 272], [533, 600], [581, 463], [542, 661], [567, 786], [582, 405],
    [570, 178], [549, 552], [587, 121], [566, 98], [603, 134], [560, 733], [590, 147],
    [597, 445], [565, 133], [562, 58], [606, 288], [550, 165], [544, 506], [593, 280],
    [599, 48], [542, 725], [583, 484], [600, 254], [580, 439], [609, 99], [574, 726],
    [588, 266], [573, 588], [549, 129], [544, 92], [580, 137], [597, 78], [605, 340],
    [553, 269], [611, 225], [606, 241], [612, 651], [607, 632], [566, 229], [550, 593],
    [575, 389], [565, 602], [557, 699], [593, 369], [555, 286], [580, 618], [617, 364],
    [616, 498], [598, 683], [604, 409], [614, 435], [569, 215], [602, 459], [556, 189],
    [558, 769], [604, 511], [559, 116], [605, 149], [580, 286], [587, 498], [583, 339],
    [624, 446], [604, 531], [605, 383], [607, 785], [607, 115], [594, 107], [609, 672],
    [618, 278], [570, 331], [573, 695], [628, 604], [574, 110], [567, 161], [568, 71],
    [564, 654], [603, 319], [585, 250], [601, 497], [589, 180], [585, 67], [580, 423],
    [590, 92], [603, 605], [596, 618], [628, 351], [618, 513], [587, 325], [571, 762],
    [637, 770], [620, 264], [589, 575], [596, 642], [635, 213], [641, 479], [584, 51],
    [624, 468], [600, 738], [583, 231], [601, 758], [631, 496], [618, 250], [589, 391],
    [624, 715], [605, 548], [612, 594], [597, 230], [637, 368], [643, 670], [649, 698],
    [594, 426], [629, 666], [615, 207], [613, 420], [606, 270], [630, 754], [616, 85],
    [624, 73], [597, 588], [637, 176], [639, 325], [632, 703], [613, 191], [604, 357],
    [633, 565], [645, 555], [653, 326], [603, 173], [625, 626], [644, 654], [654, 374],
    [621, 156], [599, 660], [605, 65], [597, 563], [625, 546], [596, 199], [615, 748],
    [649, 727], [643, 399], [634, 306], [630, 650], [615, 561], [663, 406], [629, 189],
    [629, 336], [615, 768], [638, 383], [604, 723], [614, 617], [645, 758], [651, 526],
    [639, 237], [623, 403], [629, 782], [613, 688], [637, 462], [646, 596], [624, 112],
    [649, 251], [623, 484], [658, 291], [608, 705], [611, 576], [620, 298], [640, 739],
    [653, 183], [613, 50], [645, 297], [608, 478], [620, 178], [679, 276], [629, 588],
    [628, 420], [615, 328], [667, 263], [653, 466], [639, 433], [652, 224], [635, 265],
    [645, 713], [652, 439], [624, 532], [647, 786], [631, 287], [659, 566], [652, 348],
    [637, 520], [622, 314], [660, 581], [625, 376], [685, 260], [662, 605], [632, 727],
    [692, 316], [681, 192], [640, 612], [644, 580], [657, 311], [697, 231], [645, 497],
    [681, 232], [638, 447], [650, 415], [642, 684], [644, 198], [639, 534], [683, 327],
    [670, 469], [648, 624], [697, 482], [639, 638], [681, 358], [666, 435], [659, 503],
    [657, 542], [703, 370], [685, 217], [705, 443], [656, 486], [700, 338], [682, 246],
    [698, 191], [692, 408], [657, 389], [655, 273], [680, 307], [693, 424], [691, 386],
    [655, 638], [703, 260], [665, 450], [662, 517], [709, 385], [715, 463], [666, 227],
    [715, 337], [707, 414], [703, 245], [720, 407], [671, 495], [666, 333], [724, 520],
    [664, 210], [672, 543], [667, 244], [705, 278], [693, 301], [696, 205], [717, 428],
    [688, 371], [698, 459], [713, 323], [681, 341], [729, 335], [712, 202], [708, 523],
    [732, 474], [708, 292], [721, 363], [717, 258], [687, 288], [736, 511], [733, 352],
    [694, 496], [729, 396], [732, 490], [737, 526], [722, 226], [727, 241], [723, 446],
    [725, 535], [705, 399], [724, 289], [706, 351], [711, 216], [710, 492], [705, 506],
    [729, 375], [711, 306], [720, 275], [733, 302], [727, 316], [722, 500], [734, 415]
  ];

  // Bottom die polygon to keep bottom grid lines from showing inside transparent die pips
  const DIE_MASK_POLY = [
    [218, 616], [257, 632], [262, 660], [235, 695], [192, 672], [184, 638]
  ];

  const loadImage = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });

  const makeOffscreen = () => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    return c;
  };

  const drawTrapezoidGrid = (ctx, y0, y1, x0L, x0R, x1L, x1R) => {
    const rows = 9;
    const cols = 11;
    ctx.save();
    ctx.strokeStyle = GRID_COLOR;
    ctx.lineWidth = GRID_WIDTH;
    ctx.lineCap = 'square';
    ctx.beginPath();
    for (let i = 0; i <= rows; i += 1) {
      const t = i / rows;
      const y = y0 + (y1 - y0) * t;
      const xl = x0L + (x1L - x0L) * t;
      const xr = x0R + (x1R - x0R) * t;
      ctx.moveTo(xl, y);
      ctx.lineTo(xr, y);
    }
    for (let j = 0; j <= cols; j += 1) {
      const s = j / cols;
      const xt = x0L + (x0R - x0L) * s;
      const xb = x1L + (x1R - x1L) * s;
      ctx.moveTo(xt, y0);
      ctx.lineTo(xb, y1);
    }
    ctx.stroke();
    ctx.restore();
  };

  const easeOutCubic = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const easeInOutSine = (x) => -(Math.cos(Math.PI * Math.min(1, Math.max(0, x))) - 1) / 2;
  const clamp01 = (x) => Math.min(1, Math.max(0, x));

  // Deterministic pseudo-random helper so initial assembly feels crisp and balanced
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const pickOriginOnLeftBody = (ty) => {
    // Choose a plausible source x inside the left body silhouette matching target vertical zone
    let ox = 415 + (rand() - 0.5) * 65;
    if (ty < 185) ox = 405 + (rand() - 0.5) * 35; // head
    else if (ty > 560) ox = 435 + (rand() - 0.5) * 60; // legs
    const oy = Math.max(55, Math.min(770, ty + (rand() - 0.5) * 85));
    return [ox, oy];
  };

  Promise.all([
    loadImage('assets/img/logo-layers/left-body.png'),
    loadImage('assets/img/logo-layers/right-body.png'),
    loadImage('assets/img/logo-layers/wordmark.png'),
    loadImage('assets/img/logo-layers/dice.png'),
  ])
    .then(([leftBodyImg, rightBodyImg, wordmarkImg, diceImg]) => {
      const canvas = document.createElement('canvas');
      canvas.className = 'hero-logo-canvas';
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', fallbackImg.alt || 'MCMEG logo animation');
      canvas.setAttribute('tabindex', '0');
      canvas.title = 'Click to replay Monte Carlo simulation';

      // Keep fallback image hidden cleanly once canvas is ready
      stage.classList.add('is-animated');
      stage.appendChild(canvas);

      const ctx = canvas.getContext('2d');

      // Pre-render vector grids
      const topGridCanvas = makeOffscreen();
      drawTrapezoidGrid(topGridCanvas.getContext('2d'), 7.5, 257.5, 113.8, 884.1, 241.5, 760.5);

      const botGridCanvas = makeOffscreen();
      drawTrapezoidGrid(botGridCanvas.getContext('2d'), 604.0, 854.0, 241.5, 760.7, 113.6, 884.2);

      // Composite buffers
      const gridStageCanvas = makeOffscreen();
      const gridStageCtx = gridStageCanvas.getContext('2d');

      const revealMaskCanvas = makeOffscreen();
      const revealMaskCtx = revealMaskCanvas.getContext('2d');

      const rightBufferCanvas = makeOffscreen();
      const rightBufferCtx = rightBufferCanvas.getContext('2d');

      // Build initial assembly schedule for the 350 target points
      const buildAssemblyEvents = () => {
        seed = 1337;
        return RIGHT_POINTS.map(([tx, ty], i) => {
          const progressIdx = i / RIGHT_POINTS.length;
          const start = 1.15 + progressIdx * 1.95 + (rand() - 0.5) * 0.14;
          const duration = 0.24 + rand() * 0.14;
          const [ox, oy] = pickOriginOnLeftBody(ty);
          return {
            ox,
            oy,
            tx,
            ty,
            start: Math.max(1.1, start),
            duration,
            stamped: false,
            flashEnd: Math.max(1.1, start) + duration + 0.28,
          };
        });
      };

      let events = buildAssemblyEvents();
      let assemblyDone = false;
      let startTime = null;
      let rafId = null;
      let isVisible = true;

      // Very subtle ambient particles after assembly finishes (max ~3-4 concurrent)
      const idleParticles = [];
      const idleFlashes = [];
      let nextIdleSpawn = 3.9;

      const stampRevealPoint = (x, y, radius = 16.5) => {
        const g = revealMaskCtx.createRadialGradient(x, y, radius * 0.35, x, y, radius);
        g.addColorStop(0, 'rgba(255, 255, 255, 1)');
        g.addColorStop(0.72, 'rgba(255, 255, 255, 0.92)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        revealMaskCtx.fillStyle = g;
        revealMaskCtx.beginPath();
        revealMaskCtx.arc(x, y, radius, 0, Math.PI * 2);
        revealMaskCtx.fill();
      };

      const resetAnimation = () => {
        events = buildAssemblyEvents();
        assemblyDone = false;
        idleParticles.length = 0;
        idleFlashes.length = 0;
        nextIdleSpawn = 3.9;
        revealMaskCtx.clearRect(0, 0, W, H);
        startTime = performance.now();
      };

      const resizeCanvas = () => {
        const rect = canvas.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);
        if (canvas.width !== targetW || canvas.height !== targetH) {
          canvas.width = targetW;
          canvas.height = targetH;
        }
      };

      const drawInteractionBeam = (ox, oy, tx, ty, p, alphaScale = 1, width = 1.6) => {
        const headT = easeOutCubic(p);
        const tailT = Math.max(0, headT - 0.36);
        const hx = ox + (tx - ox) * headT;
        const hy = oy + (ty - oy) * headT;
        const lx = ox + (tx - ox) * tailT;
        const ly = oy + (ty - oy) * tailT;

        const grad = ctx.createLinearGradient(lx, ly, hx, hy);
        grad.addColorStop(0, 'rgba(242, 214, 94, 0)');
        grad.addColorStop(0.55, `rgba(242, 214, 94, ${0.42 * alphaScale})`);
        grad.addColorStop(1, `rgba(255, 251, 232, ${0.9 * alphaScale})`);

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(hx, hy);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 250, 224, ${0.95 * alphaScale})`;
        ctx.beginPath();
        ctx.arc(hx, hy, width * 1.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      const render = (now) => {
        if (!isVisible || document.hidden) {
          rafId = null;
          return;
        }

        if (startTime === null) startTime = now;
        const t = (now - startTime) / 1000;

        resizeCanvas();
        if (!canvas.width || !canvas.height) {
          rafId = requestAnimationFrame(render);
          return;
        }

        ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
        ctx.clearRect(0, 0, W, H);

        // 1. Top and bottom perspective planes emerge together from the center origin (0.00s -> 1.15s)
        //    while simultaneously revealing the left body from the center outward.
        const openDuration = 1.15;
        const openRaw = clamp01(t / openDuration);
        const openP = easeOutCubic(openRaw);
        const planeAlpha = clamp01(t / 0.28);

        const ORIGIN_Y = 430.75; // midpoint between top grid center (132.5) and bottom grid center (729.0)
        const TOP_CENTER_Y = 132.5;
        const BOT_CENTER_Y = 729.0;
        const GRID_HALF_H = 125.0;

        const planeScaleY = 0.16 + 0.84 * openP;
        const topCenterY = ORIGIN_Y + (TOP_CENTER_Y - ORIGIN_Y) * openP;
        const botCenterY = ORIGIN_Y + (BOT_CENTER_Y - ORIGIN_Y) * openP;

        const revealTopY = topCenterY - GRID_HALF_H * planeScaleY;
        const revealBotY = botCenterY + GRID_HALF_H * planeScaleY;

        // Left body appears alongside the opening planes (0.12s -> 1.15s)
        const leftAlpha = easeInOutSine(clamp01((t - 0.12) / 0.95));

        // Dice appear right as the Monte Carlo particles begin (1.05s -> 1.45s)
        const diceRaw = clamp01((t - 1.05) / 0.4);
        const diceAlpha = easeInOutSine(diceRaw);
        const diceOffsetY = -8 * (1 - easeOutCubic(diceRaw));

        // Draw planes into gridStageCanvas so bottom die cleanly masks out underlying grid lines
        gridStageCtx.clearRect(0, 0, W, H);
        if (planeAlpha > 0) {
          gridStageCtx.save();
          gridStageCtx.globalAlpha = planeAlpha;

          // Top grid expanding from ORIGIN_Y upward to its final position
          gridStageCtx.save();
          gridStageCtx.translate(0, topCenterY);
          gridStageCtx.scale(1, planeScaleY);
          gridStageCtx.drawImage(topGridCanvas, 0, -TOP_CENTER_Y);
          gridStageCtx.restore();

          // Bottom grid expanding from ORIGIN_Y downward to its final position
          gridStageCtx.save();
          gridStageCtx.translate(0, botCenterY);
          gridStageCtx.scale(1, planeScaleY);
          gridStageCtx.drawImage(botGridCanvas, 0, -BOT_CENTER_Y);
          gridStageCtx.restore();

          gridStageCtx.restore();

          if (diceAlpha > 0) {
            gridStageCtx.save();
            gridStageCtx.globalCompositeOperation = 'destination-out';
            gridStageCtx.fillStyle = `rgba(0, 0, 0, ${diceAlpha})`;
            gridStageCtx.beginPath();
            DIE_MASK_POLY.forEach(([px, py], idx) => {
              if (idx === 0) gridStageCtx.moveTo(px, py + diceOffsetY);
              else gridStageCtx.lineTo(px, py + diceOffsetY);
            });
            gridStageCtx.closePath();
            gridStageCtx.fill();
            gridStageCtx.restore();
          }

          ctx.drawImage(gridStageCanvas, 0, 0);
        }

        // 2. Right body progressive reveal via Monte Carlo interactions (1.10s -> 3.55s)
        if (!assemblyDone) {
          for (let i = 0; i < events.length; i += 1) {
            const ev = events[i];
            if (!ev.stamped && t >= ev.start + ev.duration) {
              ev.stamped = true;
              stampRevealPoint(ev.tx, ev.ty, 16.5);
            }
          }

          rightBufferCtx.clearRect(0, 0, W, H);
          rightBufferCtx.globalCompositeOperation = 'source-over';
          rightBufferCtx.drawImage(revealMaskCanvas, 0, 0);
          rightBufferCtx.globalCompositeOperation = 'source-in';
          rightBufferCtx.drawImage(rightBodyImg, 0, 0);
          rightBufferCtx.globalCompositeOperation = 'source-over';

          ctx.drawImage(rightBufferCanvas, 0, 0);

          // Gently fill any sub-pixel anti-aliasing between 3.15s and 3.55s
          if (t > 3.15) {
            const settleAlpha = easeInOutSine(clamp01((t - 3.15) / 0.4));
            ctx.save();
            ctx.globalAlpha = settleAlpha;
            ctx.drawImage(rightBodyImg, 0, 0);
            ctx.restore();
          }

          if (t >= 3.55) {
            assemblyDone = true;
          }
        } else {
          ctx.drawImage(rightBodyImg, 0, 0);
        }

        // 3. Left body layer revealed inside the opening span between the two planes
        if (leftAlpha > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, revealTopY, W, Math.max(0, revealBotY - revealTopY));
          ctx.clip();
          ctx.globalAlpha = leftAlpha;
          ctx.drawImage(leftBodyImg, 0, 0);
          ctx.restore();
        }

        // 4. Dice layer appearing as particles begin
        if (diceAlpha > 0) {
          ctx.save();
          ctx.globalAlpha = diceAlpha;
          ctx.drawImage(diceImg, 0, diceOffsetY);
          ctx.restore();
        }

        // 5. Wordmark ("MCMEG" + subtitle) emerging cleanly as the bottom plane settles
        const textAlpha = easeInOutSine(clamp01((t - 0.55) / 0.75));
        if (textAlpha > 0) {
          ctx.save();
          ctx.globalAlpha = textAlpha;
          ctx.drawImage(wordmarkImg, 0, 0);
          ctx.restore();
        }

        // 6. Active assembly interaction beams & node flashes
        if (!assemblyDone) {
          for (let i = 0; i < events.length; i += 1) {
            const ev = events[i];
            if (t >= ev.start && t <= ev.start + ev.duration) {
              const p = (t - ev.start) / ev.duration;
              drawInteractionBeam(ev.ox, ev.oy, ev.tx, ev.ty, p, 0.78, 1.8);
            } else if (t > ev.start + ev.duration && t < ev.flashEnd) {
              const fp = (t - (ev.start + ev.duration)) / 0.28;
              const r = 2 + fp * 7;
              const a = (1 - fp) * 0.55;
              ctx.save();
              ctx.fillStyle = `rgba(242, 214, 94, ${a})`;
              ctx.beginPath();
              ctx.arc(ev.tx, ev.ty, r, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
        } else {
          // 7. Very subtle continuous ambient state (a few sparse, gentle particles)
          if (t >= nextIdleSpawn && idleParticles.length < 4) {
            const [tx, ty] = RIGHT_POINTS[Math.floor(Math.random() * RIGHT_POINTS.length)];
            const ox = 420 + (Math.random() - 0.5) * 60;
            const oy = Math.max(70, Math.min(760, ty + (Math.random() - 0.5) * 70));
            idleParticles.push({
              ox,
              oy,
              tx,
              ty,
              start: t,
              duration: 1.05 + Math.random() * 0.45,
            });
            nextIdleSpawn = t + 0.95 + Math.random() * 0.85;
          }

          for (let i = idleParticles.length - 1; i >= 0; i -= 1) {
            const p = idleParticles[i];
            const progress = (t - p.start) / p.duration;
            if (progress >= 1) {
              idleFlashes.push({ x: p.tx, y: p.ty, start: t, duration: 0.7 });
              idleParticles.splice(i, 1);
            } else {
              const envelope = Math.sin(progress * Math.PI);
              drawInteractionBeam(p.ox, p.oy, p.tx, p.ty, progress, 0.36 * envelope, 1.35);
            }
          }

          for (let i = idleFlashes.length - 1; i >= 0; i -= 1) {
            const f = idleFlashes[i];
            const fp = (t - f.start) / f.duration;
            if (fp >= 1) {
              idleFlashes.splice(i, 1);
            } else {
              const r = 2.5 + fp * 8.5;
              const a = (1 - fp) * 0.34;
              ctx.save();
              ctx.fillStyle = `rgba(242, 214, 94, ${a})`;
              ctx.beginPath();
              ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }
        }

        rafId = requestAnimationFrame(render);
      };

      const startLoop = () => {
        if (rafId === null && isVisible && !document.hidden) {
          rafId = requestAnimationFrame(render);
        }
      };

      canvas.addEventListener('click', () => {
        resetAnimation();
        startLoop();
      });

      canvas.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          resetAnimation();
          startLoop();
        }
      });

      if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            isVisible = entries.some((entry) => entry.isIntersecting);
            if (isVisible) startLoop();
          },
          { threshold: 0.05 }
        );
        obs.observe(stage);
      }

      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) startLoop();
      });

      window.addEventListener('resize', resizeCanvas);
      startLoop();
    })
    .catch(() => {
      // Keep original static logo.png visible on load error
    });
})();
