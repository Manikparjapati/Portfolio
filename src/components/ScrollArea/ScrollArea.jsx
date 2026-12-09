import { useCallback, useEffect, useRef, useState } from "react";
import "./scrollArea.css";

const ScrollArea = ({ children }) => {
  const contentRef = useRef(null);
  const trackRef = useRef(null);
  const hideTimerRef = useRef(null);
  const dragRef = useRef(null);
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
    resizeObserver.observe(content);
    if (content.firstElementChild) {
      resizeObserver.observe(content.firstElementChild);
    }
    updateScrollbar();

    return () => {
      resizeObserver.disconnect();
      window.clearTimeout(hideTimerRef.current);
    };
  }, [updateScrollbar]);

  return (
    <div className="scroll-area">
      <main
        ref={contentRef}
        id="main-content"
        className="main-wrapper"
        aria-label="Main content"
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
