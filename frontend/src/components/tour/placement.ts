// Where the tour popover goes: the first side of the target it fits on
// (below, above, right, left), else the middle of the screen — always kept
// inside the viewport. Pure so it can be tested without a DOM.

export interface Box {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface Size {
  width: number;
  height: number;
}

export function placePopover(target: Box | null, pop: Size, view: Size, gap = 12, edge = 12) {
  let top = (view.height - pop.height) / 2;
  let left = (view.width - pop.width) / 2;

  if (target) {
    const bottom = target.top + target.height;
    const right = target.left + target.width;
    const side = [
      { fits: bottom + gap + pop.height <= view.height - edge, top: bottom + gap, left: target.left },
      { fits: target.top - gap - pop.height >= edge, top: target.top - gap - pop.height, left: target.left },
      { fits: right + gap + pop.width <= view.width - edge, top: target.top, left: right + gap },
      { fits: target.left - gap - pop.width >= edge, top: target.top, left: target.left - gap - pop.width },
    ].find((s) => s.fits);
    if (side) ({ top, left } = side);
  }

  const clamp = (v: number, max: number) => Math.max(edge, Math.min(v, max));
  return {
    top: clamp(top, view.height - pop.height - edge),
    left: clamp(left, view.width - pop.width - edge),
  };
}
