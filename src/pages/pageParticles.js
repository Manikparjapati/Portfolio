const particleGap = 14;

const getParticleColor = (sample, row, column) => {
  const accent = sample?.closest(
    ".page-eyebrow, .page-section-number, .home-about-label, .home-about-year, .freelance-label",
  );
  const heading = sample?.closest("h1, h2, h3");
  const paragraph = sample?.closest(
    ".page-intro, .page-section-card p, .home-hero-description, .home-hero-tagline, .home-about-story p, .home-about-detail p, .freelance-service p, .freelance-approach p",
  );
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

    const size = particle.size * scale;
    context.globalAlpha = opacity;
    context.fillStyle = color;
    context.beginPath();
    context.arc(
      x + particle.size / 2,
      y + particle.size / 2,
      size / 2,
      0,
      Math.PI * 2,
    );
    context.fill();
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
      const size = 1.5 + Math.random() * 1.5;
      const offsetX = (Math.random() - 0.5) * 2;
      const offsetY = (Math.random() - 0.5) * 2;
      const sample = document.elementFromPoint(
        left + x + size / 2,
        top + y + size / 2,
      );
      const centerX = x + size / 2 - width / 2;
      const centerY = y + size / 2 - height / 2;
      const angle =
        Math.atan2(centerY, centerX) + (Math.random() - 0.5) * 0.7;
      const travel = 24 + Math.random() * 58;

      particles.push({
        x: x + offsetX,
        y: y + offsetY,
        size,
        color: getParticleColor(sample, row, column),
        delay: Math.random() * 0.22,
        scatterX: Math.cos(angle) * travel,
        scatterY: Math.sin(angle) * travel,
      });
    }
  }

  document.body.appendChild(layer);
  drawPageParticles(layer, particles, 0, "source");
  return { layer, particles };
};
