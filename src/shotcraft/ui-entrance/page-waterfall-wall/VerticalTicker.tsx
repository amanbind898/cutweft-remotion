// Independent Cutweft ticker implementation; avoids redistributing a helper with unclear upstream licensing.
import type {ReactNode} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

export interface TickerColumn {
  items: ReactNode[];
  durationInSeconds: number;
  direction: -1 | 1;
}
interface TickerProps {
  columns: TickerColumn[];
  backgroundColor?: string;
  maskHeight?: number;
  tiltDeg?: number;
  perspective?: number;
  scale?: number;
  columnWidth?: number;
  gap?: number;
}

export function VerticalTicker({
  columns, backgroundColor = '#000', maskHeight = 200, tiltDeg = 20,
  perspective = 1000, scale = 1.2, columnWidth = 400, gap = 30,
}: TickerProps) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return <AbsoluteFill style={{overflow: 'hidden', backgroundColor}}>
    <div style={{position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center',
      gap, transform: `perspective(${perspective}px) rotateX(${tiltDeg}deg) scale(${scale})`}}>
      {columns.map((column, index) => {
        const phase = (frame / (fps * Math.max(0.1, column.durationInSeconds))) % 1;
        const offset = column.direction === -1 ? phase : 1 - phase;
        return <div key={index} style={{width: columnWidth, flexShrink: 0, overflow: 'visible'}}>
          <div style={{transform: `translateY(-${offset * 50}%)`}}>
            {[0,1].map(copy => <div key={copy} style={{display: 'flex', flexDirection: 'column', gap, paddingBottom: gap}}>
              {column.items.map((item, i) => <div key={i}>{item}</div>)}
            </div>)}
          </div>
        </div>;
      })}
    </div>
    {maskHeight > 0 && <>
      <div style={{position: 'absolute', inset: '0 0 auto', height: maskHeight, background: `linear-gradient(${backgroundColor}, transparent)`}}/>
      <div style={{position: 'absolute', inset: 'auto 0 0', height: maskHeight, background: `linear-gradient(transparent, ${backgroundColor})`}}/>
    </>}
  </AbsoluteFill>;
}
