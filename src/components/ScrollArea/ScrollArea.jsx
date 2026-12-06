import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "./scrollArea.css";

const ScrollArea = ({ children }) => {
  const contentRef = useRef(null);
  const trackRef = useRef(null);
  const hideTimerRef = useRef(null);
  const dragRef = useRef(null);
  const scrollTweenRef = useRef(null);
  const scrollTargetRef = useRef(null);
  const [scrollbar, setScrollbar] = useState({
    hasOverflow: false,
    isVisible: false,
    thumbHeight: 0,
    thumbTop: 0,
  });

  const updateScrollbar = useCallback((show = false) => {
    const content = contentRef.current;
    const track = trackRef.current;

    if (!content || !track) {
      return;
    }

    const hasOverflow = content.scrollHeight > content.clientHeight + 1;
    const trackHeight = track.clientHeight;
    const thumbHeight = hasOverflow
      ? Math.min(
          trackHeight,
          Math.max(28, (content.clientHeight / content.scrollHeight) * trackHeight),
        )
      : trackHeight;
    const scrollRange = content.scrollHeight - content.clientHeight;
    const thumbTravel = trackHeight - thumbHeight;
    const thumbTop =
      scrollRange > 0 ? (content.scrollTop / scrollRange) * thumbTravel : 0;

    setScrollbar((current) => ({
      hasOverflow,
      isVisible: hasOverflow && (show || current.isVisible),
      thumbHeight,
      thumbTop,
    }));
  }, []);

  const showScrollbar = useCallback(() => {
    setScrollbar((current) => ({ ...current, isVisible: current.hasOverflow }));
    window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => {
      setScrollbar((current) => ({ ...current, isVisible: false }));
    }, 2000);
  }, []);

  const handleScroll = () => {
    updateScrollbar(true);
    showScrollbar();
  };

  const handlePointerDown = (event) => {
    const content = contentRef.current;

    if (!content) {
      return;
    }

    scrollTweenRef.current?.kill();
    scrollTweenRef.current = null;
    scrollTargetRef.current = null;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startScrollTop: content.scrollTop,
    };
    showScrollbar();
  };

  const handlePointerMove = (event) => {
    const content = contentRef.current;
    const track = trackRef.current;
    const drag = dragRef.current;

    if (!content || !track || !drag || drag.pointerId !== event.pointerId) {
      return;
    }

    const trackHeight = track.clientHeight;
    const thumbHeight = Math.min(
      trackHeight,
      Math.max(28, (content.clientHeight / content.scrollHeight) * trackHeight),
    );
    const thumbTravel = trackHeight - thumbHeight;
    const scrollRange = content.scrollHeight - content.clientHeight;

    if (thumbTravel > 0) {
      content.scrollTop =
        drag.startScrollTop +
        ((event.clientY - drag.startY) / thumbTravel) * scrollRange;
    }
  };

  const handlePointerUp = (event) => {
    if (dragRef.current?.pointerId === event.pointerId) {
      dragRef.current = null;
    }
  };

  useEffect(() => {
    const content = contentRef.current;

    if (!content) {
      return undefined;
    }

    const resizeObserver = new ResizeObserver(() => updateScrollbar());
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const handleWheel = (event) => {
      if (reducedMotion || event.ctrlKey || event.metaKey || event.deltaY === 0) {
        return;
      }

      const maxScroll = content.scrollHeight - content.clientHeight;

      if (maxScroll <= 0) {
        return;
      }

      const delta =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * content.clientHeight
            : event.deltaY;
      const currentTarget = scrollTargetRef.current ?? content.scrollTop;
      const target = Math.min(maxScroll, Math.max(0, currentTarget + delta));

      if (target === currentTarget) {
        if (scrollTweenRef.current) {
          event.preventDefault();
        }
        return;
      }

      event.preventDefault();
      scrollTargetRef.current = target;
      scrollTweenRef.current?.kill();
      scrollTweenRef.current = gsap.to(content, {
        scrollTop: target,
        duration: 0.65,
        ease: "power2.out",
        onComplete: () => {
          if (scrollTargetRef.current === target) {
            scrollTargetRef.current = null;
            scrollTweenRef.current = null;
          }
        },
      });
    };
    const handleKeyDown = (event) => {
      if (
        ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(
          event.key,
        )
      ) {
        scrollTweenRef.current?.kill();
        scrollTweenRef.current = null;
        scrollTargetRef.current = null;
      }
    };

    resizeObserver.observe(content);
    if (content.firstElementChild) {
      resizeObserver.observe(content.firstElementChild);
    }
    content.addEventListener("wheel", handleWheel, { passive: false });
    content.addEventListener("keydown", handleKeyDown);
    updateScrollbar();

    return () => {
      resizeObserver.disconnect();
      content.removeEventListener("wheel", handleWheel);
      content.removeEventListener("keydown", handleKeyDown);
      scrollTweenRef.current?.kill();
      scrollTweenRef.current = null;
      scrollTargetRef.current = null;
      window.clearTimeout(hideTimerRef.current);
    };
  }, [updateScrollbar]);

  return (
    <div className="scroll-area">
      <main
        ref={contentRef}
        className="main-wrapper"
        onScroll={handleScroll}
        tabIndex={0}
      >
        {children}
      </main>
      <div
        ref={trackRef}
        className={`custom-scrollbar${scrollbar.isVisible ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        <div
          className="custom-scrollbar-thumb"
          style={{
            height: `${scrollbar.thumbHeight}px`,
            transform: `translateY(${scrollbar.thumbTop}px)`,
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        />
      </div>
    </div>
  );
};

export default ScrollArea;
