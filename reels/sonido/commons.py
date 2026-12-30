"""Lista audios cortos de dominio público, CC0 o CC BY de dos colecciones de Wikimedia Commons (Gravity Sound y Work With Sounds) y unas pocas búsquedas."""
import json, re, time, urllib.parse, urllib.request
Q=[('"Gravity Sound"',500),('WWS "Work With Sounds"',500),('intitle:stamp',50),('intitle:paper',80),('intitle:typewriter',50),('intitle:camera',60),('intitle:crowd',60),('intitle:heartbeat',30),('intitle:whistle',50),('intitle:door',80),('intitle:clock',80)]
def pide(p):
    for i in range(4):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php',urllib.parse.urlencode({**p,'format':'json','maxlag':5}).encode(),headers={'User-Agent':'EduReelsMediaSearch/1.0 (short educational videos with attribution)'}),timeout=40).read())
        except Exception as e: print('espera',str(e)[:60],flush=True); time.sleep(12*(i+1))
    return {}
V=set()
for q,n in Q:
    print('##',q); c={}; k=0
    while k<n:
        r=pide({'action':'query','generator':'search','gsrsearch':q+' filetype:audio','gsrnamespace':6,'gsrlimit':50,'prop':'imageinfo','iiprop':'url|size|extmetadata','iiextmetadatafilter':'LicenseShortName|Artist',**c}); k+=50
        for p in sorted((r.get('query') or {}).get('pages',{}).values(),key=lambda p:p['title']):
            i=p.get('imageinfo',[{}])[0]; m=i.get('extmetadata',{}); l=m.get('LicenseShortName',{}).get('value','?'); d=float(i.get('duration') or 0)
            if p['title'] in V or d>75 or 'SA' in l or 'GFDL' in l or p['title'][5:8]=='LL-' or not re.search('CC0|CC BY|Public|PD',l): continue
            V.add(p['title']); print('R|',p['title'][5:],'|',round(d,2),'|',l,'|',re.sub('<[^>]+>','',m.get('Artist',{}).get('value','')).strip().replace('\n',' ')[:30],'|',i['url'].split('?')[0].replace('https://upload.wikimedia.org/wikipedia/commons/',''),flush=True)
        if 'continue' not in r: break
        c=r['continue']; time.sleep(3)
    time.sleep(3)
