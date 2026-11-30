import {Easing} from 'remotion';

export type Ease = (x: number) => number;
/** Équivalents des easings GSAP utilisés par les générateurs Hyperframes. */
export const E = {
  linear: ((x) => x) as Ease,
  expoOut: Easing.out(Easing.exp) as Ease,
  expoIn: Easing.in(Easing.exp) as Ease,
  p2Out: Easing.out(Easing.quad) as Ease,
  p2In: Easing.in(Easing.quad) as Ease,
  p2InOut: Easing.inOut(Easing.quad) as Ease,
  p3In: Easing.in(Easing.cubic) as Ease,
  sineInOut: Easing.inOut(Easing.sin) as Ease,
  backOut: (s: number): Ease => Easing.out(Easing.back(s)),
};

/** Interpolation bornée : de `a` à `b` entre `start` et `start + dur` (secondes). */
export const tw = (time: number, start: number, dur: number, a: number, b: number, ease: Ease = E.linear) => {
  const p = Math.min(1, Math.max(0, (time - start) / Math.max(dur, 1e-6)));
  return a + (b - a) * ease(p);
};

export type KF = {t: number; v: Record<string, number>; e?: Ease};
/** Images clés : chaque segment utilise l'easing de l'image d'arrivée. */
export const keyframes = (time: number, kfs: KF[]): Record<string, number> => {
  if (time <= kfs[0].t) return kfs[0].v;
  for (let i = 0; i < kfs.length - 1; i++) {
    const a = kfs[i], b = kfs[i + 1];
    if (time < b.t) {
      const p = Math.min(1, Math.max(0, (time - a.t) / Math.max(b.t - a.t, 1e-6)));
      const k = (b.e || E.linear)(p);
      const out: Record<string, number> = {};
      for (const key of Object.keys(b.v)) out[key] = (a.v[key] ?? b.v[key]) + (b.v[key] - (a.v[key] ?? b.v[key])) * k;
      return out;
    }
  }
  return kfs[kfs.length - 1].v;
};
