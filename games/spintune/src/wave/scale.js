/** The circle slider: small counts get most of its length, because that is where a tune appears. Pure. */
export const SLIDER = 100;
export const circlesAt = (value, max) => Math.max(1, Math.min(max, Math.round(max ** (value / SLIDER))));
export const sliderAt = (circles, max) => (SLIDER * Math.log(Math.max(1, circles))) / Math.log(max);
