// Draft only: no production routing or publication authorization.
// Angles are measured clockwise from 12 o'clock. SVG y increases downwards.
const plain = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const err = code => { throw new Error(code); };
const allowed = (obj, keys, code) => {
  if (!plain(obj) || Object.keys(obj).some(k => !keys.includes(k))) err(code);
};
const dist = (a,b) => Math.abs(((a-b+540)%360)-180);
const point = (angle, radius=1) => {
  const r = angle * Math.PI / 180;
  return [radius * Math.sin(r), -radius * Math.cos(r)];
};

// Deliberately narrow first contract: full minutes, named A/B/P and O,
// one P in the open 12-to-1 arc, two chords. Near-overlaps are refused.
export function clockModel(clock) {
  allowed(clock, ['hour','minute','pClockDegrees','names'], 'CLOCK_PLAN_INVALID');
  const {hour,minute,pClockDegrees} = clock;
  if (!Number.isInteger(hour) || hour < 1 || hour > 12 ||
      !Number.isInteger(minute) || minute < 0 || minute > 59) err('CLOCK_TIME_INVALID');
  if (!Number.isFinite(pClockDegrees) || pClockDegrees <= 0 || pClockDegrees >= 30)
    err('CLOCK_P_POSITION_UNSUPPORTED');
  allowed(clock.names, ['center','hour','minute','p'], 'CLOCK_NAMES_INVALID');
  const names = Object.values(clock.names);
  if (names.length !== 4 || names.some(n => typeof n !== 'string' || !/^[A-Z]$/.test(n)) || new Set(names).size !== 4)
    err('CLOCK_NAMES_INVALID');
  const a = ((hour % 12) * 30 + minute / 2) % 360, b = minute * 6, p = pClockDegrees;
  if (dist(a,b) < 12 || dist(a,p) < 12 || dist(b,p) < 12) err('CLOCK_POINTS_TOO_CLOSE');
  // P must be on the major arc AB: the illustrated angle intercepts the minor arc.
  if (Math.abs(dist(a,p)+dist(p,b)-dist(a,b)) < 1e-8) err('CLOCK_P_ON_MINOR_ARC_UNSUPPORTED');
  return {hour,minute,names:{...clock.names}, angles:{hour:a,minute:b,p},
    points:{center:[0,0],hour:point(a),minute:point(b),p:point(p)},
    handEnds:{hour:point(a,0.55),minute:point(b,0.73)}};
}
