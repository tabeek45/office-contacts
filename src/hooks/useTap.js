import { useRef, useCallback } from 'react';

/**
 * reliable tap handler that distinguishes between scrolling and tapping.
 * Prevents accidental triggers during scroll while maintaining instant response on tap.
 * @param {Function} onTap - The function to call on a valid tap.
 * @param {number} threshold - Movement threshold in pixels (default 10px).
 * @returns {object} Event handlers to spread onto the element.
 */
export const useTap = (onTap, threshold = 10) => {
  const startPos = useRef({ x: 0, y: 0 });
  const isScrolling = useRef(false);
  const isTouching = useRef(false);

  const handleTouchStart = useCallback((e) => {
    // Only track single touch points
    if (e.touches.length !== 1) return;

    const touch = e.touches[0];
    startPos.current = { x: touch.pageX, y: touch.pageY };
    isScrolling.current = false;
    isTouching.current = true;
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (isScrolling.current || !isTouching.current) return;

    const touch = e.touches[0];
    const dx = Math.abs(touch.pageX - startPos.current.x);
    const dy = Math.abs(touch.pageY - startPos.current.y);

    if (dx > threshold || dy > threshold) {
      isScrolling.current = true;
    }
  }, [threshold]);

  const handleTouchEnd = useCallback((e) => {
    if (!isTouching.current) return;
    isTouching.current = false;

    if (!isScrolling.current) {
      // It was a tap, not a scroll
      if (e.cancelable) {
        e.preventDefault(); // Prevent mouse compatibility events to avoid double-fire
      }
      onTap(e);
    }
  }, [onTap]);

  const handleClick = useCallback((e) => {
    // This handler will only fire for:
    // 1. Mouse clicks (since we preventDefault on touch)
    // 2. Touch clicks where preventDefault failed (rare, but safe to handle)
    // We can rely on standard click for non-touch interaction.
    onTap(e);
  }, [onTap]);

  return {
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchEnd,
    onClick: handleClick,
    // Ensure we don't accidentally trigger onPointerDown if it's still lying around
    onPointerDown: undefined 
  };
};
