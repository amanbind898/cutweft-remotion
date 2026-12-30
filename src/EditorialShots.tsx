import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';

const ink = '#182e29';
const paper = '#f4eedc';
const vermilion = '#bb4027';
const progress = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic),
  });

export function TypeRegister({word = 'PROOF'}: {word?: string}) {
  const frame = useCurrentFrame();
  const separation = 74 * (1 - progress(frame, 10, 48));
  const text = word.trim().slice(0, 12) || 'PROOF';
  return <AbsoluteFill style={{background: paper}}>
    <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}}>
      <path d="M180 320v-80h80 M1660 240h80v80 M180 760v80h80 M1660 840h80v-80" fill="none" stroke={ink} strokeWidth="7"/>
      <g fontFamily="Inter Variable, sans-serif" textAnchor="middle" fontWeight="900"
        fontSize={Math.min(365, 1970 / text.length)} letterSpacing="-8">
        {[[vermilion,-separation],['#288889',separation],[ink,0]].map(([fill,dx]) =>
          <text key={fill} x={960 + Number(dx)} y="665" fill={String(fill)}>{text}</text>)}
      </g>
      <text x="180" y="932" fill={ink} fontSize="34" fontFamily="monospace">
        {frame < 48 ? 'ALIGNING PRINT PLATES' : 'PRINT IN REGISTER'}
      </text>
    </svg>
  </AbsoluteFill>;
}

export function DeltaLedger({before = 420, after = 170}: {before?: number; after?: number}) {
  const frame = useCurrentFrame();
  const scale = 1240 / Math.max(1, before, after);
  const current = interpolate(progress(frame, 20, 65), [0,1], [before,after]);
  return <AbsoluteFill style={{background:ink}}>
    <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}} fontFamily="Inter Variable, sans-serif" fill={paper}>
      <text x="190" y="225" fontSize="96" fontWeight="700">Response time</text>
      {[{label:'Before',value:before,y:430,color:'#8dab9e'},{label:'After',value:current,y:710,color:'#f4a879'}].map(row =>
        <g key={row.label}><text x="190" y={row.y} fontSize="49">{row.label}</text>
          <text x="1650" y={row.y} textAnchor="end" fontSize="70">{Math.round(row.value)} ms</text>
          <rect x="190" y={row.y+30} width={Math.max(0,row.value*scale)} height="75" fill={row.color}/></g>)}
      <path d="M190 875h1240" stroke={paper} opacity=".38" strokeWidth="3"/>
    </svg>
  </AbsoluteFill>;
}

export function ClaimTicket({ticket = 'JOB 042'}: {ticket?: string}) {
  const frame = useCurrentFrame();
  const claim = progress(frame, 24, 56);
  const stamp = progress(frame, 56, 68);
  return <AbsoluteFill style={{background:'#efdfbf'}}>
    <svg viewBox="0 0 1920 1080" style={{width:'100%',height:'100%'}} fontFamily="Inter Variable, sans-serif" fill={ink}>
      <text x="170" y="230" fontSize="94" fontWeight="750">Claim a print job</text>
      <path d="M195 585h1510" stroke={ink} strokeWidth="10"/>
      {[['Queue',430],['Worker',1470]].map(([label,x])=><text key={label} x={x} y="824" textAnchor="middle" fontSize="47">{label}</text>)}
      <g transform={`translate(${430+1040*claim} ${580-62*Math.sin(Math.PI*claim)}) rotate(${-7*Math.sin(Math.PI*claim)})`}>
        <rect x="-198" y="-135" width="396" height="270" rx="8" fill={paper} stroke={ink} strokeWidth="5"/>
        <path d="M-178 -70h356" stroke={ink} strokeDasharray="10 9"/>
        <text textAnchor="middle" y="18" fontSize="46" fontWeight="720">{ticket.slice(0,12)}</text>
        <text textAnchor="middle" y="89" opacity={stamp} fill={vermilion} fontWeight="800" fontSize="35">CLAIMED</text>
      </g>
    </svg>
  </AbsoluteFill>;
}
