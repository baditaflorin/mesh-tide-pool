/** As many cells as 80 by 80, on every screen. */
const CELLS = 80 * 80;

/**
 * The grid for a screen: square cells, so that a ring is a circle and not an oval, and the size of
 * the pool in units in which its area is 1, so that rings are equally fine on every shape of screen.
 */
export function gridFor(screenWidth: number, screenHeight: number) {
  const width = Math.sqrt(Math.max(1, screenWidth) / Math.max(1, screenHeight));
  const height = 1 / width;
  const side = Math.sqrt(CELLS);
  return {
    cols: Math.max(2, Math.round(side * width)),
    rows: Math.max(2, Math.round(side * height)),
    width,
    height,
  };
}
