import { face } from './state/face.js';
import { illustration } from './state/illustration.js';

self.onmessage = ({ data: { gray, w, h, smoothing, box } }) => {
  const region = box === undefined ? face(gray, w, h) : box;
  self.postMessage({ box: region, result: illustration(gray, w, h, smoothing, region) });
};
