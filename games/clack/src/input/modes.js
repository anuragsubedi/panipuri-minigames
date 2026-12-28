/** What a finger may do in each mode. The one place that decides whether a touch can reach a build. Pure. */

/** The two halves of the game. View can look at anything and change nothing. */
export const MODES = {
  view: { name: 'View', icon: 'eye', about: 'Just looking. Nothing here can change' },
  sandbox: { name: 'Sandbox', icon: 'stack', about: 'Your own room' },
};

/**
 * @param {string} mode 'view' or 'sandbox'
 * @param {{playing: boolean, drawing: boolean, picked: string | null, under: string | null}} now  under: the piece below the finger
 * @returns {'camera' | 'draw' | 'piece'} what dragging one finger does
 */
export function dragDoes(mode, { playing, drawing, picked, under }) {
  if (playing || mode !== 'sandbox') return 'camera';
  if (drawing) return 'draw';
  // Only a piece that was picked first, so sliding the view across a build never carries it along.
  return picked && under === picked ? 'piece' : 'camera';
}

/** @returns {'push' | 'pick' | 'nothing'} what a tap does. In View only the Topple button can knock anything over. */
export function tapDoes(mode, { playing, drawing }) {
  if (mode !== 'sandbox') return 'nothing';
  if (playing) return 'push';
  return drawing ? 'nothing' : 'pick';
}
