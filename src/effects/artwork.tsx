import type {ReactNode} from 'react';

export const W = 1600;
export const H = 900;
export type PaletteName = 'paper' | 'midnight';
export type Palette = {
  matte: string; paper: string; ink: string; softInk: string; pine: string;
  moss: string; sky: string; sun: string; clay: string; line: string; light: string;
};

export const PALETTES: Record<PaletteName, Palette> = {
  paper: {matte:'#ede9dd', paper:'#f9f4e5', ink:'#192e28', softInk:'#4b5b4d', pine:'#274b42',
    moss:'#a5b778', sky:'#b4c4b3', sun:'#ebbe62', clay:'#cd7155', line:'#d5d2bf', light:'#fff3c9'},
  midnight: {matte:'#191e2c', paper:'#242b40', ink:'#f8ecdc', softInk:'#d2c9cb', pine:'#344261',
    moss:'#adc59e', sky:'#536783', sun:'#dfb760', clay:'#df856c', line:'#444d65', light:'#ffedc0'},
};

type ArtProps = {p: Palette; variant?: 'dune'|'coast'|'grove'; detail?: boolean};
export const mountainPoint = (i: number, phase: number) =>
  Math.round(552+104*Math.sin(i*1.21+phase)+30*Math.cos(i*2.1-phase));

const mountain = (phase: number) => Array.from({length:9}, (_, i) =>
  `${i*200},${mountainPoint(i,phase)}`).join(' L ');

type XY=readonly [number,number];
type Banks=readonly [XY,...ReadonlyArray<readonly [XY,XY]>];
// Explicit quadratic control/end points make the exact same shape available to our
// macro-pixel sampler. The shoreline is not guessed from a separate curve.
export const SHORELINE = {
  dune: {
    middle:[[0,692],[[210,557],[439,639]],[[668,721],[902,719]],[[1240,475],[1600,655]]],
    front:[[0,825],[[291,681],[518,752]],[[745,823],[962,808]],[[1290,682],[1600,807]]],
  },
  coast: {
    middle:[[0,687],[[191,731],[415,652]],[[650,552],[866,655]],[[1082,758],[1298,702]],[[1459,678],[1600,568]]],
    front:[[0,813],[[215,722],[431,762]],[[647,802],[873,808]],[[1199,616],[1600,750]]],
  },
  grove: {
    middle:[[0,575],[[198,592],[444,728]],[[649,807],[862,642]],[[1075,477],[1328,644]],[[1477,689],[1600,628]]],
    front:[[0,734],[[250,777],[466,711]],[[682,645],[915,711]],[[1210,842],[1600,704]]],
  },
} as const satisfies Record<'dune'|'coast'|'grove',{middle:Banks;front:Banks}>;

function shorePath([start,...segments]: Banks) {
  return `M${start.join(' ')}${segments.map(([c,e])=>`Q${c.join(' ')} ${e.join(' ')}`).join('')}V900H0Z`;
}
function quad(a:number,b:number,c:number,t:number) {
  return a*(1-t)**2+2*b*t*(1-t)+c*t*t;
}
export function shoreHeight([initial,...segments]: Banks,x:number) {
  let start=initial;
  for(const [control,end] of segments) {
    if(x<=end[0]) {
      let lo=0,hi=1;
      for(let i=0;i<12;i++) {
        const m=(lo+hi)/2;
        if(quad(start[0],control[0],end[0],m)<x) lo=m; else hi=m;
      }
      return quad(start[1],control[1],end[1],(lo+hi)/2);
    }
    start=end;
  }
  return start[1];
}

export function Landscape({p, variant='dune', detail=true}: ArtProps) {
  const dune=variant==='dune'; const coast=variant==='coast';
  const sky=dune ? p.paper : coast ? p.sky : p.pine;
  const bottom=dune ? p.moss : coast ? p.pine : p.clay;
  const mid=dune ? p.clay : coast ? p.moss : p.sky;
  const sx=dune ? 1092 : coast ? 1092 : 525;
  const sy=dune || coast ? 365 : 338;
  const phase=dune ? .25 : coast ? 1.42 : .72;
  return (
    <>
      <rect width={W} height={H} fill={sky}/>
      {detail && <g fill="none" stroke={dune ? p.clay : p.light} opacity=".21">
        {[132,166,204,247].map((r,i)=><circle key={r} cx={sx} cy={sy} r={r} strokeWidth={i===0?3:1.5}/>)}
        <path d={`M112 ${sy}H1488 M${sx} 65V842`} strokeDasharray="2 12" strokeWidth="2"/>
      </g>}
      <circle cx={sx} cy={sy} r={dune || coast ? 112 : 136} fill={p.sun}/>
      <path d={`M ${mountain(phase)} V900 H0 Z`} fill={mid}/>
      <path d={shorePath(SHORELINE[variant].middle)} fill={bottom}/>
      <path d={shorePath(SHORELINE[variant].front)} fill={dune ? p.pine : coast ? p.paper : p.moss}/>
      {detail && <g fill="none" opacity=".52" stroke={dune ? p.light : coast ? p.pine : p.paper} strokeWidth="3">
        {[0,20,43].map(y=><path key={y} transform={`translate(0 ${y})`} d={dune
          ? 'M-31 841Q217 705 492 781T974 846Q1270 706 1650 849'
          : coast ? 'M-10 848Q219 748 431 802T875 839Q1212 648 1610 784'
          : 'M-10 779Q223 814 464 759T912 755Q1215 884 1600 750'}/>)}
      </g>}
      {detail && <CornerMarks color={dune ? p.softInk : p.light} opacity={.47}/>}
    </>
  );
}

export function CornerMarks({color, opacity=.62}: {color: string; opacity?: number}) {
  return <path d="M86 132V87H131 M1469 87H1514V132 M86 768V813H131 M1469 813H1514V768"
    fill="none" stroke={color} opacity={opacity} strokeWidth="3"/>;
}

export function Grain({uid}: {uid: string}) {
  const key=`${uid}-grain`;
  return <>
    <defs><pattern id={key} width="29" height="29" patternUnits="userSpaceOnUse">
      <path d="M3 7h1 M18 13h1 M9 23h1 M25 27h1" stroke="#102219" strokeOpacity=".12"/>
      <path d="M7 3h1 M26 17h1 M15 28h1" stroke="white" strokeOpacity=".28"/>
    </pattern></defs>
    <rect width={W} height={H} fill={`url(#${key})`} pointerEvents="none"/>
  </>;
}

export function ArtSvg({children}: {children: ReactNode}) {
  return <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice"
    width="100%" height="100%" style={{display:'block',overflow:'hidden'}} aria-hidden="true">
    {children}
  </svg>;
}
