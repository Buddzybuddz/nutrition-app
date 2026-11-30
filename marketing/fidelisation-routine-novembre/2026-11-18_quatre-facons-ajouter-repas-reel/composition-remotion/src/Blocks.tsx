import React from 'react';
import {Img, interpolateColors, staticFile} from 'remotion';
import {E, tw} from './anim';
import type {BlockPlan} from './spec';

type P = {
  b: any; i: number; time: number; app: any;
  t0: number; plan: BlockPlan;
  rank: number; stag: number;     // rang d'apparition dans l'étape et décalage entre blocs
  scrollY: number;
  typing?: [number, number];       // [début, fin] de saisie pour un bloc `text`
  heartAt: number;                 // instant d'apparition du cœur (favoris)
};

const TAG_BASE: Record<string, [string, string, string]> = {
  n: ['#eceeed', '#2b2f2d', '#eceeed'], bl: ['#e3edff', '#1d4ed8', '#e3edff'], o: ['#ffffff', '#2b2f2d', '#d6dbd8'],
};

/** Premier nombre d'une chaîne (« 428 kcal » → 428) animé de 0 à sa valeur ; le reste du texte est conservé. */
const countText = (s: string, p: number) => {
  const m = /(\d+(?:[.,]\d+)?)/.exec(s);
  if (!m) return s;
  const dec = m[1].includes(',') || m[1].includes('.') ? m[1].split(/[.,]/)[1].length : 0;
  const v = (parseFloat(m[1].replace(',', '.')) * p).toFixed(dec);
  return s.replace(m[1], m[1].includes(',') ? v.replace('.', ',') : v);
};


/** Effet de clic : anneau qui s'étend + point tactile, centré sur le parent (qui doit être en position: relative). */
export const Tap: React.FC<{time: number; at?: number; size?: number}> = ({time, at, size = 84}) => {
  if (at === undefined) return null;
  const t = time - at;
  if (t < -0.02 || t > 0.6) return null;
  const p = Math.max(0, t) / 0.55;
  const dot = t < 0.12 ? 1 - 0.35 * (Math.max(0, t) / 0.12) : 0.65 + 0.35 * Math.min(1, (t - 0.12) / 0.2);
  return (
    <span className="tapfx">
      <i className="ring" style={{width: size, height: size, transform: `translate(-50%,-50%) scale(${0.35 + 1.1 * p})`, opacity: Math.max(0, (1 - p) * 0.9)}} />
      <i className="dot" style={{transform: `translate(-50%,-50%) scale(${dot})`, opacity: t < 0.4 ? 0.9 : Math.max(0, ((0.6 - t) / 0.2) * 0.9)}} />
    </span>);
};

const Tags: React.FC<{items: any[]; time: number; app: any; taps?: Record<number, number>}> = ({items, time, app, taps}) => (
  <>
    {items.map((raw, idx) => {
      const it = typeof raw === 'string' ? {t: raw} : raw;
      const cls = it.c || '';
      const at = taps?.[idx];
      const p = at === undefined ? 0 : tw(time, at, 0.2, 0, 1, E.p2Out);
      const base = TAG_BASE[cls] || [app.soft, app.on_soft, app.soft];
      const style: React.CSSProperties = at === undefined ? {} : {
        backgroundColor: interpolateColors(p, [0, 1], [base[0], app.primary]),
        color: interpolateColors(p, [0, 1], [base[1], '#ffffff']),
        borderColor: interpolateColors(p, [0, 1], [base[2], app.primary]),
        transform: `scale(${1 + 0.08 * E.backOut(2)(p)})`,
      };
      return <span key={idx} className={`tag ${cls}`} style={{...style, position: 'relative'}}>{it.t}<Tap time={time} at={at} size={70} /></span>;
    })}
  </>
);

const Ring: React.FC<{size: number; progress: number; stroke: number; color: string; children?: React.ReactNode}> = ({size, progress, stroke, color, children}) => {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div style={{width: size, height: size, position: 'relative', flex: 'none'}}>
      <svg width={size} height={size} style={{transform: 'rotate(-90deg)'}}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e4e8e1" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - progress)} />
      </svg>
      <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
    </div>
  );
};

export const Block: React.FC<P> = ({b, i, time, app, t0, plan, rank, stag, scrollY, typing, heartAt}) => {
  const k = b.type;
  const at = t0 + 0.1 + rank * stag;
  const ap = E.backOut(1.6)(tw(time, at, 0.3, 0, 1));
  const appear: React.CSSProperties = {opacity: Math.min(1, ap), transform: `translateY(${(1 - ap) * 40 + scrollY}px) scale(${0.92 + 0.08 * ap})`};
  const r = `a r${i}`;

  if (k === 'hero') return (
    <div className={`hero ${r}`} style={appear}><span className="av">{b.initial || ''}</span>
      <div><div className="nm">{b.name}</div>{(b.lines || []).map((s: string, x: number) => <div key={x} className="sub">{s}</div>)}</div></div>);
  if (k === 'tags') return <div className={`tags ${r}`} style={appear}><Tags items={b.items} time={time} app={app} taps={plan.taps} /></div>;
  if (k === 'text') {
    let shown = b.text, caret = false;
    if (typing) {
      const p = tw(time, typing[0], typing[1] - typing[0], 0, 1);
      shown = b.text.slice(0, Math.floor(b.text.length * p));
      caret = time >= typing[0] - 0.2 && p < 1 + 1e-9 && Math.floor(time * 2.5) % 2 === 0;
    }
    return (
      <div className={`c ${r}`} style={appear}><div className="lab">{b.label || ''}</div>
        <div className="desc big">{shown}{typing && <span style={{color: app.primary, opacity: caret ? 1 : 0}}>|</span>}</div></div>);
  }
  if (k === 'kv') return (
    <div className={`c ${r}`} style={appear}><div className="lab">{b.label || ''}</div>
      {b.rows.map(([a, v]: string[], x: number) => {
        const rp = E.backOut(1.2)(tw(time, at + 0.18 + x * 0.09, 0.3, 0, 1));
        return <div key={x} className="kv" style={{opacity: Math.min(1, rp), transform: `translateX(${(1 - rp) * 30}px)`}}><span>{a}</span><b>{v}</b></div>;
      })}</div>);
  if (k === 'segment') return (
    <div className={`c ${r}`} style={appear}><div className="lab">{b.label || ''}</div>
      <div className="seg">{b.options.map((o: string, x: number) => <span key={x} className={x === (b.on || 0) ? 'on' : ''}>{o}</span>)}</div></div>);
  if (k === 'note') return <div className={`note ${r}`} style={appear}>{b.text}</div>;
  if (k === 'count') return <div className={`cnt ${r}`} style={appear}>{b.text}</div>;
  if (k === 'listing' || k === 'favorite') {
    const heart = k === 'favorite' || b.heart;
    return (
      <div className={`c ${r}`} style={{...appear, position: 'relative', ...(!b.button && plan.press !== undefined ? {boxShadow: `0 0 0 ${6 * (tw(time, plan.press, 0.15, 0, 1) - tw(time, plan.press + 0.4, 0.3, 0, 1))}px rgba(201,242,107,0.9)`} : {})}}>
        <div className="ttl"><span className="logo">{String(b.title).slice(0, 1)}</span>{b.title}
          {heart && <span className="heart" style={{display: 'inline-block', transform: `scale(${E.backOut(3)(tw(time, heartAt, 0.3, 0, 1))})`}}>♥</span>}</div>
        <div className="tags"><Tags items={b.tags || []} time={time} app={app} taps={plan.taps} /></div>
        <div className="desc">{b.text || ''}</div>
        {b.button && (() => {
          const pr = plan.press !== undefined ? tw(time, plan.press, 0.15, 0, 1) - tw(time, plan.press + 0.15, 0.15, 0, 1) : 0;
          const done = plan.press !== undefined && time >= plan.press + 0.25;   // après le clic : `b.done` (défaut « ✓ Fait »)
          return <div className="btn" style={{position: 'relative', transform: `scale(${1 - 0.06 * pr})`, ...(done ? {background: 'transparent', color: 'var(--second)', justifyContent: 'flex-end'} : {})}}>
            {done ? (b.done || '✓ Fait') : b.button}<Tap time={time} at={plan.press} size={96} /></div>;
        })()}
        {!b.button && <Tap time={time} at={plan.press} size={110} />}
      </div>);
  }
  if (k === 'bubble') {
    const side = b.side || 'l';
    if (b.late) {
      const lp = E.backOut(1.8)(tw(time, plan.late ?? 1e9, 0.3, 0, 1));
      return <div className={`bub ${side} late`} style={{opacity: Math.min(1, lp), transform: `translateY(${(1 - lp) * 30 + scrollY}px) scale(${0.9 + 0.1 * lp})`}}>{b.text}</div>;
    }
    return <div className={`bub ${side} ${r}`} style={appear}>{b.text}</div>;
  }
  if (k === 'sep') return <div className={`sep ${r}`} style={appear}>{b.text}</div>;
  if (k === 'input') return <div className={`input ${r}`} style={appear}><span>{b.text || 'Écris un message…'}</span><b>➤</b></div>;
  if (k === 'chips') return (
    <div className={`fs ${r}`} style={appear}><div className="lab">{b.label}</div><div className="tags"><Tags items={b.items} time={time} app={app} taps={plan.taps} /></div></div>);
  if (k === 'field') return <div className={`fs ${r}`} style={appear}><div className="lab">{b.label}</div><div className="field">{b.text}</div></div>;
  if (k === 'button') {
    const pr = plan.press !== undefined ? tw(time, plan.press, 0.15, 0, 1) - tw(time, plan.press + 0.15, 0.15, 0, 1) : 0;
    return <div className={`btn big ${r}`} style={{...appear, transform: `${appear.transform} scale(${1 + 0.05 * pr})`}}>{b.text}</div>;
  }
  if (k === 'link') return <div className={`reset ${r}`} style={appear}>{b.text}</div>;
  if (k === 'account') return (
    <div className={`c ${r} acc`} style={appear}><span className="av2">{b.initial || ''}</span><div><div className="tt">{b.title}</div><span className="tag">{b.tag || ''}</span></div></div>);
  if (k === 'toggle') {
    const f = plan.flip !== undefined ? E.p2Out(tw(time, plan.flip, 0.2, 0, 1)) : 0;
    return (
      <div className={`c ${r}`} style={appear}><div className="lab">{b.label || ''}</div>
        <div className="trow"><div><div className="tt">{b.title}</div><div className="desc">{b.text || ''}</div></div>
          <span className="tog" style={{backgroundColor: interpolateColors(f, [0, 1], ['#cfd5d2', app.primary]), position: 'relative'}}><u style={{transform: `translateX(${42 * f}px)`}} /><Tap time={time} at={plan.flip} size={96} /></span></div></div>);
  }
  if (k === 'stat') {
    const countOn = b.count !== false;
    const p = countOn ? E.expoOut(tw(time, at + 0.2, 0.9, 0, 1)) : 1;
    return (
      <div className={`c ${r}`} style={appear}><div className="lab">{b.label || ''}</div>
        <div className="stat"><b>{countOn ? countText(String(b.value), p) : b.value}</b><span>{b.text || ''}</span></div></div>);
  }
  if (k === 'ring') {   // anneau animé : { label, value, total, unit, text }
    const p = E.expoOut(tw(time, at + 0.15, 1.1, 0, 1));
    const total = Number(b.total || 100), value = Number(b.value);
    const left = b.mode === 'remaining';
    return (
      <div className={`c ${r}`} style={appear}><div className="lab">{b.label || ''}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 10}}>
          <Ring size={170} stroke={20} color={b.color || app.primary} progress={(left ? 1 - value / total : value / total) * p}>
            <div style={{fontSize: 44, fontWeight: 800, lineHeight: 1}}>{Math.round(value * p)}</div>
            <div style={{fontSize: 17, fontWeight: 700, color: '#4d5550'}}>{b.unit || ''}</div>
          </Ring>
          <div className="desc big" style={{margin: 0}}>{b.text || ''}</div>
        </div></div>);
  }
  if (k === 'mail') {
    const mp = E.backOut(1.8)(tw(time, plan.mail ?? 1e9, 0.4, 0, 1));
    return (
      <div className="mail" style={{opacity: Math.min(1, mp), transform: `translateY(${(1 - mp) * -60 + scrollY}px) scale(${0.92 + 0.08 * mp})`}}>
        <span className="env">✉</span><div><div className="tt">{b.title}</div><div className="desc">{b.text || ''}</div></div></div>);
  }
  if (k === 'image') return (
    <Img className={`shot ${r}`} src={staticFile(b.src)} style={{...appear, height: Math.floor(b.height || 640), objectPosition: b.position || '50% 0%'}} />);
  throw new Error(`Type de bloc inconnu : ${k}`);
};
