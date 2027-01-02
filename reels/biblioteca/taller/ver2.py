import sys
from PIL import Image
fs=sys.argv[3:];t=int(sys.argv[2]);c=max(1,2000//t);c=min(c,len(fs));r=-(-len(fs)//c);S=Image.new('RGB',(c*t,r*t),(190,190,188))
for i,f in enumerate(fs):
    im=Image.open(f''+__import__('os').environ.get('TALLER','/home/user/w')+'/fin/{f}.png').convert('RGBA'); x,y=i%c*t,i//c*t
    if (i+i//c)%2: S.paste((22,30,58),(x,y,x+t,y+t))
    im.thumbnail((t,t));S.paste(im,(x+(t-im.width)//2,y+(t-im.height)//2),im)
S.save(sys.argv[1],quality=90)
