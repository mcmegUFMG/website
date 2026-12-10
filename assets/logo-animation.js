(() => {
  const stage = document.querySelector('.hero-logo');
  if (!stage) return;

  const fallbackImg = stage.querySelector('img');
  if (!fallbackImg) return;

  const reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  const DARK_POINTS = [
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

  const LIGHT_POINTS = [
    [455, 757], [473, 689], [465, 673], [480, 461], [472, 603], [472, 396], [475, 617],
    [481, 592], [468, 711], [492, 392], [492, 499], [495, 553], [492, 539], [495, 577],
    [475, 542], [482, 652], [496, 520], [494, 607], [479, 515], [493, 680], [470, 636],
    [469, 732], [507, 598], [483, 424], [476, 356], [510, 201], [476, 372], [509, 291],
    [512, 652], [501, 754], [486, 744], [507, 564], [515, 738], [488, 704], [510, 582],
    [499, 218], [513, 722], [479, 576], [510, 549], [497, 721], [481, 529], [509, 238],
    [468, 322], [505, 621], [527, 290], [520, 46], [479, 721], [469, 755], [481, 671],
    [523, 308], [525, 609], [470, 339], [481, 555], [495, 434], [536, 342], [525, 249],
    [491, 634], [484, 486], [538, 243], [512, 519], [511, 535], [541, 121], [484, 404],
    [511, 443], [507, 458], [491, 470], [495, 449], [526, 683], [499, 192], [481, 447],
    [543, 398], [500, 737], [516, 504], [531, 645], [512, 255], [533, 268], [521, 228],
    [510, 675], [496, 662], [520, 111], [500, 482], [492, 377], [516, 275], [548, 29],
    [527, 715], [541, 412], [540, 363], [517, 637], [520, 698], [499, 646], [529, 328],
    [518, 71], [519, 85], [560, 370], [532, 534], [533, 204], [541, 190], [501, 417],
    [512, 58], [530, 130], [520, 623], [562, 103], [516, 187], [513, 489], [536, 314],
    [527, 519], [549, 424], [561, 158], [506, 696], [545, 102], [525, 549], [561, 333],
    [566, 535], [541, 139], [513, 473], [542, 74], [556, 76], [520, 214], [578, 496],
    [566, 58], [529, 563], [545, 280], [558, 46], [530, 35], [580, 54], [581, 603],
    [576, 227], [542, 47], [523, 576], [543, 294], [528, 58], [527, 669], [553, 213],
    [523, 592], [541, 175], [561, 237], [541, 158], [559, 399], [546, 326], [535, 584],
    [587, 275], [586, 540], [533, 220], [556, 117], [532, 92], [588, 378], [585, 582],
    [559, 318], [552, 446], [568, 31], [576, 319], [578, 102], [557, 272], [587, 477],
    [593, 338], [596, 99], [591, 220], [598, 640], [601, 274], [592, 357], [584, 294],
    [556, 173], [600, 187], [569, 358], [601, 368], [599, 547], [559, 131], [598, 389],
    [590, 562], [569, 182], [570, 74], [571, 438], [553, 305], [555, 145], [605, 445],
    [546, 228], [566, 424], [554, 256], [550, 352], [569, 212], [589, 236], [600, 585],
    [585, 630], [572, 273], [589, 442], [588, 419], [550, 61], [556, 193], [551, 382],
    [592, 498], [607, 604], [582, 194], [554, 90], [570, 306], [579, 40], [623, 518],
    [591, 730], [574, 390], [596, 74], [559, 292], [606, 531], [616, 227], [605, 349],
    [587, 116], [618, 560], [583, 524], [598, 260], [614, 252], [570, 116], [582, 712],
    [610, 488], [580, 150], [609, 752], [590, 206], [580, 644], [613, 413], [581, 166],
    [630, 343], [596, 315], [594, 172], [572, 408], [573, 249], [597, 712], [633, 568],
    [612, 320], [579, 553], [586, 457], [579, 340], [619, 542], [618, 699], [595, 744],
    [629, 258], [586, 696], [600, 463], [603, 234], [630, 232], [634, 646], [639, 755],
    [614, 337], [588, 250], [604, 698], [594, 654], [612, 639], [571, 457], [576, 135],
    [585, 670], [619, 353], [574, 375], [643, 509], [599, 515], [580, 85], [608, 502],
    [627, 590], [627, 291], [635, 314], [647, 255], [632, 708], [604, 570], [630, 621],
    [635, 538], [629, 364], [615, 371], [593, 60], [590, 616], [598, 429], [594, 684],
    [618, 386], [605, 621], [638, 439], [633, 486], [592, 404], [610, 672], [645, 324],
    [630, 662], [615, 277], [608, 175], [623, 684], [641, 300], [603, 212], [618, 436],
    [655, 708], [661, 551], [644, 221], [627, 218], [639, 524], [609, 198], [625, 733],
    [618, 716], [609, 734], [653, 519], [613, 591], [640, 456], [621, 457], [600, 288],
    [602, 302], [622, 190], [637, 208], [627, 500], [619, 400], [626, 748], [640, 192],
    [636, 415], [668, 514], [653, 617], [618, 475], [631, 467], [619, 306], [645, 677],
    [620, 651], [677, 293], [654, 486], [621, 576], [643, 598], [680, 196], [642, 731],
    [675, 488], [643, 557], [682, 515], [642, 691], [623, 204], [641, 580], [677, 398],
    [644, 269], [624, 423], [635, 389], [660, 470], [692, 354], [626, 606], [691, 402],
    [673, 440], [628, 327], [633, 278], [663, 536], [694, 333], [647, 287], [646, 425],
    [644, 633], [644, 241], [645, 470], [672, 412], [649, 535], [675, 473], [644, 717],
    [676, 356], [711, 298], [671, 234], [657, 599], [713, 282], [657, 448], [658, 568],
    [658, 585], [688, 279], [683, 342], [677, 454], [684, 431], [674, 376], [691, 384],
    [662, 500], [685, 225], [676, 502], [694, 208], [676, 213], [709, 373], [708, 341],
    [691, 465], [686, 416], [695, 370], [702, 249], [705, 475], [690, 307], [693, 442],
    [702, 191], [716, 493], [685, 255], [694, 485], [702, 500], [711, 442], [706, 232],
    [692, 238], [706, 358], [708, 393], [705, 420], [704, 314], [707, 267]
  ];

  const THEME_CONFIGS = {
    dark: {
      W: 999,
      H: 1073,
      originY: 430.75,
      topCenterY: 132.5,
      botCenterY: 729.0,
      gridHalfH: 125.0,
      originXMin: 365,
      originXMax: 455,
      points: DARK_POINTS,
      dieMaskPoly: [
        [218, 616], [257, 632], [262, 660], [235, 695], [192, 672], [184, 638]
      ],
      beamTail: 'rgba(242, 214, 94, 0)',
      beamMid: (a) => `rgba(242, 214, 94, ${0.42 * a})`,
      beamHead: (a) => `rgba(255, 251, 232, ${0.9 * a})`,
      dotFill: (a) => `rgba(255, 250, 224, ${0.95 * a})`,
      flashFill: (a) => `rgba(242, 214, 94, ${a})`,
      vectorGrid: { color: 'rgb(218, 174, 66)', width: 5 },
      assets: {
        leftBody: 'assets/img/logo-layers/left-body.png',
        rightBody: 'assets/img/logo-layers/right-body.png',
        wordmark: 'assets/img/logo-layers/wordmark.png',
        dice: 'assets/img/logo-layers/dice.png',
      },
    },
    light: {
      W: 959,
      H: 1024,
      originY: 407.0,
      topCenterY: 122.0,
      botCenterY: 692.0,
      gridHalfH: 120.0,
      originXMin: 345,
      originXMax: 435,
      points: LIGHT_POINTS,
      dieMaskPoly: [
        [178, 550], [213, 566], [214, 602], [180, 623], [146, 605], [142, 568]
      ],
      beamTail: 'rgba(25, 37, 61, 0)',
      beamMid: (a) => `rgba(38, 62, 107, ${0.5 * a})`,
      beamHead: (a) => `rgba(25, 37, 61, ${0.94 * a})`,
      dotFill: (a) => `rgba(25, 37, 61, ${0.95 * a})`,
      flashFill: (a) => `rgba(25, 37, 61, ${a * 0.72})`,
      vectorGrid: null,
      assets: {
        topGrid: 'assets/img/logo-layers-light/top-grid.png',
        botGrid: 'assets/img/logo-layers-light/bot-grid.png',
        leftBody: 'assets/img/logo-layers-light/left-body.png',
        rightBody: 'assets/img/logo-layers-light/right-body.png',
        wordmark: 'assets/img/logo-layers-light/wordmark.png',
        dice: 'assets/img/logo-layers-light/dice.png',
      },
    },
  };

  const getActiveThemeName = () => {
    const root = document.documentElement;
    if (root.classList.contains('light-mode') && !root.classList.contains('high-contrast')) {
      return 'light';
    }
    return 'dark';
  };

  const loadImage = (src, retries = 2) =>
    new Promise((resolve, reject) => {
      const attempt = (left) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = (err) => {
          if (left > 0) {
            setTimeout(() => attempt(left - 1), 150);
          } else {
            reject(err);
          }
        };
        img.src = src;
      };
      attempt(retries);
    });

  const makeOffscreen = (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  };

  const drawTrapezoidGrid = (ctx, color, width, y0, y1, x0L, x0R, x1L, x1R) => {
    const rows = 9;
    const cols = 11;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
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

  const themeBundles = {};
  const loadThemeBundle = (themeName) => {
    if (themeBundles[themeName]) return themeBundles[themeName];
    const cfg = THEME_CONFIGS[themeName];
    const entries = Object.entries(cfg.assets);
    themeBundles[themeName] = Promise.all(entries.map(([, src]) => loadImage(src))).then(
      (images) => {
        const imgs = {};
        entries.forEach(([k], idx) => {
          imgs[k] = images[idx];
        });

        let topGridCanvas;
        let botGridCanvas;
        if (cfg.vectorGrid) {
          topGridCanvas = makeOffscreen(cfg.W, cfg.H);
          drawTrapezoidGrid(
            topGridCanvas.getContext('2d'),
            cfg.vectorGrid.color,
            cfg.vectorGrid.width,
            7.5, 257.5, 113.8, 884.1, 241.5, 760.5
          );
          botGridCanvas = makeOffscreen(cfg.W, cfg.H);
          drawTrapezoidGrid(
            botGridCanvas.getContext('2d'),
            cfg.vectorGrid.color,
            cfg.vectorGrid.width,
            604.0, 854.0, 241.5, 760.7, 113.6, 884.2
          );
        } else {
          topGridCanvas = imgs.topGrid;
          botGridCanvas = imgs.botGrid;
        }

        return {
          cfg,
          topGridCanvas,
          botGridCanvas,
          leftBodyImg: imgs.leftBody,
          rightBodyImg: imgs.rightBody,
          wordmarkImg: imgs.wordmark,
          diceImg: imgs.dice,
        };
      }
    ).catch((err) => {
      delete themeBundles[themeName];
      throw err;
    });
    return themeBundles[themeName];
  };

  let activeTheme = getActiveThemeName();
  let bundle = null;
  let canvas = null;
  let ctx = null;
  let gridStageCanvas = null;
  let gridStageCtx = null;
  let revealMaskCanvas = null;
  let revealMaskCtx = null;
  let rightBufferCanvas = null;
  let rightBufferCtx = null;

  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  const pickOriginOnLeftBody = (cfg, ty) => {
    const midX = (cfg.originXMin + cfg.originXMax) / 2;
    let ox = midX + (rand() - 0.5) * 65;
    if (ty < 185) ox = midX - 10 + (rand() - 0.5) * 35;
    else if (ty > 540) ox = midX + 20 + (rand() - 0.5) * 60;
    const oy = Math.max(55, Math.min(cfg.H - 290, ty + (rand() - 0.5) * 85));
    return [ox, oy];
  };

  let events = [];
  let assemblyDone = false;
  let startTime = null;
  let rafId = null;
  let isVisible = true;

  const idleParticles = [];
  const idleFlashes = [];
  let nextIdleSpawn = 3.9;

  const buildAssemblyEvents = (cfg) => {
    seed = 1337;
    return cfg.points.map(([tx, ty], i) => {
      const progressIdx = i / cfg.points.length;
      const start = 1.15 + progressIdx * 1.95 + (rand() - 0.5) * 0.14;
      const duration = 0.24 + rand() * 0.14;
      const [ox, oy] = pickOriginOnLeftBody(cfg, ty);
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

  const ensureBuffers = (cfg) => {
    if (!gridStageCanvas || gridStageCanvas.width !== cfg.W || gridStageCanvas.height !== cfg.H) {
      gridStageCanvas = makeOffscreen(cfg.W, cfg.H);
      gridStageCtx = gridStageCanvas.getContext('2d');
      revealMaskCanvas = makeOffscreen(cfg.W, cfg.H);
      revealMaskCtx = revealMaskCanvas.getContext('2d');
      rightBufferCanvas = makeOffscreen(cfg.W, cfg.H);
      rightBufferCtx = rightBufferCanvas.getContext('2d');
    }
    if (canvas) {
      canvas.style.aspectRatio = `${cfg.W} / ${cfg.H}`;
    }
  };

  const resetAnimation = () => {
    if (!bundle) return;
    ensureBuffers(bundle.cfg);
    events = buildAssemblyEvents(bundle.cfg);
    assemblyDone = false;
    idleParticles.length = 0;
    idleFlashes.length = 0;
    nextIdleSpawn = 3.9;
    revealMaskCtx.clearRect(0, 0, bundle.cfg.W, bundle.cfg.H);
    startTime = performance.now();
  };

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

  const resizeCanvas = () => {
    if (!canvas) return;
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

  const drawInteractionBeam = (cfg, ox, oy, tx, ty, p, alphaScale = 1, width = 1.6) => {
    const headT = easeOutCubic(p);
    const tailT = Math.max(0, headT - 0.36);
    const hx = ox + (tx - ox) * headT;
    const hy = oy + (ty - oy) * headT;
    const lx = ox + (tx - ox) * tailT;
    const ly = oy + (ty - oy) * tailT;

    const grad = ctx.createLinearGradient(lx, ly, hx, hy);
    grad.addColorStop(0, cfg.beamTail);
    grad.addColorStop(0.55, cfg.beamMid(alphaScale));
    grad.addColorStop(1, cfg.beamHead(alphaScale));

    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    ctx.fillStyle = cfg.dotFill(alphaScale);
    ctx.beginPath();
    ctx.arc(hx, hy, width * 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const render = (now) => {
    if (!bundle || !isVisible || document.hidden) {
      rafId = null;
      return;
    }

    const { cfg, topGridCanvas, botGridCanvas, leftBodyImg, rightBodyImg, wordmarkImg, diceImg } = bundle;
    const W = cfg.W;
    const H = cfg.H;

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
    const openDuration = 1.15;
    const openRaw = clamp01(t / openDuration);
    const openP = easeOutCubic(openRaw);
    const planeAlpha = clamp01(t / 0.28);

    const planeScaleY = 0.16 + 0.84 * openP;
    const topCenterY = cfg.originY + (cfg.topCenterY - cfg.originY) * openP;
    const botCenterY = cfg.originY + (cfg.botCenterY - cfg.originY) * openP;

    const revealTopY = topCenterY - cfg.gridHalfH * planeScaleY;
    const revealBotY = botCenterY + cfg.gridHalfH * planeScaleY;

    // Left body appears alongside the opening planes (0.12s -> 1.15s)
    const leftAlpha = easeInOutSine(clamp01((t - 0.12) / 0.95));

    // Dice appear right as the Monte Carlo particles begin (1.05s -> 1.45s)
    const diceRaw = clamp01((t - 1.05) / 0.4);
    const diceAlpha = easeInOutSine(diceRaw);
    const diceOffsetY = -8 * (1 - easeOutCubic(diceRaw));

    gridStageCtx.clearRect(0, 0, W, H);
    if (planeAlpha > 0) {
      gridStageCtx.save();
      gridStageCtx.globalAlpha = planeAlpha;

      gridStageCtx.save();
      gridStageCtx.translate(0, topCenterY);
      gridStageCtx.scale(1, planeScaleY);
      gridStageCtx.drawImage(topGridCanvas, 0, -cfg.topCenterY);
      gridStageCtx.restore();

      gridStageCtx.save();
      gridStageCtx.translate(0, botCenterY);
      gridStageCtx.scale(1, planeScaleY);
      gridStageCtx.drawImage(botGridCanvas, 0, -cfg.botCenterY);
      gridStageCtx.restore();

      gridStageCtx.restore();

      if (diceAlpha > 0) {
        gridStageCtx.save();
        gridStageCtx.globalCompositeOperation = 'destination-out';
        gridStageCtx.fillStyle = `rgba(0, 0, 0, ${diceAlpha})`;
        gridStageCtx.beginPath();
        cfg.dieMaskPoly.forEach(([px, py], idx) => {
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
          drawInteractionBeam(cfg, ev.ox, ev.oy, ev.tx, ev.ty, p, 0.78, 1.8);
        } else if (t > ev.start + ev.duration && t < ev.flashEnd) {
          const fp = (t - (ev.start + ev.duration)) / 0.28;
          const r = 2 + fp * 7;
          const a = (1 - fp) * 0.55;
          ctx.save();
          ctx.fillStyle = cfg.flashFill(a);
          ctx.beginPath();
          ctx.arc(ev.tx, ev.ty, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    } else {
      // 7. Very subtle continuous ambient state (a few sparse, gentle particles)
      if (t >= nextIdleSpawn && idleParticles.length < 4) {
        const [tx, ty] = cfg.points[Math.floor(Math.random() * cfg.points.length)];
        const ox = (cfg.originXMin + cfg.originXMax) / 2 + (Math.random() - 0.5) * 60;
        const oy = Math.max(70, Math.min(H - 290, ty + (Math.random() - 0.5) * 70));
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
          drawInteractionBeam(cfg, p.ox, p.oy, p.tx, p.ty, progress, 0.36 * envelope, 1.35);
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
          ctx.fillStyle = cfg.flashFill(a);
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

  const switchTheme = (themeName) => {
    activeTheme = themeName;
    loadThemeBundle(themeName)
      .then((loaded) => {
        if (activeTheme !== themeName) return;
        bundle = loaded;
        resetAnimation();
        startLoop();
      })
      .catch(() => {
        // Keep static fallback visible if assets fail to load
      });
  };

  loadThemeBundle(activeTheme)
    .then((loaded) => {
      bundle = loaded;
      canvas = document.createElement('canvas');
      canvas.className = 'hero-logo-canvas';
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', fallbackImg.alt || 'MCMEG logo animation');
      canvas.setAttribute('tabindex', '0');
      canvas.title = 'Click to replay Monte Carlo simulation';

      stage.classList.add('is-animated');
      stage.appendChild(canvas);
      ctx = canvas.getContext('2d');

      resetAnimation();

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
      window.addEventListener('mcmeg-theme-change', (e) => {
        const nextTheme = e && e.detail && e.detail.theme === 'light' ? 'light' : 'dark';
        if (nextTheme !== activeTheme) {
          switchTheme(nextTheme);
        }
      });

      startLoop();

      // Warm up the alternate theme layers gently after initial animation settles
      setTimeout(() => {
        const other = activeTheme === 'light' ? 'dark' : 'light';
        loadThemeBundle(other).catch(() => {});
      }, 3800);
    })
    .catch(() => {
      // Keep original static logo visible on load error
    });
})();
