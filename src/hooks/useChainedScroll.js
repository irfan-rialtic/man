import { useRef } from "react";

const INERTIA_GRACE_MS = 250;

// For a scrollable box inside a snap-scrolling page (jquery-scrollify).
//
// The box scrolls first. Once it reaches its top/bottom - or if it doesn't overflow at all -
// the wheel/touch event is allowed through, so the page snaps to the next/previous section.
// (The old "no-scrollify" class blocked page navigation completely while the pointer was
// over the box, so you could get stuck on a section.)
//
// Usage: const scroll = useChainedScroll();  <div ref={scroll.ref} onWheel={scroll.onWheel} ... />
export default function useChainedScroll() {
  const ref = useRef(null);
  const lastInnerScroll = useRef(0);
  const touchStartY = useRef(0);
  const touchScrolledBox = useRef(false);

  // dir: 1 = toward the bottom, -1 = toward the top
  const canScroll = (dir) => {
    const el = ref.current;
    if (!el) return false;
    return dir > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0;
  };

  const onWheel = (e) => {
    if (e.ctrlKey) return; // pinch-zoom
    const dir = Math.sign(e.deltaY);
    if (!dir) return;

    const now = performance.now();
    if (canScroll(dir)) {
      lastInnerScroll.current = now;
      e.stopPropagation(); // hide it from the page-snapping script; the box scrolls natively
    } else if (now - lastInnerScroll.current < INERTIA_GRACE_MS) {
      // The tail of a trackpad swipe that was scrolling the box shouldn't flip the section
      lastInnerScroll.current = now;
      e.stopPropagation();
    }
  };

  const onTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY;
    touchScrolledBox.current = false;
  };

  const onTouchMove = (e) => {
    const dy = touchStartY.current - e.touches[0].clientY; // > 0: finger moving up = scroll down
    if (!dy) return;
    if (canScroll(Math.sign(dy))) touchScrolledBox.current = true;
    // Once a gesture has scrolled the box, the whole gesture belongs to the box
    if (touchScrolledBox.current) e.stopPropagation();
  };

  const onTouchEnd = (e) => {
    if (touchScrolledBox.current) e.stopPropagation();
  };

  return { ref, onWheel, onTouchStart, onTouchMove, onTouchEnd };
}
