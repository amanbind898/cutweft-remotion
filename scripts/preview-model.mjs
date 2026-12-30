import {createHash} from 'node:crypto';
import {readFile, stat} from 'node:fs/promises';
import {resolve} from 'node:path';

export const maxPreviewBytes = 6 * 1024 * 1024;
export const maxGalleryBytes = 800 * 1024 * 1024;
export function selectPreviewRows(catalog, args) {
  if (args[0] === '--shard') {
    const match = /^(\d+)\/(\d+)$/.exec(args[1] ?? '');
    if (args.length !== 2 || !match) throw new Error('Expected --shard INDEX/TOTAL (one-based)');
    const [, index, total] = match.map(Number);
    if (total < 1 || index < 1 || index > total || total > catalog.length) throw new Error('Invalid preview shard');
    return catalog.filter(row => createHash('sha256').update(row.id).digest().readUInt32BE(0) % total === index - 1);
  }
  const rows = args.length ? catalog.filter(r => args.includes(r.id)) : catalog;
  if (!rows.length || args.some(id => !rows.some(r => r.id === id))) throw new Error('Unknown catalog shot ID');
  return rows;
}
export function validatePreviewProbe(row, probe, bytes) {
  const streams = probe.streams ?? [];
  const video = streams.find(s => s.codec_type === 'video');
  if (streams.length !== 1 || video?.codec_name !== 'h264' || video.pix_fmt !== 'yuv420p'
      || video.width !== 960 || video.height !== 540 || video.avg_frame_rate !== '30/1'
      || Number(video.nb_frames) !== row.durationFrames)
    throw new Error('Unexpected preview codec, size, frame count, rate or audio track: '+row.id);
  if (!Number.isSafeInteger(bytes) || bytes < 1 || bytes > maxPreviewBytes) throw new Error('Preview file size exceeds budget: '+row.id);
}
export async function readPreviewRecords(rows, directory, required = false, fingerprints = null) {
  const records = {};
  let total = 0;
  for (const row of rows) {
    const file = resolve(directory, row.id+'.mp4');
    let record;
    try { record = JSON.parse(await readFile(resolve(directory, row.id+'.json'), 'utf8')); }
    catch (error) { if (!required && error.code === 'ENOENT') continue; throw error; }
    if (fingerprints && (!Object.hasOwn(fingerprints,row.id) || record.fingerprint !== fingerprints[row.id])) {
      if (required) throw new Error('Preview source changed: '+row.id);
      continue;
    }
    const {size} = await stat(file);
    const hash = createHash('sha256').update(await readFile(file)).digest('hex');
    validatePreviewProbe(row,{streams:[{codec_type:'video',codec_name:record.codec,pix_fmt:record.pixelFormat,width:record.width,height:record.height,avg_frame_rate:record.frameRate,nb_frames:record.frames}]},size);
    if (record.id !== row.id || record.bytes !== size || record.sha256 !== hash) throw new Error('Stale/corrupt preview record: '+row.id);
    total += size;
    if (total > maxGalleryBytes) throw new Error('Preview library exceeds hosting size budget');
    records[row.id] = {id:row.id,url:'./media/'+row.id+'.mp4?v='+hash.slice(0,12),bytes:size,frames:record.frames,sha256:hash,fingerprint:record.fingerprint};
  }
  return records;
}
