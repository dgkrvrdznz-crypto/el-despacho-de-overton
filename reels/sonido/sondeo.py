"""Mira qué ofrecen BigSoundBank y Kenney (CC0 según sus webs) y Commons: licencias, robots y resultados de búsqueda."""
import re, sys, json, time, urllib.parse, urllib.request
UA={'User-Agent':'EduReelsMediaSearch/1.0 (short educational videos with attribution)'}
def pide(u):
    try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=30).read().decode('utf8','replace')
    except Exception as e: return 'FALLO '+str(e)[:90]
def txt(h): return re.sub(r'\s+',' ',re.sub('<[^>]+>',' ',re.sub(r'(?s)<(script|style).*?</\1>',' ',h)))
for u in ('https://bigsoundbank.com/robots.txt','https://bigsoundbank.com/licenses.html','https://bigsoundbank.com/search?q=paper','https://bigsoundbank.com/','https://kenney.nl/robots.txt','https://kenney.nl/support','https://kenney.nl/assets/interface-sounds','https://kenney.nl/assets/impact-sounds','https://kenney.nl/assets/ui-audio'):
    h=pide(u); print('=====',u,len(h)); print(txt(h)[:1200]); print('ENLACES',sorted(set(re.findall(r'(?:href|src|action)="([^"]+)"',h)))[:60],flush=True); time.sleep(1)
