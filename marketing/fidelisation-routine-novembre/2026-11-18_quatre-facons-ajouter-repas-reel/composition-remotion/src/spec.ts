/** Même logique que generateurs/lib_reel.py + telephone/generer-reel.py : valeurs par défaut, thèmes, temps sur la grille de la musique. */
export const FPS = 30;
export const W = 1080;
export const H = 1920;

const isObj = (v: any) => v && typeof v === 'object' && !Array.isArray(v);
export const deepMerge = (a: any, b: any): any => {
  const out = {...a};
  for (const [k, v] of Object.entries(b || {})) out[k] = isObj(v) && isObj(out[k]) ? deepMerge(out[k], v) : v;
  return out;
};
const r3 = (x: number) => Math.round(x * 1000) / 1000;
const r2 = (x: number) => Math.round(x * 100) / 100;

const COMMON = {
  brand: {logo: 'assets/img/logo.png', name: '', url: ''},
  palette: {bg: '#0b1f1a', bg2: '#04100d', ink: '#ffffff', ink2: '#b9d6d2', accent: '#2dd4bf', accent_dark: '#0f766e', on_accent: '#ffffff'},
  music: {file: 'assets/music/bed.mp3', bpm: 110, first_beat: 0.27, start: 0, media_start: 0, volume: 0.42, cuts: []},
  finale: {title: ['Titre', 'de la finale.'], cta: "Appel à l'action", url: 'exemple.fr', duration: 3.6},
  loop: true,
  decor: 'neutre',
  sfx: {cta: 'ping', ambiance: null},
};
const DEFAULTS = deepMerge(COMMON, {
  theme: 'sombre',
  mode: 'ecrans',
  hook: {line1: '6 choses', big: 'gratuites', chip: 'Attends la dernière…', beats: 4},
  app: {primary: '#2D7A3A', soft: '#e1f3e4', on_soft: '#1d6a2c', second: '#0f766e', nav: ['Accueil', 'Annonces', 'Messages', 'Compte'], time: '9:41'},
  look: {},
  screen: {title: 'Écran', back: true, nav_active: 0, chat: false},
  steps: [],
  tease: 'La dernière arrive…',
  rupture_index: null,
  tones: null,
  music: {bpm: 109.96, first_beat: 0, media_start: 0.267, volume: 0.8},
});
const THEMES: any = {
  sombre: {
    palette: {bg: '#123a20', bg2: '#050d08', ink: '#ffffff', ink2: '#bff3c9', accent: '#5BD06F', accent_dark: '#2D7A3A', on_accent: '#ffffff'},
    look: {glow: '91,208,111', glow_light: '190,255,210', field: '60,170,90'},
    tones: [['#3fae55', '#2D7A3A'], ['#d23b62', '#BE1A47'], ['#22a597', '#0f766e']],
  },
  clair: {
    palette: {bg: '#f7faf9', bg2: '#c9f0e8', ink: '#0b2b29', ink2: '#0b4f49', accent: '#0f766e', accent_dark: '#0f766e', on_accent: '#ffffff'},
    look: {glow: '20,184,166', glow_light: '45,212,191', field: '15,118,110'},
    tones: [['#0f766e', '#0f766e'], ['#0f766e', '#0f766e'], ['#0f766e', '#0f766e']],
  },
};

export const SFX_FILES: Record<string, [string, number]> = {
  boom: ['boom.wav', 0.9], hit: ['hit.wav', 0.4], braam: ['braam.wav', 2.5], riser: ['riser.wav', 1.09], riser_long: ['riser_long.wav', 1.6],
  whistle: ['whistle.wav', 0.7], crowd: ['crowd.wav', 3.0], ping: ['ping.wav', 0.35], keytap: ['keytap.wav', 0.06], pop: ['pop.wav', 0.18],
  click: ['click_002.ogg', 0.5], bong: ['bong_001.ogg', 0.5], whoosh: ['card-slide-1.ogg', 0.4], impact: ['impactSoft_medium_001.ogg', 0.4],
  chalk: ['chalk.wav', 0.7], switch: ['switch_004.ogg', 0.5], drop: ['drop_002.ogg', 0.19], rollover: ['rollover1.ogg', 0.23], select: ['select_008.ogg', 0.2],
};

export type Sfx = {kind: string; t: number; vol: number; duck: boolean};
export type BlockPlan = {press?: number; flip?: number; mail?: number; late?: number; taps?: Record<number, number>; heart?: number};

export const compute = (raw: any) => {
  const theme = raw.theme || 'sombre';
  if (!THEMES[theme]) throw new Error('theme : sombre ou clair');
  const spec = deepMerge(deepMerge(DEFAULTS, {palette: THEMES[theme].palette, look: THEMES[theme].look}), raw);
  const tones = spec.tones || THEMES[theme].tones;
  const steps: any[] = spec.steps;
  const n = steps.length;
  if (n < 3) throw new Error('Il faut au moins 3 étapes (steps).');
  const first = Number(spec.music.first_beat), period = 60 / Number(spec.music.bpm);
  const gt = (k: number) => r3(first + period * k);

  let rup = spec.rupture_index !== null && spec.rupture_index !== undefined ? spec.rupture_index : Math.floor(n / 2);
  rup = Math.min(Math.max(rup, 1), n - 2);
  let beat = Number(spec.hook.beats);
  const starts: number[] = [], lens: number[] = [];
  steps.forEach((s, i) => {
    const b = Number(s.beats || (i === n - 1 ? 7 : i < rup ? 5 : 4));
    starts.push(gt(beat)); lens.push(r3(gt(beat + b) - gt(beat))); beat += b;
  });
  const T_hook = gt(Number(spec.hook.beats));
  const T_rup = starts[rup], T_chute = starts[n - 1];
  const T_logo = gt(beat), T_cta = r2(T_logo + 0.6);
  const D = Math.round((T_logo + Number(spec.finale.duration)) * 10) / 10;

  // micro-actions déclarées dans les blocs (mêmes règles que lib_phone.py)
  const plan: BlockPlan[][] = [];
  let hearts = 0;
  const sfx: Sfx[] = [];
  steps.forEach((s, i) => {
    const t0 = starts[i], d = lens[i];
    let tapk = 0;
    plan.push((s.blocks || []).map((b: any) => {
      const p: BlockPlan = {};
      const items = b.type === 'tags' || b.type === 'chips' ? b.items : b.type === 'listing' || b.type === 'favorite' ? b.tags || [] : null;
      if (items) items.forEach((it: any, idx: number) => {
        if (typeof it !== 'string' && it.tap) { p.taps = p.taps || {}; p.taps[idx] = t0 + Math.min(0.9 + 0.6 * tapk, d - 0.35); tapk++; }
      });
      if (b.type === 'bubble' && b.late) p.late = t0 + Math.min(2.0, d - 0.4);
      if (b.type === 'button' && b.press) p.press = t0 + Math.min(2.1, d - 0.3);
      if (b.type === 'listing' && b.press) p.press = t0 + Math.min(2.2, d - 0.4);   // clic sur le bouton de l'annonce, ou sur la carte s'il n'y a pas de bouton
      if (b.type === 'toggle' && b.flip) p.flip = t0 + Math.min(0.9, d - 0.4);
      if (b.type === 'mail') p.mail = t0 + Math.min(1.6, d - 0.5);
      if (b.type === 'favorite' || ((b.type === 'listing') && b.heart)) p.heart = hearts++;
      return p;
    }));
  });

  // effets sonores (même partition que le générateur Hyperframes)
  const add = (kind: string, t: number, vol: number, duck = true) => sfx.push({kind, t: Math.max(0, t), vol, duck});
  add('boom', 0, 0.85); add('impact', 0, 0.7); add('whoosh', T_hook - 0.2, 0.6);
  starts.forEach((t) => { add('whoosh', t - 0.08, 0.5); add('click', t + 0.12, 0.8); });
  add('riser', T_chute - 1.09, 0.6); add('boom', T_rup, 0.6);
  plan.forEach((row) => row.forEach((p) => {
    Object.values(p.taps || {}).forEach((t) => add('click', t, 0.8));
    if (p.flip !== undefined) add('click', p.flip, 0.8);
    if (p.press !== undefined) add('click', p.press, 0.8);
    if (p.mail !== undefined) add('bong', p.mail, 0.8);
    if (p.late !== undefined) add('whoosh', p.late, 0.4);
  }));
  add('boom', T_chute, 0.85); add('bong', T_chute + 0.1, 0.6);
  add('bong', T_logo, 0.8); add('boom', T_logo, 0.5);
  if (spec.sfx?.ambiance) add(spec.sfx.ambiance, T_logo, 0.22, false);
  add(spec.sfx?.cta || 'ping', T_cta, 0.55);

  return {spec, tones, steps, n, starts, lens, plan, rup, T_hook, T_rup, T_chute, T_logo, T_cta, D, gt, sfx, dark: theme === 'sombre'};
};
export type Computed = ReturnType<typeof compute>;

/** Courbe de volume de la musique : ducking léger sur les effets, silences éventuels (`cuts`), fondu de sortie. */
export const musicVolumePoints = (C: Computed) => {
  const m = C.spec.music, start = Number(m.start || 0), D = C.D;
  const cuts: [number, number][] = [...(m.cuts || [])].sort();
  const pts: {t: number; v: number}[] = [{t: 0, v: 1}];
  cuts.forEach(([a, b]) => pts.push({t: r2(a - 0.05 - start), v: 1}, {t: r2(a - start), v: 0}, {t: r2(b - 0.01 - start), v: 0}, {t: r2(b - start), v: 1}));
  C.sfx.filter((s) => s.duck).map((s) => s.t).sort((a, b) => a - b).forEach((t) => {
    if (cuts.some(([a, b]) => a - 0.2 <= t && t <= b)) return;
    const r = Math.max(0.06, r2(t - start));
    pts.push({t: r2(r - 0.05), v: 1}, {t: r2(r + 0.05), v: 0.7}, {t: r2(r + 0.45), v: 1});
  });
  pts.push({t: r2(D - 0.9 - start), v: 1}, {t: r2(D - start), v: 0});
  const clean: {t: number; v: number}[] = [];
  pts.sort((a, b) => a.t - b.t).forEach((p) => {
    if (clean.length && p.t <= clean[clean.length - 1].t) { if (p.t === clean[clean.length - 1].t) clean[clean.length - 1] = p; return; }
    clean.push(p);
  });
  return clean;
};
