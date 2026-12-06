const particleSize = 4;
const particleGap = 16;

const getParticleColor = (sample, row, column) => {
  const accent = sample?.closest(".page-eyebrow, .page-section-number");
  const heading = sample?.closest("h1, h2");
  const paragraph = sample?.closest(".page-intro, .page-section-card p");
  const card = sample?.closest(".page-section-card");

  if (accent) {
    return getComputedStyle(accent).color;
  }
  if (heading) {
    return getComputedStyle(heading).color;
  }
  if (paragraph) {
    return getComputedStyle(paragraph).color;
  }
  if (card) {
    return (row + column) % 2 === 0 ? "#242627" : "#1c1e20";
  }
  return "#242627";
};

export const drawPageParticles = (canvas, particles, progress, phase) => {
  const context = canvas.getContext("2d");
  if (!context) {
    return;
  }

  const pixelRatio = Number(canvas.dataset.pixelRatio) || 1;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.clearRect(0, 0, canvas.width / pixelRatio, canvas.height / pixelRatio);

  particles.forEach((particle) => {
    let x = particle.x;
    let y = particle.y;
    let scale = 1;
    let opacity = 1;
    let color = particle.color;

    if (phase === "scatter") {
      const localProgress = Math.max(
        0,
        Math.min(1, (progress - particle.delay) / (1 - particle.delay)),
      );
      x += particle.scatterX * localProgress;
      y += particle.scatterY * localProgress;
      scale = 1 - 0.3 * localProgress;
      opacity = 1 - 0.2 * localProgress;
    } else if (phase === "assemble") {
      const localProgress = Math.max(
        0,
        Math.min(1, (progress - particle.delay) / (1 - particle.delay)),
      );
      x += particle.fromX + (particle.toX - particle.fromX) * localProgress;
      y += particle.fromY + (particle.toY - particle.fromY) * localProgress;
      scale = particle.fromScale + (particle.toScale - particle.fromScale) * localProgress;
      opacity =
        particle.fromOpacity +
        (particle.toOpacity - particle.fromOpacity) * localProgress;
      color = localProgress < 0.5 ? particle.fromColor : particle.toColor;
    }

    const size = particleSize * scale;
    context.globalAlpha = opacity;
    context.fillStyle = color;
    context.fillRect(
      x + (particleSize - size) / 2,
      y + (particleSize - size) / 2,
      size,
      size,
    );
  });

  context.globalAlpha = 1;
};

export const createPageParticles = (pageElement) => {
  const scrollArea = pageElement.closest(".main-wrapper");
  const pageBounds = pageElement.getBoundingClientRect();
  const viewBounds = scrollArea?.getBoundingClientRect();

  if (!viewBounds) {
    return null;
  }

  const left = Math.max(pageBounds.left, viewBounds.left);
  const top = Math.max(pageBounds.top, viewBounds.top);
  const width = Math.min(pageBounds.right, viewBounds.right) - left;
  const height = Math.min(pageBounds.bottom, viewBounds.bottom) - top;

  if (width <= 0 || height <= 0) {
    return null;
  }

  const layer = document.createElement("canvas");
  layer.className = "page-transition-particle-layer";
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  layer.width = Math.ceil(width * pixelRatio);
  layer.height = Math.ceil(height * pixelRatio);
  layer.dataset.pixelRatio = String(pixelRatio);
  Object.assign(layer.style, {
    left: `${left}px`,
    top: `${top}px`,
    width: `${width}px`,
    height: `${height}px`,
  });

  const particles = [];

  for (let y = 0, row = 0; y < height; y += particleGap, row += 1) {
    for (let x = 0, column = 0; x < width; x += particleGap, column += 1) {
      const sample = document.elementFromPoint(
        left + x + particleSize / 2,
        top + y + particleSize / 2,
      );

      particles.push({
        x,
        y,
        color: getParticleColor(sample, row, column),
        delay: Math.random() * 0.22,
        scatterX: (Math.random() - 0.5) * 56,
        scatterY: (Math.random() - 0.5) * 44,
      });
    }
  }

  document.body.appendChild(layer);
  drawPageParticles(layer, particles, 0, "source");
  return { layer, particles };
};
