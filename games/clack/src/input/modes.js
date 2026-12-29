/** What a finger may do with each tool. The one place that decides whether a touch can reach a build. Pure. */

/** The two halves of the game. View can look at anything and change nothing. */
export const MODES = {
  view: { name: 'View', icon: 'eye', about: 'Just looking. Nothing here can change' },
  sandbox: { name: 'Sandbox', icon: 'stack', about: 'Your own room' },
};

/** Sandbox tools. One is active at a time, and each uses a tap or a drag, so neither ever surprises. */
export const TOOLS = {
  select: { name: 'Select', icon: 'select', hint: 'Tap a piece to change it' },
  place: { name: 'Place', icon: 'one', hint: 'Tap to add one domino' },
  draw: { name: 'Draw', icon: 'draw', hint: 'Drag to draw a line' },
  erase: { name: 'Erase', icon: 'erase', hint: 'Tap or rub dominoes away' },
};

/**
 * @param {string} mode 'view', 'sandbox', or 'learn' for the tutorial
 * @param {{playing: boolean, tool: string, picked: string | null, under: string | null}} now  under: the piece below the finger
 * @returns {'camera' | 'draw' | 'erase' | 'mark' | 'piece'} what dragging one finger does
 */
export function dragDoes(mode, { playing, tool, picked, under }) {
  if (playing || mode === 'view') return 'camera';
  if (tool === 'draw' || tool === 'erase' || tool === 'mark') return tool;
  // Only a piece that was picked first, so sliding the view across a build never carries it along.
  // The tutorial's lines bend but stay put.
  return mode === 'sandbox' && tool === 'select' && picked && under === picked ? 'piece' : 'camera';
}

/**
 * In View only the Topple button can knock anything over.
 * @returns {'push' | 'pick' | 'place' | 'shape' | 'mark' | 'remind' | 'nothing'} what a tap does; 'remind' says how the tool works
 */
export function tapDoes(mode, { playing, tool }) {
  if (mode === 'view') return 'nothing';
  // A stage is won with one push, so later ones are off there.
  if (playing) return mode === 'learn' ? 'nothing' : 'push';
  return { select: 'pick', place: 'place', shape: 'shape', mark: 'mark', draw: 'remind' }[tool] ?? 'nothing';
}
