import {createHash} from 'node:crypto';
import {maxPreviewBytes} from './preview-model.mjs';

const validBase = value => {
  const base=new URL(value);
  if(base.protocol!=='https:'||base.username||base.password||base.search||base.hash||!base.pathname.endsWith('/'))
    throw new Error('Published preview base must be an HTTPS directory URL');
  return base;
};
async function boundedFetch(url, maxBytes, fetcher=fetch) {
  const response=await fetcher(url,{redirect:'error',signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw new Error('Published preview HTTP '+response.status);
  const advertised=Number(response.headers.get('content-length'));
  if(advertised>maxBytes)throw new Error('Published preview exceeds size budget');
  const chunks=[];let bytes=0;
  for await (const chunk of response.body) {
    bytes+=chunk.length;
    if(bytes>maxBytes)throw new Error('Published preview exceeds size budget');
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}
export async function publishedPreviewManifest(base, fetcher=fetch) {
  const bytes=await boundedFetch(new URL('preview-manifest.json',validBase(base)),1024*1024,fetcher);
  return JSON.parse(bytes.toString('utf8'));
}
export async function publishedPreviewCandidate(base, row, expected, manifest, fetcher=fetch) {
  const record=manifest?.[row.id];
  if(!record||record.id!==row.id||record.fingerprint!==expected||record.frames!==row.durationFrames
      ||!Number.isSafeInteger(record.bytes)||record.bytes<1||record.bytes>maxPreviewBytes
      ||!/^([a-f0-9]{64})$/.test(record.sha256))return null;
  // Ignore any URL supplied by the manifest. Only retrieve this known shot ID
  // from the explicitly configured previously published Cutweft gallery.
  const bytes=await boundedFetch(new URL('media/'+encodeURIComponent(row.id)+'.mp4',validBase(base)),maxPreviewBytes,fetcher);
  if(bytes.length!==record.bytes||createHash('sha256').update(bytes).digest('hex')!==record.sha256)
    throw new Error('Published preview checksum mismatch: '+row.id);
  return bytes;
}
