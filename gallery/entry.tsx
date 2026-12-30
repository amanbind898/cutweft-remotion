import '@fontsource-variable/inter';
import './style.css';
import {createRoot} from 'react-dom/client';
import {useEffect, useMemo, useRef, useState} from 'react';
import {Player, type PlayerRef} from '@remotion/player';
import catalog from '../presets/shots.json';
import {buildPlan, searchCatalog, type CatalogRow} from '../src/catalog-model.mjs';
import {PlannedFilm} from '../src/PlannedFilm';
const repo = 'https://github.com/amanbind898/cutweft-remotion';
const categories = [...new Set(catalog.map(s=>s.category))].sort();
const title = (id:string) => id.replace(/^Sc(?=[A-Z])/,'').replace(/([a-z0-9])([A-Z])/g,'$1 $2').replace(/([A-Z])([A-Z][a-z])/g,'$1 $2');
const label = (c:string) => c === 'all' ? 'All shots' : c === 'ui' ? 'UI' : c === 'ui-entrance' ? 'UI entrance' : c.replace(/-/g,' ').replace(/^./,x=>x.toUpperCase());
const time = (frames:number) => (frames/30).toFixed(1)+'s';
const poster = (id:string) => './posters/'+id+'.jpg';
type PreviewRecord={url:string;bytes:number;frames:number};
type PreviewManifest=Record<string,PreviewRecord>;
function MotionThumb({row,motion,enabled}:{row:CatalogRow;motion?:PreviewRecord;enabled:boolean}){
  const video=useRef<HTMLVideoElement>(null);
  const [loaded,setLoaded]=useState(false);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const el=video.current;
    if(!el||!motion||!enabled||failed)return;
    const watcher=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting&&entry.intersectionRatio>=0.5&&!document.hidden){
          if(!el.getAttribute('src'))el.src=motion.url;
          void el.play().catch(()=>{});
        }else el.pause();
      }
    },{threshold:[0,0.5]});
    const hide=()=>{if(document.hidden)el.pause();else{watcher.unobserve(el);watcher.observe(el);}};
    watcher.observe(el);document.addEventListener('visibilitychange',hide);
    return()=>{watcher.disconnect();document.removeEventListener('visibilitychange',hide);el.pause();};
  },[motion,enabled,failed]);
  return <div className="thumb"><img src={poster(row.id)} alt="" width="384" height="216" loading="lazy"/>
    {motion&&!failed&&<video ref={video} className={loaded&&enabled?'motion-thumb shown':'motion-thumb'} poster={poster(row.id)} muted loop playsInline preload="none" aria-hidden="true" disablePictureInPicture onPlaying={()=>setLoaded(true)} onError={()=>setFailed(true)}/>}
    <span className="duration">{time(row.durationFrames)}</span>
    {motion&&<span className="video-chip">MP4</span>}
  </div>;
}
const readSelection = () => catalog.find(row => '#'+row.id===location.hash)?.id ?? 'ScExplodedView';

function App(){
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('all');
  const [selected,setSelected]=useState(readSelection);
  const [queue,setQueue]=useState<string[]>([]);
  const [notice,setNotice]=useState('');
  const [previews,setPreviews]=useState<PreviewManifest>({});
  const [animate,setAnimate]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches&&!(navigator as Navigator&{connection?:{saveData?:boolean}}).connection?.saveData);
  useEffect(()=>{let active=true;fetch('./preview-manifest.json').then(r=>r.ok?r.json():{}).then((m:PreviewManifest)=>{if(active)setPreviews(m);}).catch(()=>{});return()=>{active=false;};},[]);
  const [showPlan,setShowPlan]=useState(false);
  const player=useRef<PlayerRef>(null);
  const preview=useRef<HTMLElement>(null);
  const search=useRef<HTMLInputElement>(null);
  const shot=catalog.find(row=>row.id===selected) ?? catalog[0];
  const selection=useMemo(()=>buildPlan(catalog,[shot.id]),[shot.id]);
  const visible=useMemo(()=>searchCatalog(catalog,query,category),[query,category]);
  const plan=useMemo(()=>queue.length ? buildPlan(catalog,queue) : null,[queue]);
  useEffect(()=>{const fn=()=>setSelected(readSelection());window.addEventListener('hashchange',fn);return()=>window.removeEventListener('hashchange',fn);},[]);
  useEffect(()=>{const fn=(e:KeyboardEvent)=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes((e.target as HTMLElement)?.tagName)){e.preventDefault();search.current?.focus();}};window.addEventListener('keydown',fn);return()=>window.removeEventListener('keydown',fn);},[]);
  useEffect(()=>{if(!notice)return;const t=setTimeout(()=>setNotice(''),3000);return()=>clearTimeout(t);},[notice]);
  const select=(row:CatalogRow)=>{setSelected(row.id);history.replaceState(null,'','#'+row.id);if(matchMedia('(max-width: 900px)').matches)preview.current?.scrollIntoView({block:'start',behavior:'instant'});};
  const copy=async(text:string, what:string)=>{try{await navigator.clipboard.writeText(text);setNotice(what+' copied');}catch{setNotice('Clipboard unavailable. Select the text or download the plan.');setShowPlan(true);}};
  const add=()=>{setQueue(q=>[...q,shot.id]);setNotice(title(shot.id)+' added to plan');};
  const shift=(index:number,amount:number)=>setQueue(q=>{const next=[...q];const j=index+amount;if(j<0||j>=q.length)return q;[next[index],next[j]]=[next[j],next[index]];return next;});
  const download=()=>{if(!plan)return;const url=URL.createObjectURL(new Blob([JSON.stringify(plan,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='cutweft-plan.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setNotice('Plan downloaded');};
  return <>
    <header className="topbar"><a className="brand" href="./"><img src="./cutweft-mark.svg" width="32" height="32" alt=""/><strong>Cutweft</strong></a><span className="divider"/><span className="current">Motion library</span><nav aria-label="Project"><a href={repo+'/blob/main/docs/shots.md'}>Catalog docs</a><a href={repo}>GitHub ↗</a></nav></header>
    <main id="main" className="workspace"><aside className="categories"><h2>Browse library</h2><div className="category-list">{['all',...categories].map(c=><button key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>setCategory(c)}><span>{label(c)}</span><span className="count">{c==='all'?catalog.length:catalog.filter(r=>r.category===c).length}</span></button>)}</div><p className="side-note">Native Remotion · 30 fps<br/>All {catalog.length} proof frames verified.</p><a className="attribution" href={repo+'/blob/main/docs/third-party.md'}>Source &amp; licenses ↗</a></aside>
    <section className="results" id="shot-results"><div className="section-head"><h1>Find your next shot.</h1><p>Discover {catalog.length} frame-verified motion studies, then turn a selection into an editable film.</p></div>
    <div className="searchbox"><label className="sr-only" htmlFor="search">Search shots</label><input id="search" ref={search} value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search shots, camera moves, effects…" autoComplete="off"/>{query?<button aria-label="Clear search" onClick={()=>setQuery('')}>Clear</button>:<kbd>/</kbd>}</div>
    <div className="resultline"><h2>{label(category)}</h2><div className="result-actions">{Object.keys(previews).length>0&&<button className="motion-toggle" aria-pressed={animate} onClick={()=>setAnimate(v=>!v)}>{animate?'Pause previews':'Play previews'}</button>}<span aria-live="polite">{visible.length} {visible.length===1?'shot':'shots'}</span></div></div>
    {visible.length ? <div className="shot-grid">{visible.map(row=><button key={row.id} className={'shot-card '+(shot.id===row.id?'selected':'')} onClick={()=>select(row)} aria-pressed={shot.id===row.id} aria-label={'Preview '+title(row.id)}><MotionThumb row={row} motion={previews[row.id]} enabled={animate}/><div className="card-info"><strong>{title(row.id)}</strong><span>{label(row.category)}</span></div></button>)}</div>:<div className="empty"><h3>No matching shots</h3><p>Try a broader keyword or another category.</p><button onClick={()=>{setQuery('');setCategory('all');}}>Reset filters</button></div>}
    </section>
    <aside className="inspector" ref={preview}><section aria-label="Shot preview"><button className="back-results" onClick={()=>document.getElementById("shot-results")?.scrollIntoView({block:"start"})}>↑ Back to shots</button><div className="panel-label"><span>Preview</span><span className="live-label">Native playback</span></div>
      <h2>{title(shot.id)}</h2><p className="description">{shot.use}</p>
      <div className="player"><Player key={shot.id} ref={player} component={PlannedFilm} inputProps={selection} durationInFrames={selection.durationFrames} compositionWidth={1920} compositionHeight={1080} fps={30} controls loop={false} showVolumeControls={false} initiallyShowControls={true} showPosterWhenUnplayed renderPoster={()=> <img className="player-poster" src={poster(shot.id)} alt={'Proof of '+title(shot.id)}/>} errorFallback={({error})=><div className="player-error">Preview failed: {error.message}. Select another shot or open source in Studio.</div>} style={{width:'100%',aspectRatio:'16/9'}}/></div>
      <div className="meta"><span>{time(shot.durationFrames)} / {shot.durationFrames} frames</span><span>1920 × 1080</span></div>
      <div className="idline"><code>{shot.id}</code><button onClick={()=>copy(shot.id,'Shot ID')}>Copy ID</button></div>
      <div className="actions"><button className="primary" onClick={add}>+ Add to plan</button><button onClick={()=>copy(new URL('#'+shot.id,location.href).href,'Shot link')}>Copy link</button><a className="button" href={repo+'/blob/main/'+shot.source}>Source ↗</a></div>
      <p className="provenance">{shot.id.startsWith('Sc')?'Cutweft-branded adapted demo · Apache-2.0 · source-level customization':'Original Cutweft shot · MIT · editable props'}. <a href={repo+'/blob/main/docs/third-party.md'}>Credits</a></p>
    </section>
    <section className="plan"><div className="panel-label"><span>Your shot plan</span><span>{queue.length} {queue.length===1?'shot':'shots'} · {plan?time(plan.durationFrames):'0.0s'}</span></div>
    {queue.length? <ol>{queue.map((id,index)=><li key={index+'-'+id}><span className="plan-index">{String(index+1).padStart(2,'0')}</span><span className="plan-name">{title(id)}</span><button aria-label={'Move '+title(id)+' up'} disabled={index===0} onClick={()=>shift(index,-1)}>↑</button><button aria-label={'Move '+title(id)+' down'} disabled={index===queue.length-1} onClick={()=>shift(index,1)}>↓</button><button aria-label={'Remove '+title(id)} onClick={()=>setQueue(q=>q.filter((_,i)=>i!==index))}>×</button></li>)}</ol>:<p className="empty-plan">Select a shot and add it to create your native Remotion edit plan.</p>}
    <div className="actions"><button className="primary" disabled={!plan} onClick={download}>Download JSON</button><button disabled={!plan} onClick={()=>plan&&copy(JSON.stringify(plan,null,2),'Plan JSON')}>Copy JSON</button><button disabled={!plan} onClick={()=>setShowPlan(v=>!v)}>{showPlan?'Hide':'View'} plan</button></div>
    {showPlan&&plan&&<><label htmlFor="plan-json" className="sr-only">Plan JSON</label><textarea readOnly id="plan-json" rows={9} value={JSON.stringify(plan,null,2)}/><button onClick={()=>copy('npx remotion studio src/index.ts --props=cutweft-plan.json','Studio command')}>Copy open-in-Studio command</button></>}
    <p className="side-note">Export a JSON plan, open PlannedFilm in native Studio and render. No app-specific timeline format.</p></section></aside>
    </main><div className="toast" role="status" aria-live="polite">{notice}</div>
  </>;
}
createRoot(document.getElementById('root')!).render(<App/>);
