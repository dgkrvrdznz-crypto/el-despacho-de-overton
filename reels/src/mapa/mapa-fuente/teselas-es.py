import concurrent.futures as cf,urllib.request,os,math
Z=9;n=2**Z
def g(p):
    f=f't/{p[0]}_{p[1]}.png'
    if not os.path.exists(f):
        for _ in range(3):
            try: open(f,'wb').write(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{p[0]}/{p[1]}.png',timeout=30).read());break
            except Exception as e: err=e
        else: print(p,err)
Y=lambda la:(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
X=lambda lo:(lo+180)/360*n
print('Canarias',X(-18.4),X(-13.2),Y(29.6),Y(27.4),'Y43.8',Y(43.8),Y(40),Y(36))
P=[(x,y) for x in range(241,263) for y in range(177,217)]+[(x,y) for x in range(int(X(-18.4)),int(X(-13.2))+1) for y in range(int(Y(29.6)),int(Y(27.4))+1)]
with cf.ThreadPoolExecutor(24) as ex: list(ex.map(g,P))
print(len(P),len(os.listdir('t')))
