import type {ReactNode} from 'react';
import {Easing, interpolate} from 'remotion';
import {ArtSvg, CornerMarks, Grain, H, Landscape, mountainPoint, SHORELINE, shoreHeight, W, type Palette} from './artwork';

type BeatProps={frame: number; p: Palette; uid: string};
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
const ease=Easing.inOut(Easing.cubic);
const cue=(frame:number,from:number,to:number,easing=ease)=>
  interpolate(frame,[from,to],[0,1],{...clamp,easing});
const cubic=(a:number,b:number,c:number,d:number,t:number)=>
  ((1-t)**3)*a+3*((1-t)**2)*t*b+3*(1-t)*t*t*c+t*t*t*d;

// Artwork is rendered at native geometry; the macro-pixel version below samples its
// matching silhouette at the center of each tile, rather than blurring the cut.
function sampleColumn(x:number,p:Palette,coast:boolean) {
  const variant=coast?'coast':'dune';
  const bank=SHORELINE[variant];
  const front=shoreHeight(bank.front,x);
  const mid=shoreHeight(bank.middle,x);
  const column=Math.max(0,Math.min(7,Math.floor(x/200)));
  const phase=coast?1.42:.25;
  const rear=mix(mountainPoint(column,phase),mountainPoint(column+1,phase),Math.max(0,Math.min(1,x/200-column)));
  return (y:number) => {
    if(y>front) return coast ? p.paper : p.pine;
    if(y>mid) return coast ? p.pine : p.moss;
    if(y>rear) return coast ? p.moss : p.clay;
    if((x-1092)**2+(y-365)**2<112**2) return p.sun;
    return coast ? p.sky : p.paper;
  };
}

export function PixelatedMatchCut({frame,p,uid}: BeatProps) {
  const cut=42;
  const coast=frame>=cut;
  const gap=Math.abs(frame-cut);
  const size=gap<=2?112:gap<=5?80:gap<=9?49:gap<=12?24:gap<=14?21:0;
  const ox=size ? (1092-size/2)%size-size : 0;
  const oy=size ? (365-size/2)%size-size : 0;
  const tiles: ReactNode[]=[];
  if(size) for(let x=ox;x<W;x+=size) {
    const sample=sampleColumn(x+size/2,p,coast);
    for(let y=oy;y<H;y+=size) {
      tiles.push(<rect key={`${x}:${y}`} x={x} y={y} width={size} height={size}
        fill={sample(y+size/2)}/>);
    }
  }
  return <ArtSvg>
    <Landscape p={p} variant={coast?'coast':'dune'}/>
    {size>0 && <g opacity={cue(15-gap,0,5,Easing.linear)} shapeRendering="crispEdges">{tiles}</g>}
    {!size && <Grain uid={uid}/>}
  </ArtSvg>;
}

export function AdvancingMaskReveal({frame,p,uid}: BeatProps) {
  const k=cue(frame,13,64);
  const x=mix(-224,1860,k);
  const key=`${uid}-advancing`;
  const inside=x>80 && x<W-80;
  return <ArtSvg>
    <defs><clipPath id={key}><path d={`M-5-8H${x+106}L${x-106} 908H-5Z`}/></clipPath></defs>
    <Landscape p={p} variant="dune"/>
    <g clipPath={`url(#${key})`}><Landscape p={p} variant="grove"/></g>
    {inside && <g opacity={Math.min(1,k*5,(1-k)*5)}>
      <path d={`M${x+105} 0L${x-105} 900`} stroke={p.light} strokeWidth="6"/>
      <path d={`M${x+117} 0L${x-93} 900`} stroke={p.ink} strokeOpacity=".3" strokeWidth="2"/>
      <circle cx={x} cy="450" r="19" fill={p.light}/>
      <path d={`M${x-6} 450h12 M${x} 444v12`} stroke={p.pine} strokeWidth="3"/>
    </g>}
    <Grain uid={uid}/>
  </ArtSvg>;
}

export function SplitOpen({frame,p,uid}: BeatProps) {
  const k=cue(frame,14,62,Easing.inOut(Easing.quad));
  const x=mix(0,916,k);
  const left=`${uid}-left`; const right=`${uid}-right`; const shadow=`${uid}-seam`;
  return <ArtSvg>
    <defs>
      <clipPath id={left}><path d="M-10-12H800V912H-10Z"/></clipPath>
      <clipPath id={right}><path d="M800-12H1610V912H800Z"/></clipPath>
      <linearGradient id={shadow}>
        <stop stopColor="#111c16" stopOpacity="0"/><stop offset=".5" stopColor="#111c16" stopOpacity=".34"/>
        <stop offset="1" stopColor="#111c16" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <g transform={`translate(${(1-k)*-22} ${(1-k)*-12}) scale(${1+(1-k)*.033})`}>
      <Landscape p={p} variant="coast"/>
    </g>
    <g transform={`translate(${-x} 0)`}>
      <g clipPath={`url(#${left})`}><Landscape p={p} variant="dune"/></g>
      <rect x={776} width={47} height={900} fill={`url(#${shadow})`} opacity={k*.9}/>
    </g>
    <g transform={`translate(${x} 0)`}>
      <g clipPath={`url(#${right})`}><Landscape p={p} variant="dune"/></g>
      <rect x={776} width={47} height={900} fill={`url(#${shadow})`} opacity={k*.9}/>
    </g>
    <path d="M800 80V820" stroke={p.light} strokeWidth={3} strokeDasharray="2 15" opacity={1-cue(frame,11,24)}/>
    <Grain uid={uid}/>
  </ArtSvg>;
}

export function StaggeredBands({frame,p,uid}: BeatProps) {
  const n=7;
  return <ArtSvg>
    <defs>{Array.from({length:n},(_,i)=><clipPath id={`${uid}-band-${i}`} key={i}>
      <rect y={i*H/n} width={W} height={H/n+.34}/>
    </clipPath>)}</defs>
    {frame>=58 ? <Landscape p={p} variant="grove" detail={false}/> : <>
    <Landscape p={p} variant="coast"/>
    {Array.from({length:n},(_,i)=>{
      const k=cue(frame,12+i*3,40+i*3);
      return <g key={i} clipPath={`url(#${uid}-band-${i})`}>
        <g transform={`translate(${(i%2?1:-1)*(W+8)*(1-k)} 0)`}>
          <Landscape p={p} variant="grove" detail={false}/>
        </g>
        {i>0 && <path d={`M0 ${i*H/n}H1600`} stroke={p.light} strokeWidth="2"
          opacity={Math.min(k,1-k)*.7}/>}
      </g>;
    })}
    </>}
    <CornerMarks color={p.light} opacity={cue(frame,49,67)*.52}/>
    <Grain uid={uid}/>
  </ArtSvg>;
}

// Closed curved contour in polar coordinates with individually lagged lobes.
// Both radius and lobe complexity animate on the same normalized reveal.
function inkPath(t:number, cx:number, cy:number, scale=1) {
  const points=Array.from({length:28},(_,i)=>{
    const a=i/28*Math.PI*2;
    const shape=1+(.14*Math.sin(a*5+5*t)+.09*Math.cos(a*8-t)+.08*Math.sin(a*3+1.5))*Math.sin(t*2.4+.3);
    const rt=scale*(7+1390*t)*shape;
    return [cx+rt*Math.cos(a),cy+rt*.87*Math.sin(a)];
  });
  const p=(i:number)=>points[(i+points.length)%points.length];
  return `M${p(0).join(' ')} ${points.map((b,i)=>{
    const a=p(i-1),c=p(i+1),d=p(i+2);
    return `C${b[0]+(c[0]-a[0])/6} ${b[1]+(c[1]-a[1])/6} ${c[0]-(d[0]-b[0])/6} ${c[1]-(d[1]-b[1])/6} ${c.join(' ')}`;
  }).join(' ')}Z`;
}
export function InkMorph({frame,p,uid}: BeatProps) {
  const k=cue(frame,10,67,Easing.inOut(Easing.quad));
  const cx=mix(644,774,k); const cy=mix(477,462,k);
  const key=`${uid}-ink`;
  return <ArtSvg>
    <defs><clipPath id={key}><path d={inkPath(k,cx,cy,.92)}/></clipPath></defs>
    <Landscape p={p} variant="dune"/>
    <path d={inkPath(k,cx,cy,1.037)} fill={p.clay} opacity={cue(frame,8,14)*.78}/>
    <path d={inkPath(k,cx,cy,.984)} fill={p.pine} opacity={cue(frame,8,16)}/>
    <g clipPath={`url(#${key})`}><Landscape p={p} variant="coast"/></g>
    <path d={inkPath(k,cx,cy,.952)} fill="none" stroke={p.light} strokeWidth={3}
      opacity={Math.sin(Math.PI*k)*.75}/>
    <g fill={p.clay} opacity={Math.sin(Math.PI*k)}>
      {[0,1,2,3,4,5,6].map(i=>{
        const a=i*2.399+1;const r=(22+k*1420)*(1.05+i*.017);
        return <circle key={i} cx={cx+Math.cos(a)*r} cy={cy+Math.sin(a)*r*.83} r={(i%3+2)*5*Math.sin(k*Math.PI)}/>;
      })}
    </g>
    <Grain uid={uid}/>
  </ArtSvg>;
}

export function FocusShift({frame,p,uid}: BeatProps) {
  const t=cue(frame,17,59,Easing.inOut(Easing.sin));
  const close=`${uid}-close`; const far=`${uid}-far`; const middle=`${uid}-middle`;
  const back=`${uid}-ground`; const brass=`${uid}-brass`; const ceramic=`${uid}-ceramic`;
  const blurFar=mix(0,13,t); const blurClose=mix(16,0,t);
  const base=mix(.85,1.05,t);
  return <ArtSvg>
    <defs>
      <linearGradient id={back} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stopColor={p.sky}/><stop offset=".625" stopColor={p.paper}/><stop offset=".627" stopColor={p.matte}/>
        <stop offset="1" stopColor={p.line}/>
      </linearGradient>
      <linearGradient id={brass} x1="0" x2="1" y1="0" y2=".72">
        <stop stopColor={p.clay}/><stop offset=".58" stopColor={p.sun}/><stop offset="1" stopColor={p.light}/>
      </linearGradient>
      <linearGradient id={ceramic} x1="0" x2="1" y1="0" y2="1">
        <stop stopColor={p.pine}/><stop offset="1" stopColor={p.sky}/>
      </linearGradient>
      <filter id={far} x="-.25" y="-.25" width="1.5" height="1.5"><feGaussianBlur stdDeviation={blurFar}/></filter>
      <filter id={close} x="-.3" y="-.3" width="1.6" height="1.6"><feGaussianBlur stdDeviation={blurClose}/></filter>
      <filter id={middle} x="-.45" y="-.8" width="1.9" height="2.6"><feGaussianBlur stdDeviation="17"/></filter>
    </defs>
    <rect width={W} height={H} fill={`url(#${back})`}/>
    <path d="M0 566H1600" stroke={p.light} opacity=".48" strokeWidth="3"/>
    <path d="M0 711H1600 M0 766H1600 M0 836H1600" stroke={p.softInk} opacity=".2" strokeWidth="2"/>
    <ellipse cx="628" cy="653" rx="202" ry="30" fill={p.pine} opacity=".3" filter={`url(#${middle})`}/>
    <ellipse cx="1041" cy="761" rx="302" ry="48" fill={p.pine} opacity=".28" filter={`url(#${middle})`}/>
    <g filter={`url(#${far})`} transform={`translate(${28*t} ${-17*t})`}>
      <path d="M504 629V476A118 118 0 0 1 740 476V629H688V478A66 66 0 0 0 556 478V629Z" fill={`url(#${brass})`}/>
      <path d="M505 626V479A117 117 0 0 1 740 479" fill="none" stroke={p.light} strokeWidth="4" opacity=".7"/>
      <path d="M544 627V486A79 79 0 0 1 702 486V627" fill="none" stroke={p.ink} strokeWidth="2" opacity=".37"/>
      <path d="M505 628H554M690 628H740" stroke={p.pine} opacity=".45" strokeWidth="4"/>
    </g>
    <g filter={`url(#${close})`} transform={`translate(${990*(1-base)+40*(1-t)} ${700*(1-base)}) scale(${base})`}>
      <circle cx="1010" cy="523" r="208" fill={`url(#${ceramic})`}/>
      <circle cx="1010" cy="523" r="199" fill="none" stroke={p.light} strokeWidth="2" opacity=".54"/>
      <circle cx="1010" cy="523" r="171" fill="none" stroke={p.light} strokeWidth="2" opacity=".45"/>
      <g fill="none" stroke={p.light} strokeWidth="2.8" opacity=".68">
        {[0,19,38,57].map(d=><path key={d} transform={`translate(0 ${d})`} d="M854 537Q936 425 1014 505T1153 495"/>)}
      </g>
      <path d="M868 388A197 197 0 0 1 1074 336" fill="none" stroke={p.light} strokeWidth="5" strokeLinecap="round" opacity=".72"/>
    </g>
    <CornerMarks color={p.softInk}/>
    <Grain uid={uid}/>
  </ArtSvg>;
}

export function PassingImages({frame,p,uid}: BeatProps) {
  const t=cue(frame,13,67);
  const key=`${uid}-print`; const shadow=`${uid}-image-shadow`;
  const descriptors=['dune','coast','grove'] as const;
  return <ArtSvg>
    <defs>
      <clipPath id={key}><rect x="13" y="13" width="744" height="418" rx="8"/></clipPath>
      <filter id={shadow} x="-.3" y="-.3" width="1.6" height="1.6">
        <feDropShadow dx="0" dy="21" stdDeviation="17" floodColor="#142927" floodOpacity=".28"/>
      </filter>
    </defs>
    <rect width={W} height={H} fill={p.paper}/>
    <circle cx="801" cy="444" r="321" fill={p.sun} opacity=".31"/>
    <circle cx="801" cy="444" r="343" fill="none" stroke={p.clay} strokeWidth="2" opacity=".62"/>
    <circle cx="801" cy="444" r="361" fill="none" stroke={p.clay} strokeWidth="2" opacity=".38"/>
    <path d="M102 470H1498" stroke={p.line} strokeWidth="2" strokeDasharray="4 11"/>
    {descriptors.map((v,i)=>{
      const q=i-1+(.54-t)*2.12;
      const depth=Math.max(0,1-Math.abs(q)*.48);
      return {v,q,depth};
    }).sort((a,b)=>a.depth-b.depth).map(({v,q,depth})=>{
      const x=800+q*683; const y=448+(1-depth)*111;
      const s=.7+depth*.28;
      return <g key={v} transform={`translate(${x} ${y}) rotate(${q*11}) scale(${s}) translate(-385 -222)`}>
        <rect width="770" height="444" rx="18" fill={p.light} filter={`url(#${shadow})`}/>
        <g clipPath={`url(#${key})`}>
          <g transform="translate(13 13) scale(.465)"><Landscape p={p} variant={v}/></g>
        </g>
      </g>;
    })}
    <CornerMarks color={p.softInk}/>
    <Grain uid={uid}/>
  </ArtSvg>;
}

export function ContactLighting({frame,p,uid}: BeatProps) {
  const arrival=cue(frame,10,52,Easing.in(Easing.cubic));
  const pressure=frame<52?0:frame<56?cue(frame,52,56,Easing.out(Easing.quad)):1-cue(frame,56,66);
  const glow=frame<50?0:frame<55?cue(frame,50,55):mix(1,.37,cue(frame,55,78));
  const approachX=cubic(1112,1095,954,796,arrival);
  const approachY=cubic(280,278,315,476,arrival);
  const lScale=1+pressure*.045;
  const base=`${uid}-base`; const halo=`${uid}-halo`; const core=`${uid}-core`;
  const metal=`${uid}-metal`; const ring=`${uid}-ring`; const shadow=`${uid}-shadow`;
  return <ArtSvg>
    <defs>
      <radialGradient id={base} gradientUnits="userSpaceOnUse" cx="800" cy="458" r="850">
        <stop stopColor={p.pine}/><stop offset="1" stopColor={p.matte}/>
      </radialGradient>
      <radialGradient id={halo}>
        <stop stopColor={p.light} stopOpacity=".87"/><stop offset=".38" stopColor={p.sun} stopOpacity=".61"/>
        <stop offset=".72" stopColor={p.clay} stopOpacity=".28"/><stop offset="1" stopColor={p.clay} stopOpacity="0"/>
      </radialGradient>
      <radialGradient id={core}>
        <stop stopColor="white"/><stop offset=".17" stopColor={p.light}/><stop offset=".49" stopColor={p.sun} stopOpacity=".7"/>
        <stop offset="1" stopColor={p.clay} stopOpacity="0"/>
      </radialGradient>
      <linearGradient id={metal} x1="0" x2="1" y1="0" y2="1">
        <stop stopColor={p.sky}/><stop offset=".5" stopColor={p.pine}/><stop offset="1" stopColor="#172c23"/>
      </linearGradient>
      <linearGradient id={ring} x1="0" x2="1" y1="0" y2="1">
        <stop stopColor={p.sun}/><stop offset=".55" stopColor={p.clay}/><stop offset="1" stopColor={p.pine}/>
      </linearGradient>
      <filter id={shadow} x="-.5" y="-.5" width="2" height="2"><feGaussianBlur stdDeviation={mix(31,11,arrival)}/></filter>
    </defs>
    <rect width={W} height={H} fill={`url(#${base})`}/>
    <ellipse cx="800" cy="796" rx="578" ry="96" fill="#14221d" opacity=".53" filter={`url(#${shadow})`}/>
    <path d="M231 605V661C231 746 479 815 799 815S1369 746 1369 661V605Z" fill="#20372f"/>
    <ellipse cx="800" cy="605" rx="569" ry="158" fill={p.pine} stroke={p.sky} strokeWidth="3"/>
    <ellipse cx="800" cy="605" rx="476" ry="125" fill="#263f36" stroke={`url(#${ring})`} strokeOpacity=".48" strokeWidth="3"/>
    <ellipse cx="800" cy="604" rx={470*lScale} ry={124*lScale} fill={`url(#${halo})`} opacity={glow}/>
    <ellipse cx={approachX+82*(1-arrival)} cy={610+14*(1-arrival)} rx={mix(199,137,arrival)} ry={mix(57,32,arrival)}
      fill="#10201a" opacity={mix(.43,.7,arrival)} filter={`url(#${shadow})`}/>
    <g transform={`translate(${approachX} ${approachY+pressure*5}) scale(${1+pressure*.085} ${1-pressure*.085})`}>
      <path d="M-112 53V95C-112 121-62 140 0 140S112 121 112 95V53Z" fill={`url(#${metal})`}/>
      <ellipse cy="53" rx="112" ry="39" fill={p.sky} stroke={p.light} strokeOpacity=".7" strokeWidth="2"/>
      <ellipse cy="53" rx="87" ry="27" fill={p.pine} stroke={p.light} strokeOpacity=".61" strokeWidth="3"/>
      <ellipse cy="53" rx="70" ry="20" fill={p.light} opacity={.24+.35*glow}/>
      <path d="M-79 103C-37 124 37 124 79 103" fill="none" stroke={p.sun} strokeWidth="4" opacity={glow}/>
    </g>
    <ellipse cx="796" cy={612+pressure*3} rx={157*(1+pressure*.22)} ry={39*(1+pressure*.25)} fill={`url(#${core})`} opacity={glow*.91}/>
    <CornerMarks color={p.light} opacity={.36}/>
    <Grain uid={uid}/>
  </ArtSvg>;
}
