import math,concurrent.futures as cf,urllib.request,os
Z=8;n=2**Z
X=lambda lon:(lon+180)/360*n
Y=lambda lat:(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
x0,x1=int(X(-13)),int(X(20));y0,y1=75,112
print(x0,x1,y0,y1,(x1-x0+1)*(y1-y0+1))
def g(p):
    f=f't/{p[0]}_{p[1]}.png'
    if not os.path.exists(f):
        for _ in range(3):
            try: open(f,'wb').write(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{p[0]}/{p[1]}.png',timeout=30).read());break
            except Exception as e: err=e
        else: print(p,err)
with cf.ThreadPoolExecutor(24) as ex: list(ex.map(g,[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]))
