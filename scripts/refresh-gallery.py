"""Refresh checked-in gallery assets after native proof renders. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import argparse
import json
import shutil

parser = argparse.ArgumentParser()
parser.add_argument('--include-retry', action='store_true', help='Merge a subsequent verified subset report into the full report')
args = parser.parse_args()
root=Path(__file__).resolve().parents[1]
rows=json.loads((root/'presets/shots.json').read_text(encoding='utf8'))
proofs=root/'out/catalog-proofs'
report=json.loads((proofs/'report.json').read_text(encoding='utf8'))
expected={r['id'] for r in rows}
by_id={r['id']:r for r in report}
if set(by_id)!=expected or len(report)!=len(rows):
    raise SystemExit('Run the complete native proof audit first.')
if args.include_retry:
    retry=json.loads((proofs/'report-subset.json').read_text(encoding='utf8'))
    failed={r['id'] for r in report if r['status']!='passed'}
    if set(r['id'] for r in retry)!=failed or any(r['status']!='passed' for r in retry):
        raise SystemExit('Retry report must contain exactly the failed IDs, all passing.')
    by_id.update({r['id']:r for r in retry})
if any(r['status']!='passed' for r in by_id.values()):
    raise SystemExit('Resolve all failed proof renders before refreshing.')
posters=root/'gallery/posters';posters.mkdir(parents=True,exist_ok=True)
out=root/'docs/media/catalog';out.mkdir(parents=True,exist_ok=True)
for r in rows:
    f=proofs/(r['id']+'.jpg')
    with Image.open(f) as im:
        im.verify()
    shutil.copy2(f,posters/f.name)
def font(n,bold=False):
    candidates=['arialbd.ttf','DejaVuSans-Bold.ttf','LiberationSans-Bold.ttf'] if bold else ['arial.ttf','DejaVuSans.ttf','LiberationSans-Regular.ttf']
    for name in candidates:
        try:return ImageFont.truetype(name,n)
        except OSError:pass
    return ImageFont.load_default(size=n)
heading=font(32,True);label=font(15)
imported=[r for r in rows if r['id'].startswith('Sc')]
cats=list(dict.fromkeys(r['category'] for r in imported))
groups={'cutweft':[r for r in rows if not r['id'].startswith('Sc')],**{c:[r for r in imported if r['category']==c] for c in cats}}
for cat,group in groups.items():
    cols=4;tw=320;th=180;gap=16;pad=24;top=90;rowh=218
    W=2*pad+cols*tw+(cols-1)*gap;H=top+((len(group)+cols-1)//cols)*rowh+pad
    im=Image.new('RGB',(W,H),'#172824');d=ImageDraw.Draw(im)
    title=cat.replace('-',' ').title().replace('Ui','UI')
    d.text((pad,18),title,font=heading,fill='#f3eddb')
    d.text((pad,58),f'{len(group)} actual native Remotion proof frames',font=label,fill='#b5c0ae')
    for i,r in enumerate(group):
        x=pad+(i%cols)*(tw+gap);y=top+(i//cols)*rowh
        with Image.open(posters/(r['id']+'.jpg')) as proof:
            im.paste(proof.convert('RGB').resize((tw,th),Image.Resampling.LANCZOS),(x,y))
        d.text((x,y+188),r['id'],font=label,fill='#f3eddb')
    im.save(out/(cat+'.jpg'),quality=89,optimize=True)
if args.include_retry:
    (proofs/'report.json').write_text(json.dumps([by_id[r['id']] for r in rows],indent=2)+'\n',encoding='utf8')
print(f'Refreshed {len(rows)} checked posters and {len(groups)} category sheets.')
