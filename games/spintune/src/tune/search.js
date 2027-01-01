/** Finds tunes by title, composer or what they are known from. Pure. */
const plain = (text) => text.normalize('NFD').replace(/[\u0300-\u036f’'“”,.!-]/g, '').toLowerCase();

/** @returns {object[]} tunes that contain every word, in any order and without accents */
export function findTunes(tunes, query) {
  const words = plain(query).split(/\s+/).filter(Boolean);
  return tunes.filter((t) => { const text = plain(`${t.title} ${t.by} ${t.clue ?? ''}`); return words.every((w) => text.includes(w)); });
}
