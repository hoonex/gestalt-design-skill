/* Safe polygon for hover menus — the pointer may leave the trigger in any
 * direction as long as it is heading for the popup.
 *
 * The fault: a submenu closes the moment the pointer leaves its trigger, so the
 * diagonal path to the last item crosses a sibling and the menu disappears
 * under the hand. A close delay fixes the path but leaves every sibling feeling
 * half a second late. A safe triangle fixes the diagonal but fails when the
 * popup sits under a wide trigger and when the pointer stops inside it.
 *
 * Source: Diego Haz (2026-12-03), "I ran 3 pointer paths against 4 ways to keep
 * a hover menu open"; ariakit/ariakit SafePolygon. The 50 ms wait comes from
 * Deber et al., CHI 2015: people began to notice input latency at about 55 ms
 * for a drag and 96 ms for a tap, so a stop this short stays below notice.
 *
 * Three rules the implementation follows:
 *   1. Connect the pointer to all four corners of the popup, not three. A
 *      triangle misses the path when the popup opens under a wide trigger.
 *   2. Redraw the shape on every move, so a pointer that turns away is out at
 *      once instead of being kept alive by a stale polygon.
 *   3. When the pointer stops inside the shape, wait 50 ms and then let the
 *      item under it respond. Without this the item beneath a resting pointer
 *      never receives an enter event, which is the defect a naive safe area
 *      introduces.
 *
 * Usage:
 *   import { safePolygon } from "./safe-polygon.js";
 *   const control = safePolygon({
 *     container: menuList,     // the list that holds trigger and siblings
 *     popup: submenu,          // the panel to reach
 *     onExit: () => close(),   // pointer turned away from the popup
 *   });
 *   trigger.addEventListener("pointerenter", () => { open(); control.start(); });
 *   control.stop();
 */

const STOP_DELAY = 50;

export function pointInPolygon(x, y, points) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    // A point exactly on an edge counts as inside: Safari reports the pointer
    // on the boundary often enough that excluding it breaks nested menus.
    const onEdge =
      (yi === yj && y === yi && x >= Math.min(xi, xj) && x <= Math.max(xi, xj)) ||
      (xi === xj && x === xi && y >= Math.min(yi, yj) && y <= Math.max(yi, yj));
    if (onEdge) return true;
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

export function hull(points) {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (pts.length < 3) return pts;
  const cross = (o, a, b) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower.at(-2), lower.at(-1), p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper = [];
  for (const p of pts.reverse()) {
    while (upper.length >= 2 && cross(upper.at(-2), upper.at(-1), p) <= 0) upper.pop();
    upper.push(p);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

export function safePolygon({ container, popup, onExit, stopDelay = STOP_DELAY }) {
  let active = false;
  let pointer = null;
  let timer = 0;
  let held = false;

  const corners = () => {
    const r = popup.getBoundingClientRect();
    return [
      [r.left, r.top],
      [r.right, r.top],
      [r.right, r.bottom],
      [r.left, r.bottom],
    ];
  };

  const release = () => {
    if (!held) return;
    held = false;
    container.style.pointerEvents = "";
    popup.style.pointerEvents = "";
  };

  // Inside the shape, siblings must not answer the pointer yet; the popup must.
  // Ariakit calls this pointer-events on approach.
  const hold = () => {
    if (held) return;
    held = true;
    container.style.pointerEvents = "none";
    popup.style.pointerEvents = "auto";
  };

  const onMove = (event) => {
    if (!active) return;
    if (event.pointerType === "touch") return;
    pointer = [event.clientX, event.clientY];
    const shape = hull([pointer, ...corners()]);
    if (!pointInPolygon(pointer[0], pointer[1], shape)) {
      release(); // turning away is answered at once, not after a delay
      onExit?.();
      return;
    }
    hold();
    clearTimeout(timer);
    timer = setTimeout(() => {
      release(); // the item under the resting pointer may answer now
    }, stopDelay);
  };

  const start = () => {
    active = true;
    document.addEventListener("pointermove", onMove, { passive: true });
  };

  const stop = () => {
    active = false;
    clearTimeout(timer);
    release();
    document.removeEventListener("pointermove", onMove);
  };

  return { start, stop };
}

/* What this does not do, and what to add before shipping:
 *   - Keyboard: the popup still needs focus management; a safe area is a
 *     pointer-only affordance.
 *   - Touch: a tap opens, a second tap closes, and the polygon never runs.
 *   - Nested popups: each level needs its own instance, or the far corner of the
 *     deepest panel is outside the parent's shape.
 *   - The 50 ms wait must not delay a press: cancel the timer on pointerdown.
 *
 * Acceptance, the three paths from the source post:
 *   1. Diagonal — trigger to the last item of the popup, crossing siblings.
 *   2. Stop — the same move, stopping on a sibling: that sibling must respond
 *      after the 50 ms, not be ignored.
 *   3. Hover card — the end of a wide trigger straight to a button in the card.
 */
