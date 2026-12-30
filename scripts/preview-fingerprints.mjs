import {build} from 'esbuild';
import {createHash} from 'node:crypto';
import {readFile, readdir, stat} from 'node:fs/promises';
import {resolve, relative, isAbsolute} from 'node:path';

const slash = p => p.replaceAll('\\','/');
const hash = parts => createHash('sha256').update(JSON.stringify(parts)).digest('hex');
const safePath = (root, name) => {
  const path = resolve(root,name);
  const rel = slash(relative(root,path));
  if (!rel || rel === '..' || rel.startsWith('../') || isAbsolute(rel)) throw new Error('Preview dependency outside repository: '+name);
  return rel;
};
async function walk(root, directory) {
  const result=[];
  for (const entry of await readdir(resolve(root,directory),{withFileTypes:true})) {
    const name=slash(directory+'/'+entry.name);
    if(entry.isDirectory())result.push(...await walk(root,name));
    else if(entry.isFile())result.push(name);
    else throw new Error('Unexpected symlink/special preview dependency: '+name);
  }
  return result.sort();
}

/**
 * Native render inputs: each shot's actual esbuild dependency closure, plus
 * shared composition registration, all public assets (staticFile may be
 * dynamic), default presets, renderer policy and locked package versions.
 * A dependency analysis warning or nonliteral runtime import forces a
 * conservative all-source fingerprint rather than trusting a stale video.
 */
export async function previewFingerprints(root, catalog) {
  root=resolve(root);
  const entryPoints=[...new Set(catalog.map(row=>safePath(root,row.source)))];
  const result=await build({absWorkingDir:root,entryPoints,bundle:true,metafile:true,write:false,splitting:true,
    format:'esm',platform:'browser',packages:'external',outdir:resolve(root,'out/preview-dependency-index'),logLevel:'silent'});
  const inputs=new Map(Object.entries(result.metafile.inputs).map(([name,info])=>[slash(name),info]));
  const digests=new Map();
  const digest=async name=>{
    name=safePath(root,name);
    if(!digests.has(name))digests.set(name,createHash('sha256').update(await readFile(resolve(root,name))).digest('hex'));
    return [name,digests.get(name)];
  };
  const shared=[
    'package.json','package-lock.json','tsconfig.json','src/index.ts','src/Root.tsx','src/shotcraft/index.ts',
    'scripts/render-previews.mjs','scripts/preview-model.mjs','scripts/preview-fingerprints.mjs',
    ...(await walk(root,'public')),
    ...(await walk(root,'presets')).filter(name=>name!=='presets/shots.json')
  ];
  for(const name of ['remotion.config.ts','remotion.config.js','remotion.config.mjs']){
    try {if((await stat(resolve(root,name))).isFile()) shared.push(name);} catch(error) {if(error.code!=='ENOENT')throw error;}
  }
  let conservative=result.warnings.length>0;
  const sourceFiles=await walk(root,'src');
  for(const name of sourceFiles.filter(f=>/\.[cm]?[jt]sx?$/.test(f))){
    const text=await readFile(resolve(root,name),'utf8');
    // Even literal runtime imports are conservatively invalidated. No code is executed here.
    if(/\b(?:import|require)\s*\(/.test(text)) conservative=true;
  }
  if(conservative)shared.push(...sourceFiles);
  const common=hash(['preview-v3',process.platform,process.arch,await Promise.all([...new Set(shared)].sort().map(digest))]);
  const closure=(entry)=>{
    const seen=new Set();
    const visit=name=>{
      if(seen.has(name))return;
      const info=inputs.get(name);
      if(!info)throw new Error('Unresolved preview source dependency: '+name);
      seen.add(name);
      for(const dependency of info.imports){
        if(!dependency.external)visit(slash(dependency.path));
      }
    };
    visit(safePath(root,entry));
    return [...seen].sort();
  };
  const fingerprints={};
  for(const row of catalog){
    fingerprints[row.id]=hash([common,row.id,row.durationFrames,row.source,await Promise.all(closure(row.source).map(digest))]);
  }
  return fingerprints;
}
