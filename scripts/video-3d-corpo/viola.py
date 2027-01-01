# colori scritti nel codice che cadono nel viola/lilla (tinta 245-325, saturazione oltre 0,18)
import re,glob,colorsys,os
Q=os.path.dirname(os.path.abspath(__file__))
for f in sorted(glob.glob(Q+'/*/scena.js')+glob.glob(Q+'/*.js')):
    for n,l in enumerate(open(f),1):
        for m in re.finditer(r"(?:0x|#)([0-9a-fA-F]{6})\b",l):
            r,g,b=[int(m[1][i:i+2],16)/255 for i in (0,2,4)]; h,s,v=colorsys.rgb_to_hsv(r,g,b); h*=360
            if 236<h<330 and s>0.12 and v>0.35: print(os.path.relpath(f,Q),n,m[0],round(h),round(s,2))
