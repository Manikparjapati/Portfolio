import { useEffect, useRef, useState } from "react";
import Matter from "matter-js";

const technologies = [
  {
    name: "HTML5",
    logo: `${import.meta.env.BASE_URL}tech-icons/html5.svg`,
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
  },
  {
    name: "CSS3",
    logo: `${import.meta.env.BASE_URL}tech-icons/css3.svg`,
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
  },
  {
    name: "SCSS",
    logo: `${import.meta.env.BASE_URL}tech-icons/scss.svg`,
    url: "https://sass-lang.com/",
  },
  {
    name: "JavaScript",
    logo: `${import.meta.env.BASE_URL}tech-icons/javascript.svg`,
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    name: "React",
    logo: `${import.meta.env.BASE_URL}tech-icons/react.svg`,
    url: "https://react.dev/",
  },
  {
    name: "Node.js",
    logo: `${import.meta.env.BASE_URL}tech-icons/nodejs.svg`,
    url: "https://nodejs.org/",
  },
  {
    name: "GSAP",
    logo: `${import.meta.env.BASE_URL}tech-icons/gsap.svg`,
    url: "https://gsap.com/",
  },
  {
    name: "Barba.js",
    logo: `${import.meta.env.BASE_URL}tech-icons/barba.png`,
    url: "https://barba.js.org/",
  },
  {
    name: "Lenis",
    logo: `${import.meta.env.BASE_URL}tech-icons/lenis.png`,
    url: "https://lenis.darkroom.engineering/",
  },
  {
    name: "Swiper",
    logo: `${import.meta.env.BASE_URL}tech-icons/swiper.svg`,
    url: "https://swiperjs.com/",
  },
  {
    name: "Splide",
    logo: `${import.meta.env.BASE_URL}tech-icons/splide.png`,
    url: "https://splidejs.com/",
  },
  {
    name: "Figma",
    logo: `${import.meta.env.BASE_URL}tech-icons/figma.svg`,
    url: "https://www.figma.com/",
  },
  {
    name: "Finsweet",
    logo: `${import.meta.env.BASE_URL}tech-icons/finsweet.png`,
    url: "https://finsweet.com/",
  },
  {
    name: "Webflow",
    logo: `${import.meta.env.BASE_URL}tech-icons/webflow.svg`,
    url: "https://webflow.com/",
  },
  {
    name: "WordPress",
    logo: `${import.meta.env.BASE_URL}tech-icons/wordpress.svg`,
    url: "https://wordpress.org/",
  },
];

// Responsive icon size based on screen width
const getIconSize = () => {
  if (typeof window === "undefined") return 60;
  if (window.innerWidth < 480) return 44;
  if (window.innerWidth < 768) return 52;
  return 60;
};

const getWallSize = () => {
  if (typeof window === "undefined") return 160;
  if (window.innerWidth < 480) return 120;
  if (window.innerWidth < 768) return 140;
  return 160;
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const SkillsSection = () => {
  const cardRef = useRef(null);
  const iconRefs = useRef([]);
  const [iconSize, setIconSize] = useState(getIconSize());
  const [wallSize, setWallSize] = useState(getWallSize());
  const physicsRef = useRef({
    bodies: [],
    width: 0,
    height: 0,
    drag: null,
    cursor: { active: false, x: 0, y: 0 },
  });
  const draggedRef = useRef(false);
  const suppressClickTimerRef = useRef(null);

  // Update responsive sizes on window resize
  useEffect(() => {
    const handleResize = () => {
      setIconSize(getIconSize());
      setWallSize(getWallSize());
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.clearTimeout(suppressClickTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const engine = Matter.Engine.create();
    engine.gravity.y = 1.1;

    const runner = Matter.Runner.create();
    const bodies = technologies.map((_, index) => {
      const columns = Math.max(1, Math.floor(card.clientWidth / (iconSize + 8)));
      const column = index % columns;
      const row = Math.floor(index / columns);
      const x = ((column + 0.5) / columns) * card.clientWidth;
      const y = 24 + row * (iconSize + 8);

      return Matter.Bodies.rectangle(x, y, iconSize, iconSize, {
        chamfer: { radius: 12 },
        restitution: 0.55,
        friction: 0.08,
        frictionAir: 0.012,
        density: 0.001,
      });
    });

    let bounds = [];
    const setBounds = () => {
      const w = card.clientWidth;
      const h = card.clientHeight;
      physicsRef.current.width = w;
      physicsRef.current.height = h;
      bounds.forEach((bound) => Matter.Composite.remove(engine.world, bound));
      bounds = [
        Matter.Bodies.rectangle(
          w / 2,
          h + wallSize / 2,
          w + wallSize * 2,
          wallSize,
          { isStatic: true },
        ),
        Matter.Bodies.rectangle(
          -wallSize / 2,
          h / 2,
          wallSize,
          h + wallSize * 2,
          { isStatic: true },
        ),
        Matter.Bodies.rectangle(
          w + wallSize / 2,
          h / 2,
          wallSize,
          h + wallSize * 2,
          { isStatic: true },
        ),
        Matter.Bodies.rectangle(
          w / 2,
          -wallSize / 2,
          w + wallSize * 2,
          wallSize,
          { isStatic: true },
        ),
      ];
      Matter.Composite.add(engine.world, bounds);

      bodies.forEach((body) => {
        const inset = iconSize / 2 + 4;
        const x = Math.min(w - inset, Math.max(inset, body.position.x));
        const y = Math.min(h - inset, Math.max(inset, body.position.y));
        Matter.Body.setPosition(body, { x, y });
      });
    };

    physicsRef.current.bodies = bodies;

    const updateIcons = () => {
      const drag = physicsRef.current.drag;
      const cursor = physicsRef.current.cursor;
      const w = physicsRef.current.width;
      const h = physicsRef.current.height;
      if (drag) {
        const body = bodies[drag.index];
        const position = {
          x: drag.targetX + drag.offsetX,
          y: drag.targetY + drag.offsetY,
        };
        Matter.Body.setPosition(body, position);
        Matter.Body.setVelocity(body, { x: 0, y: 0 });
        body.positionPrev.x = position.x;
        body.positionPrev.y = position.y;
      }

      bodies.forEach((body, index) => {
        const icon = iconRefs.current[index];
        if (!icon) return;

        if (cursor.active && drag?.index !== index) {
          const deltaX = body.position.x - cursor.x;
          const deltaY = body.position.y - cursor.y;
          const distance = Math.hypot(deltaX, deltaY);
          const radius = 150;
          if (distance < radius) {
            const angle =
              distance > 0.001
                ? Math.atan2(deltaY, deltaX)
                : ((index * 137.5) % 360) * (Math.PI / 180);
            const strength = 0.045 * (1 - distance / radius);
            Matter.Body.applyForce(body, body.position, {
              x: Math.cos(angle) * strength,
              y: Math.sin(angle) * strength,
            });
          }
        }

        const angle = body.angle;
        const halfExtent =
          ((Math.abs(Math.cos(angle)) + Math.abs(Math.sin(angle))) * iconSize) /
            2 +
          2;
        const x = Math.min(
          w - halfExtent,
          Math.max(halfExtent, body.position.x),
        );
        const y = Math.min(
          h - halfExtent,
          Math.max(halfExtent, body.position.y),
        );
        if (x !== body.position.x || y !== body.position.y) {
          Matter.Body.setPosition(body, { x, y });
          body.positionPrev.x = x;
          body.positionPrev.y = y;
          Matter.Body.setVelocity(body, { x: 0, y: 0 });
        }

        icon.style.transform =
          `translate3d(${body.position.x - iconSize / 2}px, ` +
          `${body.position.y - iconSize / 2}px, 0) rotate(${body.angle}rad)`;
      });
    };

    Matter.Composite.add(engine.world, bodies);
    Matter.Events.on(engine, "afterUpdate", updateIcons);
    setBounds();
    Matter.Runner.run(runner, engine);

    const resizeObserver = new ResizeObserver(setBounds);
    resizeObserver.observe(card);

    return () => {
      resizeObserver.disconnect();
      Matter.Runner.stop(runner);
      Matter.Events.off(engine, "afterUpdate", updateIcons);
      Matter.Engine.clear(engine);
      physicsRef.current = {
        bodies: [],
        width: 0,
        height: 0,
        drag: null,
        cursor: { active: false, x: 0, y: 0 },
      };
    };
  }, [iconSize, wallSize]);

  const getPointerPosition = (event) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const { width, height } = physicsRef.current;
    return {
      x: ((event.clientX - rect.left) / rect.width) * width,
      y: ((event.clientY - rect.top) / rect.height) * height,
    };
  };

  const handlePointerDown = (event) => {
    if (event.button !== 0) return;

    const icon = event.target.closest(".gravity-item");
    const position = getPointerPosition(event);
    const bodies = physicsRef.current.bodies;
    const nearestIndex = bodies.reduce(
      (nearest, body, index) => {
        const distance = Math.hypot(
          body.position.x - position.x,
          body.position.y - position.y,
        );
        return distance < nearest.distance
          ? { index, distance }
          : nearest;
      },
      { index: -1, distance: Infinity },
    );
    const index = icon ? Number(icon.dataset.index) : nearestIndex.index;
    if (!icon && nearestIndex.distance > 110) return;

    const body = bodies[index];
    if (!body) return;

    window.clearTimeout(suppressClickTimerRef.current);
    draggedRef.current = false;
    physicsRef.current.cursor = { ...position, active: true };
    physicsRef.current.drag = {
      index,
      pointerId: event.pointerId,
      offsetX: body.position.x - position.x,
      offsetY: body.position.y - position.y,
      targetX: position.x,
      targetY: position.y,
      startX: position.x,
      startY: position.y,
      lastX: position.x,
      lastY: position.y,
      lastTime: event.timeStamp,
      velocityX: 0,
      velocityY: 0,
      moved: false,
      pointerTarget: icon || event.currentTarget,
    };
    physicsRef.current.drag.pointerTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const position = getPointerPosition(event);
    physicsRef.current.cursor = { ...position, active: true };

    const drag = physicsRef.current.drag;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = position.x - drag.lastX;
    const deltaY = position.y - drag.lastY;
    const elapsed = event.timeStamp - drag.lastTime;
    if (elapsed > 0 && Math.hypot(deltaX, deltaY) > 0) {
      const velocityScale = 1000 / 60 / elapsed;
      drag.velocityX = clamp(deltaX * velocityScale, -32, 32);
      drag.velocityY = clamp(deltaY * velocityScale, -32, 32);
    }

    drag.targetX = position.x;
    drag.targetY = position.y;
    drag.lastX = position.x;
    drag.lastY = position.y;
    drag.lastTime = event.timeStamp;
    drag.moved ||= Math.hypot(position.x - drag.startX, position.y - drag.startY) > 6;
  };

  const handlePointerLeave = () => {
    if (!physicsRef.current.drag) {
      physicsRef.current.cursor.active = false;
    }
  };

  const finishDrag = (event, cancelled = false) => {
    handlePointerMove(event);
    const drag = physicsRef.current.drag;
    if (!drag || drag.pointerId !== event.pointerId) return;

    physicsRef.current.drag = null;
    const body = physicsRef.current.bodies[drag.index];
    Matter.Body.setVelocity(body, {
      x: cancelled ? 0 : drag.velocityX,
      y: cancelled ? 0 : drag.velocityY,
    });
    Matter.Body.setAngularVelocity(
      body,
      cancelled ? 0 : clamp(drag.velocityX * 0.004, -0.2, 0.2),
    );

    draggedRef.current = drag.moved;
    if (drag.moved) {
      suppressClickTimerRef.current = window.setTimeout(() => {
        draggedRef.current = false;
      }, 500);
    }

    if (drag.pointerTarget.hasPointerCapture(event.pointerId)) {
      drag.pointerTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleIconClick = (event) => {
    if (draggedRef.current) {
      event.preventDefault();
      draggedRef.current = false;
      window.clearTimeout(suppressClickTimerRef.current);
    }
  };

  return (
    <section className="page-view skills-section" aria-labelledby="skills-title">
      <div className="skills-layout">
        <div
          className="gravity-card glass-card"
          ref={cardRef}
          style={{ "--gravity-icon-size": `${iconSize}px` }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={(event) => finishDrag(event, true)}
          onPointerLeave={handlePointerLeave}
        >
          {technologies.map((technology, index) => (
            <a
              className="gravity-item"
              href={technology.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${technology.name} official website, opens in a new tab`}
              title={technology.name}
              key={technology.name}
              data-index={index}
              ref={(element) => {
                iconRefs.current[index] = element;
              }}
              onClick={handleIconClick}
            >
              <img
                src={technology.logo}
                alt=""
                width={iconSize}
                height={iconSize}
                draggable="false"
                decoding="async"
                loading="lazy"
              />
            </a>
          ))}
        </div>
        <div className="skills-copy">
          <h2 id="skills-title" className="heading-style-h2">
            Skills &amp; Technologies
          </h2>
          <p className="text-size-regular">
            From responsive interfaces to smooth motion, these are the tools I
            use to turn ideas into polished digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;