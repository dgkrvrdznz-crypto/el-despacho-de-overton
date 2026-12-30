"""Busca en Wikimedia Commons audios cortos de dominio público, CC0 o CC BY. Imprime y guarda /tmp/commons.json."""
import json, re, time, urllib.parse, urllib.request
Q='stamp sound|rubber stamp|paper rustle|page turn|tearing paper|typewriter|filing cabinet|pen writing sound|camera shutter|crowd murmur|parliament applause|applause|protest crowd|door slam|footsteps corridor|heartbeat|clock ticking|coin drop|cash register|crickets|sad trombone|slide whistle|drum rimshot|boing|bell ding|pop sound|mouse click|notification sound|radio static|glass break|lock key|police siren|cartoon sound|cymbal crash|timpani|orchestra hit|church bell'.split('|')
def pide(p):
    u='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode({**p,'format':'json','maxlag':5})
    for i in range(4):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'EduReelsMediaSearch/1.0 (short educational videos with attribution)'}),timeout=30).read())
        except Exception as e: time.sleep(8*(i+1)); print('espera',str(e)[:60],flush=True)
    return {}
S={}
for q in Q:
    r=pide({'action':'query','generator':'search','gsrsearch':q+' filetype:audio','gsrnamespace':6,'gsrlimit':25,'prop':'imageinfo','iiprop':'url|size|extmetadata|mediatype','iiextmetadatafilter':'LicenseShortName|Artist|ObjectName'})
    L=[]
    for p in sorted((r.get('query') or {}).get('pages',{}).values(),key=lambda p:p.get('index',99)):
        i=p['imageinfo'][0]; m=i['extmetadata']; l=m.get('LicenseShortName',{}).get('value','?'); d=i.get('duration') or 0
        if d>40 or 'SA' in l or 'GFDL' in l or not re.search('CC0|CC BY|Public|PD',l): continue
        L.append({'titulo':p['title'][5:],'dur':round(d,2),'licencia':l,'autor':re.sub('<[^>]+>','',m.get('Artist',{}).get('value','')).strip()[:60],'url':i['url'],'origen':i['descriptionurl']})
    S[q]=L[:8]; print('##',q); [print('  ',k,x['titulo'][:60],'|',x['dur'],'|',x['licencia'],'|',x['autor'][:25],'|',x['url']) for k,x in enumerate(L[:8])]; time.sleep(1.5)
