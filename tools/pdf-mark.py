# Run from the main folder. Needs: pypdf, pikepdf, playwright with Chrome.
# Makes the watermark darker and adds one clear copyright line at the head of every page.
import glob,io,collections,pikepdf
from pypdf import PdfReader,PdfWriter
from pypdf.generic import NameObject as N,FloatObject,StreamObject,ArrayObject,DictionaryObject,DecodedStreamObject
from playwright.sync_api import sync_playwright
T={'en':'© Saurabh Misra, Advocate &nbsp;|&nbsp; saurabhmisra.in &nbsp;|&nbsp; All rights reserved','hi':'© सौरभ मिश्रा, अधिवक्ता &nbsp;|&nbsp; saurabhmisra.in &nbsp;|&nbsp; सर्वाधिकार सुरक्षित'}
fs=sorted(glob.glob('articles/*/*.pdf')+glob.glob('articles/*/hi/*.pdf'));A=.17
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome');pg=b.new_page();ov={}
    for l,t in T.items():
        pg.set_content(f'<html lang="{l}"><body style="margin:0"><div style="position:absolute;top:6mm;left:0;width:210mm;text-align:center;font:700 9.5pt Carlito,\'Noto Sans Devanagari\';color:#8a6414">{t}</div></body></html>')
        ov[l]=pg.pdf(format='A4',print_background=True,margin=dict(top='0',bottom='0',left='0',right='0'))
    b.close()
how=collections.Counter()
for f in fs:
    w=PdfWriter(clone_from=f);l='hi' if '/hi/' in f else 'en'
    if (w.metadata or {}).get('/Marked'):print('already',f);continue
    o=PdfReader(io.BytesIO(ov[l])).pages[0]
    fm=DecodedStreamObject();fm.set_data(o.get_contents().get_data())
    fm.update({N('/Type'):N('/XObject'),N('/Subtype'):N('/Form'),N('/BBox'):o.mediabox,N('/Resources'):o['/Resources'].clone(w)})
    fr=w._add_object(fm.flate_encode());pre=DecodedStreamObject();pre.set_data(b'q\n');pr=w._add_object(pre)
    suf=DecodedStreamObject();suf.set_data(b'\nQ\nq /CpLine Do Q\n');sr=w._add_object(suf);done={}
    for i,q in enumerate(w.pages):
        r=q['/Resources'].get_object();hit=0
        for v in r.get('/ExtGState',{}).values():
            g=v.get_object()
            if 0<float(g.get('/ca',1))<.15:g[N('/ca')]=FloatObject(A);done[id(g)]=1;how['tint']+=1
            hit|=id(g) in done
        for v in r.get('/XObject',{}).values():
            x=v.get_object()
            if x.get('/Subtype')=='/Image' and '/SMask' in x:
                m=x['/SMask'].get_object()
                if id(m) not in done:
                    d=m.get_data();mx=max(d)
                    if mx<60:
                        k=A*255/mx;n=DecodedStreamObject();n.set_data(bytes(min(255,round(z*k)) for z in d))
                        n.update({a:c for a,c in m.items() if a not in('/Filter','/DecodeParms','/Length')});e=n.flate_encode();y=w._add_object(e);x[N('/SMask')]=y;done[id(y.get_object())]=1;how['image']+=1;hit=1
                else:hit=1
        if not hit:print('NO WATERMARK FOUND',f,i+1)
        if '/XObject' not in r:r[N('/XObject')]=DictionaryObject()
        r['/XObject'].get_object()[N('/CpLine')]=fr
        c=q.raw_get('/Contents');c0=c.get_object()
        q[N('/Contents')]=ArrayObject([pr,*(c0 if isinstance(c0,ArrayObject) else [c]),sr])
    w.add_metadata({'/Marked':'1'});w.write(f)
    with pikepdf.open(f,allow_overwriting_input=True) as z:z.save(f,object_stream_mode=pikepdf.ObjectStreamMode.generate)
print(len(fs),'files',how)
