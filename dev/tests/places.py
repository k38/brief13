# 左上の地名：地図の場所（PL）がぬけている地名を調べる。[] ならぬけなし。python3 tests/places.py
import re,os
s=open(os.path.join(os.path.dirname(__file__),'..','src.html'),encoding='utf-8').read();PL=s[s.index('const PL=(('):s.index('const placeOf=')]
ks=set(re.findall(r"[{,\n]'([^']+)':",PL));out=set()
for m in re.finditer(r"bg:'([^']+)'[^{}]*?tag:\['([^']*)','([^']*)'\]",s):
    b,n=m.group(1),m.group(3)
    if b.startswith('map') or n in ks or b+'|'+n in ks or b.split(':')[0]+'|'+n in ks: continue
    out.add((b,n))
print(sorted(out) or '[]')
