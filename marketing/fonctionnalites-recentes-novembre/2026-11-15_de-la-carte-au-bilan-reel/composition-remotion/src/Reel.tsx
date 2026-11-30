import React, {useMemo} from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, interpolateColors, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Inter';
import {E, keyframes, tw} from './anim';
import {Block, Tap} from './Blocks';
import {FPS, SFX_FILES, compute, musicVolumePoints} from './spec';
import './phone.css';
import './reel.css';

loadFont('normal', {weights: ['400', '600', '700', '800'], subsets: ['latin']});

export const Reel: React.FC<{raw: any}> = ({raw}) => {
  const frame = useCurrentFrame();
  const time = frame / FPS;
  const C = useMemo(() => compute(raw), [raw]);
  const {spec, tones, steps, n, starts, lens, plan, T_hook, T_rup, T_chute, T_logo, T_cta, D, dark, gt} = C;
  const {palette: pal, app, look, hook} = spec;
  const MODE = spec.mode;
  const DEVICE = spec.device === 'navigateur' ? 'navigateur' : 'telephone';
  const BW = 1000, BH = 626, VIEW_H = BH - 64 - 12;     // fenêtre de navigateur : 1000 px de large, capture 16:9
  const SRC_W = 1920, K = (BW - 12) / SRC_W;            // échelle d'une capture bureau 1920 px de large

  // ---------- accroche
  const h1s = tw(time, 0, 0.3, 1.1, 1, E.expoOut);
  const h2start = gt(0) + 0.15;
  const h2y = tw(time, h2start, 0.35, 110, 0, E.expoOut);
  const h2s = tw(time, h2start, 0.35, 1.25, 1, E.expoOut) * (time >= T_hook - 0.1 ? tw(time, T_hook - 0.1, 0.12, 1, 1.05, E.p2Out) : 1);
  const chipStart = gt(1) + 0.25;
  const wrapP = tw(time, T_hook - 0.18, 0.18, 0, 1, E.p2In);

  // ---------- balayages et flashs
  const wipeX = time >= T_logo - 0.3 ? tw(time, T_logo - 0.3, 0.55, 0, 2200, E.p2InOut) : tw(time, T_hook - 0.28, 0.5, 0, 2200, E.p2InOut);
  const flash = Math.max(
    time >= T_chute ? tw(time, T_chute, 0.3, 0.4, 0, E.p2Out) : 0,
    time >= T_rup && time < T_chute ? tw(time, T_rup, 0.25, 0.6, 0, E.p2Out) : 0);

  // ---------- téléphone
  // Téléphone de face par défaut (aucune bascule 3D) ; `"tilt": 1` dans la spec rétablit l'ancienne inclinaison (navigateur : 0,55 par défaut).
  const tilt = spec.tilt !== undefined ? Number(spec.tilt) : DEVICE === 'navigateur' ? 0.55 : 0;
  const ph0 = keyframes(time, [
    {t: T_hook - 0.05, v: {y: 300, rY: -55, rX: 14, s: 0.8, o: 0, b: 0}},
    {t: T_hook + 0.55, v: {y: 0, rY: -10, rX: 4, s: 1, o: 1, b: 0}, e: E.expoOut},
    {t: T_hook + 0.6, v: {y: 0, rY: -10, rX: 4, s: 1, o: 1, b: 0}},
    {t: T_rup - 0.05, v: {y: -10, rY: 8, rX: -2, s: 1, o: 1, b: 0}, e: E.sineInOut},
    {t: T_rup, v: {y: -10, rY: 8, rX: -2, s: 1, o: 1, b: 0}},
    {t: T_rup + 0.22, v: {y: 0, rY: -16, rX: 5, s: 1.1, o: 1, b: 0}, e: E.expoOut},
    {t: T_rup + 0.52, v: {y: 0, rY: -16, rX: 5, s: 1, o: 1, b: 0}, e: E.p2Out},
    {t: T_rup + 0.55, v: {y: 0, rY: -16, rX: 5, s: 1, o: 1, b: 0}},
    {t: T_chute, v: {y: -14, rY: 12, rX: -3, s: 1, o: 1, b: 0}, e: E.sineInOut},
    {t: T_chute + 0.15, v: {y: -14, rY: 12, rX: -3, s: 1.06, o: 1, b: 0}, e: E.p2Out},
    {t: T_chute + 0.3, v: {y: -14, rY: 12, rX: -3, s: 1, o: 1, b: 0}, e: E.p2Out},
    {t: T_logo - 0.4, v: {y: -14, rY: 12, rX: -3, s: 1, o: 1, b: 0}},
    {t: T_logo, v: {y: -260, rY: 40, rX: -3, s: 1.25, o: 0, b: 10}, e: E.expoIn},
  ]);
  const ph: Record<string, number> = {...ph0, rY: ph0.rY * tilt, rX: ph0.rX * tilt};
  const shine = tw(time, T_hook, T_logo - T_hook, 100, 0);   // % de background-position

  // ---------- écrans
  const screenIdx = MODE === 'ecrans' ? steps.map((_, i) => i) : [0];
  const stepOf = (i: number) => steps[i];
  const renderBlocks = (i: number) => {
    const s = stepOf(i);
    const hasPress = (s.blocks || []).some((b: any) => b.type === 'button' && b.press);
    let rank = 0;
    const scroll = s.scroll && MODE === 'ecrans' ? E.p2InOut(tw(time, starts[i] + 1.5, 0.9, 0, 1)) * -Number(s.scroll) : 0;
    return (s.blocks || []).map((b: any, j: number) => {
      const p = plan[i][j];
      const noRank = (b.type === 'bubble' && b.late) || b.type === 'mail';
      const myRank = noRank ? 0 : rank++;
      const stag = s.chat ? 0.14 : 0.07;
      let typing: [number, number] | undefined;
      if (b.type === 'text' && b.typing !== false && hasPress) {
        const pr = (s.blocks as any[]).map((_, x) => plan[i][x].press).find((v) => v !== undefined) as number;
        const st = starts[i] + 0.1 + myRank * stag + 0.3;
        typing = [st, Math.max(st + 0.8, pr - 0.15)];
      }
      return <Block key={j} b={b} i={i} time={time} app={app} t0={starts[i]} plan={p} rank={myRank} stag={stag} scrollY={scroll}
        typing={typing} heartAt={T_chute + 0.5 + (p.heart ?? 0) * 0.25} />;
    });
  };
  const hdr = (title: string, back: boolean) => <div className="hdr">{back ? <b className="back">‹</b> : null}<span>{title}</span></div>;
  // Clic sur l'onglet de l'écran suivant, juste avant le changement d'écran (anneau + point tactile).
  const nav = (active: number, k = -1) => {
    const next = k >= 0 ? steps[k + 1] : null;
    return (
      <div className="nav">{app.nav.map((nm: string, j: number) => <span key={j} className={j === active ? 'on' : ''}><i />{nm}
        {next && j === (next.nav_active || 0) ? <Tap time={time} at={starts[k + 1] - 0.45} size={80} /> : null}</span>)}</div>);
  };
  const roleStyle = (a: any): React.CSSProperties => {
    if (!a) return {};
    const m: any = {primary: '--p', soft: '--soft', on_soft: '--onsoft', second: '--second'};
    return Object.fromEntries(Object.entries(a).filter(([k]) => m[k]).map(([k, v]) => [m[k], v])) as any;
  };
  const screenStyle = (k: number): React.CSSProperties => {
    const enter = tw(time, starts[MODE === 'ecrans' ? k : 0], 0.35, 0, 1, E.expoOut);
    let o = enter, x = (1 - enter) * 520, blur = (1 - enter) * 14;
    if (MODE === 'ecrans' && k < n - 1) {
      const ex = tw(time, starts[k + 1] - 0.02, 0.3, 0, 1, E.expoIn);
      o = enter * (1 - ex); x = (1 - enter) * 520 - 520 * ex; blur = (1 - enter) * 14 + 14 * ex;
    }
    return {opacity: o, transform: `translateX(${x}px)`, filter: blur > 0.05 ? `blur(${blur}px)` : undefined};
  };

  // ---------- éléments par étape
  const stepOverlays = steps.map((s: any, i: number) => {
    const t = starts[i], nxt = i < n - 1 ? starts[i + 1] : T_logo;
    const tone = tones[i % 3];
    const reveal = E.expoOut(tw(time, t + 0.05, 0.4, 0, 1));
    const lblExit = i < n - 1 ? tw(time, starts[i + 1] - 0.02, 0.2, 0, 1, E.p2In) : 0;
    const lblVisible = time >= t + 0.05 ? 1 : 0;
    const co = E.backOut(2)(tw(time, t + 0.15, 0.25, 0, 1));
    const coExit = tw(time, nxt - 0.05, 0.18, 0, 1, E.p2In);
    const words = String(s.callout || '').split(' ').filter(Boolean);
    const bdg = E.backOut(2)(tw(time, t + 0.2, 0.3, 0, 1));
    const bdgExit = tw(time, nxt - 0.05, 0.2, 0, 1);
    return {
      lbl: (
        <div key={i} className="lbl" style={{borderColor: tone[0], opacity: lblVisible * (1 - lblExit), transform: `translateY(${-30 * lblExit}px)`,
          clipPath: `inset(0 ${100 - reveal * 100}% 0 0 round 34px)`}}>
          <div className="tick" style={{background: tone[1], transform: `scale(${E.backOut(3)(tw(time, t + 0.2, 0.3, 0, 1))})`}}>{i + 1}</div>
          <div className="txt">{s.label || ''}</div>
        </div>),
      co: s.callout ? (
          <div key={i} className="co" style={{opacity: Math.min(1, co) * (1 - coExit), transform: `translateY(${-24 * coExit}px) scale(${0.9 + 0.1 * co})`}}>
            <div className="pill" style={{borderColor: tone[0]}}>
              {words.map((w: string, x: number) => (
                <span key={x} className="mk"><span className="cw" style={{transform: `translateY(${tw(time, t + 0.15 + x * 0.06, 0.3, 120, 0, E.expoOut)}%)`}}>{w}</span></span>))}
            </div></div>) : null,
      bdg: s.badge ? <div key={i} className="bdg" style={{opacity: Math.min(1, bdg) * (1 - bdgExit), transform: `translateX(${(1 - bdg) * -40}px)`}}>{s.badge}</div> : null,
    };
  });
  const dotBase = dark ? 'rgba(255,255,255,0.25)' : `rgba(${look.field},0.25)`;
  const dots = steps.map((_: any, i: number) => {
    const p = tw(time, starts[i] + 0.1, 0.2, 0, 1);
    return <i key={i} style={{backgroundColor: interpolateColors(p, [0, 1], [dotBase, pal.accent]), transform: `scale(${1 + 0.5 * p})`}} />;
  });

  // ---------- teaser
  const tz = E.backOut(3)(tw(time, starts[n - 2] + 0.1, 0.3, 0, 1));
  const tzExit = tw(time, T_chute - 0.05, 0.15, 0, 1);

  // ---------- finale et boucle
  const logoP = tw(time, T_logo, 0.5, 0, 1, E.backOut(2.2));
  const finaleOut = spec.loop ? tw(time, D - 0.55, 0.25, 0, 1) : 0;
  const ctaP = E.backOut(2)(tw(time, T_cta, 0.35, 0, 1));
  const pk = (time - T_cta - 0.25) / 0.15;
  const pulse = pk >= 0 && pk < 4 ? 0.05 * (pk % 2 < 1 ? pk % 1 : 1 - (pk % 1)) : 0;
  const loopP = spec.loop ? tw(time, D - 0.32, 0.3, 0, 1, E.p2Out) : 0;

  const vars = {
    '--bg': pal.bg, '--bg2': pal.bg2, '--ink': pal.ink, '--ink2': pal.ink2, '--accent': pal.accent, '--accent-dark': pal.accent_dark, '--on-accent': pal.on_accent,
    '--p': app.primary, '--soft': app.soft, '--onsoft': app.on_soft, '--second': app.second,
    '--glow': look.glow, '--glow-light': look.glow_light, '--field': look.field,
    background: dark ? `radial-gradient(ellipse at 50% 38%, ${pal.bg} 0%, ${pal.bg2} 100%)` : `linear-gradient(180deg, ${pal.bg} 0%, ${pal.bg2} 100%)`,
  } as React.CSSProperties;

  // ---------- décor
  const bokeh = [[80, 1500, 90], [260, 900, 60], [900, 1300, 110], [700, 520, 70], [150, 620, 50], [980, 880, 80], [480, 1650, 100], [820, 1750, 60], [330, 1380, 45], [610, 1100, 55]];
  const blobs = [[-120, 420, 560], [700, 900, 640], [150, 1350, 500], [780, 260, 420]];
  const tri = (period: number) => { const ph = (time / period) % 2; return ph <= 1 ? ph : 2 - ph; };
  const decor = dark ? (
    <>
      <div className="beam" id="beamL" style={{opacity: 0.35 + 0.25 * E.sineInOut(tri(1.6))}} />
      <div className="beam" id="beamR" style={{opacity: 0.6 - 0.25 * E.sineInOut(tri(1.6))}} />
      {bokeh.map(([x, y, s], i) => (
        <i key={i} className="bk" style={{left: x, top: y, width: s, height: s, transform: `translateY(${-(260 + i * 25) * (time / D)}px)`, opacity: 0.5 + 0.5 * (time / D)}} />))}
      <div id="vig" />
    </>
  ) : (
    <>{blobs.map(([x, y, s], i) => <i key={i} className="blob" style={{left: x, top: y, width: s, height: s, transform: `translateY(${-70 * (time / D)}px)`}} />)}</>
  );

  // ---------- audio
  const vp = musicVolumePoints(C);
  const musicStart = Number(spec.music.start || 0);
  const mv = (f: number) => {
    const t = f / FPS;
    return Number(spec.music.volume) * interpolate(t, vp.map((p) => p.t), vp.map((p) => p.v), {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  };

  return (
    <AbsoluteFill>
      <div id="root" className={dark ? 'sombre' : 'clair'} style={vars}>
        {decor}

        {time < T_hook && (
          <section id="s1" className="clip">
            <div id="s1-wrap" style={{opacity: 1 - wrapP, transform: `scale(${1 + 0.12 * wrapP})`, filter: wrapP > 0.01 ? `blur(${14 * wrapP}px)` : undefined}}>
              <span className="ln" style={{transform: `scale(${h1s})`}}>{hook.line1}</span>
              <span className="ln big"><span className="mk"><span style={{transform: `translateY(${h2y}%) scale(${h2s})`}}>{hook.big}</span></span></span>
              <div id="s1-c" style={{opacity: tw(time, chipStart, 0.3, 0, 1), transform: `translateX(${tw(time, chipStart, 0.3, -80, 0, E.expoOut)}px)`}}>{hook.chip}</div>
            </div>
          </section>)}

        {time >= T_hook - 0.05 && time < T_logo + 0.1 && (
          <section id="s2" className="clip" style={{opacity: 1 - tw(time, T_logo - 0.15, 0.15, 0, 1)}}>
            <div id="stage" style={DEVICE === 'navigateur' ? {left: 40, top: 560, width: BW, height: BH} : {top: 400, transform: 'scale(0.9)', transformOrigin: 'top center'}}>
              {DEVICE === 'navigateur' ? (
                <div id="phone" className="browser" style={{
                  opacity: ph.o, transform: `translateY(${ph.y}px) rotateX(${ph.rX}deg) rotateY(${ph.rY}deg) scale(${ph.s})`, filter: ph.b > 0.05 ? `blur(${ph.b}px)` : undefined}}>
                  <div className="bchrome"><div className="bdots"><i /><i /><i /></div><div className="burl">{spec.browser?.url || spec.finale.url}</div></div>
                  <div className="bview">
                    {steps.map((st: any, i: number) => {
                      const shot = st.shot || {};
                      const t = starts[i];
                      const sc = screenStyle(i);
                      const y = tw(time, t + 0.3, Math.max(0.5, lens[i] - 0.7), Number(shot.from || 0), Number(shot.to ?? shot.from ?? 0), E.p2InOut) * K;
                      const hl = shot.highlight;
                      const hp = hl ? E.backOut(2)(tw(time, t + (shot.highlight_at ?? 0.9), 0.3, 0, 1)) : 0;
                      return (
                        <div key={i} style={{position: 'absolute', inset: 0, ...sc}}>
                          <Img className="bshot" src={staticFile(shot.src)} style={{transform: `translateY(${-y}px)`}} />
                          {hl ? <div className="bhl" style={{left: hl.x * K, top: (hl.y * K) - y, width: hl.w * K, height: hl.h * K, opacity: Math.min(1, hp),
                            transform: `scale(${0.9 + 0.1 * hp + 0.015 * Math.sin((time - t) * 7)})`}} /> : null}
                        </div>);
                    })}
                  </div>
                </div>
              ) : (
              <div id="phone" className="phone" style={{
                opacity: ph.o, transform: `translateY(${ph.y}px) rotateX(${ph.rX}deg) rotateY(${ph.rY}deg) scale(${ph.s})`, filter: ph.b > 0.05 ? `blur(${ph.b}px)` : undefined}}>
                <div className="pbtns"><i className="p" /><i className="v1" /><i className="v2" /><i className="m" /></div>
                <div className="pscreen"><div className="pstatus"><span>{app.time}</span><i /></div>
                  {screenIdx.map((k) => {
                    const sc = MODE === 'ecrans' ? stepOf(k) : spec.screen;
                    return (
                      <div key={k} className="scr" style={{...roleStyle(MODE === 'ecrans' ? stepOf(k).app : null), ...screenStyle(k)}}>
                        {hdr(sc.title || '', sc.back)}
                        <div className={sc.chat ? 'body chat' : 'body'}>
                          {MODE === 'ecrans' ? renderBlocks(k) : steps.map((_: any, i: number) => <React.Fragment key={i}>{renderBlocks(i)}</React.Fragment>)}
                        </div>
                        {nav(sc.nav_active || 0, MODE === 'ecrans' ? k : -1)}
                      </div>);
                  })}
                </div>
                <div className="phome" />
                <div className="pshine" style={{backgroundPosition: `${shine}% 0`}} />
              </div>
            
              )}
            </div>
            <div id="lblzone">{stepOverlays.map((o) => o.lbl)}</div>
            <div id="dots">{dots}</div>
            <div id="tease" style={{top: DEVICE === 'navigateur' ? undefined : 1170, opacity: Math.min(1, tz) * (1 - tzExit), transform: `scale(${0.6 + 0.4 * tz}) rotate(${-6 + 13 * tz}deg)`}}>{spec.tease}</div>
            {stepOverlays.map((o) => o.co)}
            {stepOverlays.map((o) => o.bdg)}
          </section>)}

        {time >= T_logo && (
          <section id="s3" className="clip center" style={{opacity: 1 - finaleOut}}>
            {spec.brand.logo ? <Img id="logo" src={staticFile(spec.brand.logo)} style={{opacity: Math.min(1, logoP), transform: `scale(${0.4 + 0.6 * logoP})`}} /> : null}
            <h2 id="s3-h">
              {spec.finale.title.map((line: string, i: number) => (
                <React.Fragment key={i}>{i > 0 && <br />}
                  <span className="mk"><span className={i === 0 ? 'g' : ''} style={{transform: `translateY(${tw(time, T_logo + 0.15 + i * 0.14, 0.35, 115, 0, E.expoOut)}%)`}}>{line}</span></span>
                </React.Fragment>))}
            </h2>
            <div id="cta" style={{opacity: Math.min(1, ctaP), transform: `translateY(${(1 - ctaP) * 50}px) scale(${1 + pulse})`}}>{spec.finale.cta}
              <i id="cshine" style={{transform: `translateX(${tw(time, T_cta + 0.25, 0.6, 0, 900, E.p2InOut)}px) skewX(-20deg)`}} /></div>
            <div id="url" style={{opacity: tw(time, T_cta + 0.1, 0.3, 0, 1)}}>{spec.finale.url}</div>
          </section>)}

        <div id="wipe" style={{transform: `translateX(${wipeX}px) skewX(-18deg)`}} />
        <div id="flash" style={{opacity: flash}} />
        <div id="loopcopy" style={{opacity: loopP, transform: `scale(${1 + 0.1 * loopP})`}}><span className="ln">{hook.line1}</span></div>
      </div>

      <Sequence from={Math.round(musicStart * FPS)}>
        <Audio src={staticFile(spec.music.file)} startFrom={Math.round(Number(spec.music.media_start || 0) * FPS)} volume={(f) => mv(f + Math.round(musicStart * FPS))} />
      </Sequence>
      {C.sfx.map((s, i) => {
        const [file, dur] = SFX_FILES[s.kind] || [s.kind, 0.5];
        return (
          <Sequence key={i} from={Math.round(s.t * FPS)} durationInFrames={Math.max(2, Math.ceil(dur * FPS))}>
            <Audio src={staticFile(`assets/sfx/${file}`)} volume={s.vol} />
          </Sequence>);
      })}
    </AbsoluteFill>
  );
};
