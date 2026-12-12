import type { PointerEvent } from "react";

/** Where the pointer is inside the element, each axis 0-1 and clamped. */
export interface DragPosition {
  x: number;
  y: number;
}

const clampUnit = (value: number) => Math.min(Math.max(value, 0), 1);

function positionIn(e: PointerEvent<HTMLElement>): DragPosition {
  const box = e.currentTarget.getBoundingClientRect();
  return {
    x: clampUnit((e.clientX - box.left) / box.width),
    y: clampUnit((e.clientY - box.top) / box.height),
  };
}

/**
 * Pointer handlers that report the position on press and while dragging.
 * Capturing the pointer keeps the drag going when it leaves the element; the
 * element also needs `touch-action: none` so touch drags don't scroll.
 */
function usePointerDrag(onMove: (position: DragPosition) => void) {
  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      onMove(positionIn(e));
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
      onMove(positionIn(e));
    },
  };
}

export default usePointerDrag;
