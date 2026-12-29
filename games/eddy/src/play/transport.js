/** Where the music is. Pure: a transport ties one tick to one moment of a clock, at a tempo. */
export const ticksPerSecond = (tempo) => (tempo * 4) / 60;
export const startAt = (tick, time, tempo) => ({ tick, time, rate: ticksPerSecond(tempo) });
export const tickAt = (t, time) => t.tick + (time - t.time) * t.rate;
export const timeOf = (t, tick) => t.time + (tick - t.tick) / t.rate;
/** A new tempo from now on, without a jump. */
export const retime = (t, time, tempo) => startAt(tickAt(t, time), time, tempo);
