// High-resolution 1080x1920 (9:16) YouTube Shorts promotional poster composer.
// Composites the approved final 4:3 story illustration behind the sculpted 3D transparent frame overlay
// and renders text using the exact requested Google Fonts:
//   - Story Title: Lilita One
//   - Top Ribbon ("Kids Moral Story"): Luckiest Guy
//   - Left Callout ("Read Story" / "Click Link in Description"): Baloo 2 ExtraBold
//   - Bottom Subscribe Bar & Handle: Montserrat ExtraBold

export interface ShortsPosterOptions {
  storyCode: string;
  title: string;
  imageUrl: string;
  badgeText?: string;
  channelHandle?: string;
}

const POSTER_W = 1080;
const POSTER_H = 1920;
const FRAME_OVERLAY_URL = '/assets/shorts_template/shorts_frame_overlay.png';

const TITLE_FONT_FAMILY = '"Lilita One", "Baloo 2", system-ui, sans-serif';
const BADGE_FONT_FAMILY = '"Luckiest Guy", "Lilita One", system-ui, sans-serif';
const CALLOUT_FONT_FAMILY = '"Baloo 2", "Fredoka", system-ui, sans-serif';
const SUBSCRIBE_FONT_FAMILY = '"Montserrat", "Plus Jakarta Sans", system-ui, sans-serif';

let cachedOverlayPromise: Promise<HTMLImageElement> | null = null;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

function getFrameOverlayImage(): Promise<HTMLImageElement> {
  if (!cachedOverlayPromise) {
    cachedOverlayPromise = loadImage(FRAME_OVERLAY_URL).catch((err) => {
      cachedOverlayPromise = null;
      throw err;
    });
  }
  return cachedOverlayPromise;
}

async function ensureFontsReady(): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.load) {
    try {
      await Promise.all([
        document.fonts.load('400 96px "Lilita One"', 'The Honest Woodcutter Choice'),
        document.fonts.load('400 54px "Luckiest Guy"', 'Kids Moral Story'),
        document.fonts.load('800 46px "Baloo 2"', 'Read Story Click Link in Description'),
        document.fonts.load('800 40px "Montserrat"', 'Subscribe YouTube Channel /@EntertheWorldofLight'),
      ]);
      await document.fonts.ready;
    } catch {
      // Proceed gracefully if font service temporarily unavailable
    }
  }
}

function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  initialSize: number,
  minSize: number,
  weight: number,
  fontFamily: string
): number {
  let size = initialSize;
  while (size > minSize) {
    ctx.font = `${weight} ${size}px ${fontFamily}`;
    if (ctx.measureText(text).width <= maxWidth) return size;
    size -= 1;
  }
  return minSize;
}

function drawOutlinedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  font: string,
  fill: string | CanvasGradient,
  strokeColor: string,
  strokeWidth: number,
  shadowOffsetY = 5,
  shadowBlur = 10
) {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;

  ctx.shadowColor = 'rgba(0,0,0,0.52)';
  ctx.shadowBlur = shadowBlur;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = shadowOffsetY;

  ctx.lineWidth = strokeWidth;
  ctx.strokeStyle = strokeColor;
  ctx.strokeText(text, x, y);

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
}

// Draws curved/arched text along a gentle parabola matching the 3D top red ribbon.
function drawArchedOutlinedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  archDrop: number,
  font: string,
  fill: string,
  strokeColor: string,
  strokeWidth: number
) {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;

  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalW = widths.reduce((sum, w) => sum + w, 0);
  const halfW = totalW / 2;

  // Pass 1: stroke + shadow
  let cursor = -halfW;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const cw = widths[i];
    const xRel = cursor + cw / 2;
    const t = halfW > 0 ? xRel / halfW : 0; // -1..1
    const yOff = archDrop * t * t;
    const slope = (2 * archDrop * t) / (halfW || 1);
    const angle = Math.atan(slope);

    ctx.save();
    ctx.translate(centerX + xRel, centerY + yOff);
    ctx.rotate(angle);
    ctx.shadowColor = 'rgba(0,0,0,0.48)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.lineWidth = strokeWidth;
    ctx.strokeStyle = strokeColor;
    ctx.strokeText(ch, 0, 0);
    ctx.restore();

    cursor += cw;
  }

  // Pass 2: crisp foreground fill
  cursor = -halfW;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const cw = widths[i];
    const xRel = cursor + cw / 2;
    const t = halfW > 0 ? xRel / halfW : 0;
    const yOff = archDrop * t * t;
    const slope = (2 * archDrop * t) / (halfW || 1);
    const angle = Math.atan(slope);

    ctx.save();
    ctx.translate(centerX + xRel, centerY + yOff);
    ctx.rotate(angle);
    ctx.fillStyle = fill;
    ctx.fillText(ch, 0, 0);
    ctx.restore();

    cursor += cw;
  }
  ctx.restore();
}

function splitTitleIntoBalancedLines(title: string): {
  topLine: string;
  midLine: string;
  bottomWord: string;
} {
  const clean = title.trim().replace(/\s+/g, ' ');
  const words = clean.split(' ');
  if (words.length <= 2) {
    return {
      topLine: words[0] || clean,
      midLine: '',
      bottomWord: words[1] || '',
    };
  }
  if (words.length === 3) {
    return {
      topLine: words[0],
      midLine: words[1],
      bottomWord: words[2],
    };
  }
  if (words.length === 4) {
    return {
      topLine: `${words[0]} ${words[1]}`,
      midLine: words[2],
      bottomWord: words[3],
    };
  }
  // 5+ words: balanced top, bold golden middle, final word inside lower red ribbon
  const last = words[words.length - 1];
  const rest = words.slice(0, -1);
  const splitIdx = Math.ceil(rest.length / 2);
  return {
    topLine: rest.slice(0, splitIdx).join(' '),
    midLine: rest.slice(splitIdx).join(' '),
    bottomWord: last,
  };
}

export async function renderYouTubeShortPoster(
  canvas: HTMLCanvasElement,
  options: ShortsPosterOptions
): Promise<void> {
  await ensureFontsReady();
  const [img, overlay] = await Promise.all([
    loadImage(options.imageUrl),
    getFrameOverlayImage(),
  ]);

  canvas.width = POSTER_W;
  canvas.height = POSTER_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not initialize 2D canvas context');

  // 1. Full-bleed atmospheric extended backdrop from the exact approved story artwork
  ctx.save();
  ctx.filter = 'blur(26px) brightness(0.68) saturate(1.22)';
  const bgScale = Math.max(POSTER_W / img.naturalWidth, POSTER_H / img.naturalHeight) * 1.12;
  const bgW = img.naturalWidth * bgScale;
  const bgH = img.naturalHeight * bgScale;
  ctx.drawImage(img, (POSTER_W - bgW) / 2, (POSTER_H - bgH) / 2, bgW, bgH);
  ctx.restore();

  // 2. Crisp hero artwork filling the vertical showcase cleanly beneath the 3D wooden signboard
  //    Preserves ~89% horizontal width so side characters and props stay intact.
  const heroScale = (POSTER_W / img.naturalWidth) * 1.12;
  const heroW = img.naturalWidth * heroScale;
  const heroH = img.naturalHeight * heroScale;
  const heroDrawH = Math.round(heroH);
  // Open showcase zone between signboard bottom (535) and bottom Subscribe pill top (1684)
  const heroTop = Math.round(535 + (1684 - 535 - heroDrawH) / 2 - 18);

  // Softly blurred vertical extension behind the hero so top/bottom blend seamlessly
  ctx.save();
  ctx.filter = 'blur(14px) brightness(0.86) saturate(1.14)';
  const extH = 1280;
  ctx.drawImage(img, (POSTER_W - heroW) / 2, heroTop - (extH - heroDrawH) / 2, heroW, extH);
  ctx.restore();

  const off = document.createElement('canvas');
  off.width = POSTER_W;
  off.height = heroDrawH;
  const octx = off.getContext('2d');
  if (octx) {
    octx.drawImage(img, (POSTER_W - heroW) / 2, 0, heroW, heroDrawH);
    octx.globalCompositeOperation = 'destination-in';
    const mask = octx.createLinearGradient(0, 0, 0, heroDrawH);
    mask.addColorStop(0, 'rgba(0,0,0,0)');
    mask.addColorStop(0.09, 'rgba(0,0,0,1)');
    mask.addColorStop(0.91, 'rgba(0,0,0,1)');
    mask.addColorStop(1, 'rgba(0,0,0,0)');
    octx.fillStyle = mask;
    octx.fillRect(0, 0, POSTER_W, heroDrawH);
    ctx.drawImage(off, 0, heroTop);
  }

  // 3. Subtle cinematic top & bottom vignettes for depth and crisp contrast behind the 3D frame
  const topVig = ctx.createLinearGradient(0, 0, 0, 420);
  topVig.addColorStop(0, 'rgba(18, 9, 4, 0.56)');
  topVig.addColorStop(1, 'rgba(18, 9, 4, 0)');
  ctx.fillStyle = topVig;
  ctx.fillRect(0, 0, POSTER_W, 420);

  const botVig = ctx.createLinearGradient(0, 1520, 0, POSTER_H);
  botVig.addColorStop(0, 'rgba(6, 12, 5, 0)');
  botVig.addColorStop(0.65, 'rgba(6, 12, 5, 0.48)');
  botVig.addColorStop(1, 'rgba(4, 10, 4, 0.78)');
  ctx.fillStyle = botVig;
  ctx.fillRect(0, 1520, POSTER_W, POSTER_H - 1520);

  // 4. Composite the real sculpted 3D transparent UI overlay frame
  ctx.drawImage(overlay, 0, 0, POSTER_W, POSTER_H);

  // 5. Top arched red ribbon ("Kids Moral Story") — Luckiest Guy
  const badgeLabel = (options.badgeText || 'Kids Moral Story').trim();
  const badgeSize = fitFontSize(ctx, badgeLabel, 500, 48, 28, 400, BADGE_FONT_FAMILY);
  drawArchedOutlinedText(
    ctx,
    badgeLabel,
    540,
    120,
    17,
    `400 ${badgeSize}px ${BADGE_FONT_FAMILY}`,
    '#FFFFFF',
    '#4A0705',
    9
  );

  // 6. Dynamic Story Title lines on the sculpted wooden signboard — Lilita One
  const { topLine, midLine, bottomWord } = splitTitleIntoBalancedLines(options.title);
  const yellowGrad = ctx.createLinearGradient(0, 275, 0, 385);
  yellowGrad.addColorStop(0, '#FFF56B');
  yellowGrad.addColorStop(0.5, '#FFD014');
  yellowGrad.addColorStop(1, '#F28E00');

  if (midLine && bottomWord) {
    const topSize = fitFontSize(ctx, topLine, 770, 92, 48, 400, TITLE_FONT_FAMILY);
    drawOutlinedText(
      ctx,
      topLine,
      540,
      230,
      `400 ${topSize}px ${TITLE_FONT_FAMILY}`,
      '#FFFFFF',
      '#3B1805',
      14,
      6
    );

    const midSize = fitFontSize(ctx, midLine, 810, 114, 52, 400, TITLE_FONT_FAMILY);
    drawOutlinedText(
      ctx,
      midLine,
      540,
      328,
      `400 ${midSize}px ${TITLE_FONT_FAMILY}`,
      yellowGrad,
      '#3B1805',
      15,
      7
    );

    const botSize = fitFontSize(ctx, bottomWord, 410, 94, 42, 400, TITLE_FONT_FAMILY);
    drawOutlinedText(
      ctx,
      bottomWord,
      543,
      452,
      `400 ${botSize}px ${TITLE_FONT_FAMILY}`,
      '#FFFFFF',
      '#4A0705',
      13,
      5
    );
  } else if (bottomWord) {
    const topSize = fitFontSize(ctx, topLine, 770, 106, 52, 400, TITLE_FONT_FAMILY);
    drawOutlinedText(
      ctx,
      topLine,
      540,
      278,
      `400 ${topSize}px ${TITLE_FONT_FAMILY}`,
      '#FFFFFF',
      '#3B1805',
      15,
      7
    );

    const botSize = fitFontSize(ctx, bottomWord, 420, 98, 44, 400, TITLE_FONT_FAMILY);
    drawOutlinedText(
      ctx,
      bottomWord,
      543,
      452,
      `400 ${botSize}px ${TITLE_FONT_FAMILY}`,
      '#FFFFFF',
      '#4A0705',
      13,
      5
    );
  } else {
    const singleSize = fitFontSize(ctx, options.title, 780, 104, 48, 400, TITLE_FONT_FAMILY);
    drawOutlinedText(
      ctx,
      options.title,
      540,
      290,
      `400 ${singleSize}px ${TITLE_FONT_FAMILY}`,
      yellowGrad,
      '#3B1805',
      15,
      7
    );
  }

  // 7. Left-side "Read Story" square card (below open book icon) — Baloo 2 ExtraBold
  drawOutlinedText(
    ctx,
    'Read',
    136,
    716,
    `800 46px ${CALLOUT_FONT_FAMILY}`,
    '#FFFFFF',
    '#4A0705',
    8,
    3,
    6
  );
  drawOutlinedText(
    ctx,
    'Story',
    136,
    760,
    `800 46px ${CALLOUT_FONT_FAMILY}`,
    '#FFFFFF',
    '#4A0705',
    8,
    3,
    6
  );

  // 8. Left-side "Click Link in Description" pill — Baloo 2 ExtraBold
  drawOutlinedText(
    ctx,
    'Click Link',
    136,
    844,
    `800 28px ${CALLOUT_FONT_FAMILY}`,
    '#FFFFFF',
    '#4A0705',
    6,
    2,
    4
  );
  drawOutlinedText(
    ctx,
    'in Description',
    136,
    874,
    `800 25px ${CALLOUT_FONT_FAMILY}`,
    '#FFFFFF',
    '#4A0705',
    6,
    2,
    4
  );

  // 9. Bottom "Subscribe YouTube Channel" red pill (right of YouTube play icon) — Montserrat ExtraBold
  const subLabel = 'Subscribe YouTube Channel';
  const subSize = fitFontSize(ctx, subLabel, 536, 36, 22, 800, SUBSCRIBE_FONT_FAMILY);
  drawOutlinedText(
    ctx,
    subLabel,
    604,
    1726,
    `800 ${subSize}px ${SUBSCRIBE_FONT_FAMILY}`,
    '#FFFFFF',
    '#520505',
    6,
    3,
    5
  );

  // 10. Bottom cream-gold handle ribbon — Montserrat ExtraBold
  const handleText = (options.channelHandle || '/@EntertheWorldofLight').trim();
  const handleSize = fitFontSize(ctx, handleText, 496, 34, 20, 800, SUBSCRIBE_FONT_FAMILY);
  ctx.save();
  ctx.font = `800 ${handleSize}px ${SUBSCRIBE_FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#0F2544';
  ctx.fillText(handleText, 547, 1808);
  ctx.restore();
}

export function buildShortPosterFileName(storyCode: string, title: string): string {
  const safeTitle = title
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 75);
  return `${storyCode} - ${safeTitle} (YouTube Short).jpg`;
}

export async function renderYouTubeShortPosterBlob(
  options: ShortsPosterOptions,
  quality = 0.92
): Promise<Blob> {
  const canvas = document.createElement('canvas');
  await renderYouTubeShortPoster(canvas, options);
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed generating JPG blob from poster canvas.'));
      },
      'image/jpeg',
      quality
    );
  });
}
