import json
def lum(c):
 c=[int(c[i:i+2],16)/255 for i in [0,2,4]]
 c=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in c]
 return sum(v*k for v,k in zip(c,[.2126,.7152,.0722]))
def ratio(a,b):
 x,y=sorted((lum(a),lum(b)));return round((y+.05)/(x+.05),2)
palettes={'narrow':('e9dfbc','83b6a2','294e49','f3e8c1'),'siege':('eadbb8','b4a07a','66533c','fff1cf'),'shrines':('e5dfc9','afa0c1','4a3d60','faf0db')}
all=[]
for name,(light,dark,rail,fg) in palettes.items():
 pairs=[('coordinates',fg,rail,4.5)]
 for signal,col in [('legal','204b40'),('capture','801d2a'),('last-origin','583b0e'),('last-destination','70450b')]+([('shrine','63491c'),('shrine-blue','17445d'),('shrine-red','8b252b')] if name=='shrines' else []):
  pairs.extend([(signal+'-light',col,light,3),(signal+'-dark',col,dark,3)])
 for label,a,b,minimum in pairs:
  r=ratio(a,b);assert r>=minimum,(name,label,r);all.append({'arena':name,'signal':label,'foreground':a,'background':b,'ratio':r,'minimum':minimum,'passes':True})
print(f'{len(all)} pairs; minimum ratio {min(x["ratio"] for x in all)}')
open('arena-contrast-results.json','w').write(json.dumps(all,indent=2)+'\n')
