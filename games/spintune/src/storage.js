/** What Spintune remembers in this browser. Storage can be off or full, so every access is guarded. */
import { IMPORT } from './config.js';
const KEY = 'panipuri:spintune:mine';

/** Keeps only tunes that can be played. Pure. */
export function cleanTunes(list) {
  if (!Array.isArray(list)) return [];
  return list.map((t) => {
    const seconds = Number(t?.seconds), title = String(t?.title ?? '').trim().slice(0, IMPORT.titleLength);
    if (!title || !t.id || !(seconds >= 1 && seconds <= 60) || !Array.isArray(t.notes)) return null;
    const notes = t.notes.map((n) => { const [midi, at, length] = Array.isArray(n) ? n : []; return { midi, at, length }; }).filter((n) => n.midi >= 0 && n.midi <= 127 && n.at >= 0 && n.at < seconds && n.length > 0).sort((a, b) => a.at - b.at);
    return notes.length >= IMPORT.minNotes ? { id: String(t.id), pack: 'mine', title, by: 'Your tune', clue: '', notes, seconds } : null;
  }).filter(Boolean).slice(0, IMPORT.keep);
}
const round = (v) => Math.round(v * 1000) / 1000;
/** The short form that is stored. Pure. */
export const packTunes = (tunes) => tunes.map((t) => ({ id: t.id, title: t.title, seconds: round(t.seconds), notes: t.notes.map((n) => [n.midi, round(n.at), round(n.length)]) }));

export function loadMine() { try { return cleanTunes(JSON.parse(localStorage.getItem(KEY))); } catch { return []; } }
/** @returns {boolean} whether it was kept */
export function saveMine(tunes) { try { localStorage.setItem(KEY, JSON.stringify(packTunes(tunes))); return true; } catch { return false; } }
