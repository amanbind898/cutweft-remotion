import type {CSSProperties} from 'react';
import {AbsoluteFill, Easing, Sequence, interpolate, useCurrentFrame} from 'remotion';

export const CARD_FPS = 30;
export const CARD_FRAMES = 240;

export type CardProps = {
  eyebrow: string;
  copy: {stack: string; fan: string; return: string};
  cards: string[];
  accent: string;
  spread: number;
};

const beats = [0, 51, 168, CARD_FRAMES] as const;
const tones = ['#e8cdb3', '#cedbc9', '#b6d3cd', '#d8d5e7', '#ecdac3'];
const layout: CSSProperties = {
  position: 'absolute', left: '50%', top: '57%', width: 360, height: 400, borderRadius: 29,
  border: '2px solid #ffffffb5', boxShadow: '0 24px 48px #0b272221, 0 2px 5px #0b272224',
  color: '#1c2f2b', transformOrigin: '50% 83%', padding: '30px 31px', boxSizing: 'border-box',
};

function Mark({index}: {index: number}) {
  const icons = [
    <path key="b" d="M25 15h33l17 17v53H25z M58 15v18h17 M36 50h27 M36 62h22"/>,
    <path key="s" d="M50 12c7 22 16 31 38 38-22 7-31 16-38 38-7-22-16-31-38-38 22-7 31-16 38-38z"/>,
    <path key="m" d="M12 79c17 0 21-48 43-48h26m-12-13 13 13-13 13"/>,
    <path key="a" d="M12 50h10l9-19 13 39 12-49 13 50 9-21h10"/>,
    <path key="e" d="M22 62v17h56V62 M50 67V20 M34 36l16-16 16 16"/>,
  ];
  return <svg aria-hidden="true" viewBox="0 0 100 100" width={126} height={126} fill="none" stroke="currentColor" strokeWidth={5.5} strokeLinecap="round" strokeLinejoin="round">{icons[index]}</svg>;
}

function Card({name, index, spread}: {name: string; index: number; spread: number}) {
  const f = useCurrentFrame();
  const d = index - 2;
  const options = {easing: Easing.inOut(Easing.cubic), extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
  const fan = interpolate(f, [51 + index * 2, 82 + index * 3, 168 + index * 2, 218 + index * 2], [0, 1, 1, 0], options);
  const enter = interpolate(f, [index * 2, 22 + index * 2], [0, 1], options);
  const x = d * (13 + fan * 202 * spread);
  const y = Math.abs(d) * (5 + fan * 35 * spread) + (1 - enter) * 35;
  return (
    <div style={{...layout, background: tones[index], opacity: enter, transform: 'translate(-50%, -50%) translate(' + x + 'px,' + y + 'px) rotate(' + (d * (1.3 + 5.2 * fan * spread)) + 'deg)'}}>
      <div style={{color: '#263d36', fontSize: 22, fontWeight: 690, letterSpacing: 2}}>0{index + 1}</div>
      <div style={{position: 'absolute', top: '37%', left: 27}}><Mark index={index}/></div>
      <div style={{position: 'absolute', bottom: 30, left: 30, fontSize: 38, fontWeight: 710, letterSpacing: -1.7}}>{name}</div>
    </div>
  );
}

export function CardStackToFan({eyebrow, copy, cards, accent, spread}: CardProps) {
  const fanSpread = Math.min(1.1, Math.max(0.65, spread));
  const labels = [copy.stack, copy.fan, copy.return];
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: 'radial-gradient(ellipse at 50% 34%,#f9f5e9 0%,#edeee5 65%,#e1e7dc 100%)', color: '#182822', fontFamily: 'Inter Variable, Arial, sans-serif'}}>
      <div style={{position: 'absolute', top: 98, left: 0, right: 0, textAlign: 'center', fontSize: 31, lineHeight: 1, fontWeight: 720, letterSpacing: 4, color: accent}}>{eyebrow}</div>
      {labels.map((label, i) => (
        <Sequence key={i} from={beats[i]} durationInFrames={beats[i + 1] - beats[i]} layout="none" name={'Title · ' + label}>
          <div style={{position: 'absolute', top: 153, left: 90, right: 90, textAlign: 'center', fontSize: 105, lineHeight: 1.03, fontWeight: 790, letterSpacing: -7}}>{label}</div>
        </Sequence>
      ))}
      {cards.slice(0, 5).map((name, index) => (
        <Sequence key={index} from={0} durationInFrames={CARD_FRAMES} layout="none" name={'Card · ' + name}>
          <Card name={name} index={index} spread={fanSpread}/>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
