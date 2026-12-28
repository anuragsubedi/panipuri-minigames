// Loaded only on play pages. Leave help, the hub and keyboard zoom alone.
const browserZoom = new URLSearchParams(location.search).get('zoom') === 'browser';
document.documentElement.classList.add(browserZoom ? 'browser-zoom' : 'play-touch');

if (!browserZoom) {
  // WebKit can start a gesture across two different hit targets. Keep
  // single touches native for scrolling, range inputs and other controls.
  const preventZoom = (event) => {
    if (event.cancelable && (!event.touches || event.touches.length > 1)) event.preventDefault();
  };
  for (const type of ['gesturestart', 'gesturechange', 'touchstart', 'touchmove']) {
    document.addEventListener(type, preventZoom, { passive: false, capture: true });
  }
}
