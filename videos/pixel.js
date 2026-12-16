// Utilidades de pixel art para los vídeos (lienzo de 78 × 104 píxeles, escalado ×10).
// Sin letras dentro de los dibujos: los textos van en HTML.
const C=document.getElementById('c'),X=C.getContext('2d');
const P={ink:'#0B1838',wall:'#15286C',wall2:'#1c3380',night:'#0f1f5a',blue:'#3D5BC9',tint:'#C9D0E6',gold:'#CAA328',ocre:'#D9A441',paper:'#EAE7DC',paper2:'#E1DDD0',lacre:'#A3352E',burd:'#6E2233',terra:'#B5553A',terra2:'#c96a4e',verde:'#2F5D50',piz:'#5B6B84',stras:'#A9B4C8',piedra:'#8C877C',piedra2:'#7c776d',skin:'#E0A77F',hair:'#2a1a14',suit:'#3a3f52',suit2:'#2b2f3e',robe:'#1d1f29',white:'#f4f2ea',green:'#2f8a4a',red:'#c0392b',esRed:'#c60b1e',esYel:'#ffc400'};
const R=(a,b,w,h,col)=>{X.fillStyle=col;X.fillRect(Math.round(a),Math.round(b),w,h)};
const PX={
 limpiar(){X.clearRect(0,0,78,104)},
 ease(k){k=Math.max(0,Math.min(1,k));return 1-Math.pow(1-k,3)},
 cielo(t,n=20){R(0,0,78,104,P.ink);for(let i=0;i<n;i++)R((i*29)%78,(i*41)%104,1,1,((t*3+i)|0)%3?P.wall2:P.tint)},
 suelo(y=70,col=P.piedra,linea=P.piedra2){R(0,y,78,104-y,col);for(let i=0;i<78;i+=8)R(i,y,1,104-y,linea);R(0,y,78,1,'#a49f93')},
 pared(col=P.wall,raya=P.wall2){R(0,0,78,70,col);for(let i=0;i<78;i+=6)R(i,0,1,70,raya)},
 ventana(t,x=8,y=14,w=30,h=30,luna=true){R(x,y,w,h,P.blue);R(x+2,y+2,w-4,h-4,P.ink);
  for(let i=0;i<14;i++){const sx=(i*37)%(w-4),sy=(i*17)%14;if(((t*2+i)|0)%5)R(x+2+sx,y+2+sy,1,1,P.tint)}
  if(luna){R(x+20,y+6,5,5,P.gold);R(x+19,y+7,1,3,P.gold);R(x+25,y+7,1,3,P.gold);R(x+20,y+5,5,1,P.gold);R(x+20,y+11,5,1,P.gold)}
  [[1,16,3],[5,14,2],[8,17,4],[13,12,2],[16,15,3],[21,18,4]].forEach(([a,b,ww])=>R(x+2+a,y+b,ww,h-2-b,P.night));
  for(let i=0;i<10;i++)if(((t*3+i*7)|0)%4)R(x+3+(i*5)%(w-6),y+20+(i*3)%6,1,1,P.ocre);
  R(x,y+14,w,1,P.blue);R(x+w/2,y,1,h,P.blue)},
 lampara(t,x=55){const on=(Math.sin(t*13)+Math.sin(t*7.3))<=1.4;R(x,0,1,10,P.piedra);R(x-4,10,9,4,P.ocre);
  if(on){X.fillStyle='rgba(217,164,65,.13)';X.beginPath();X.moveTo(x-4,14);X.lineTo(x+5,14);X.lineTo(x+17,70);X.lineTo(x-15,70);X.fill();R(x-1,14,3,1,P.paper)}return on},
 mesa(x=36,y=58,w=38){R(x,y,w,3,P.terra);R(x,y,w,1,P.terra2);R(x+2,y+3,3,22,P.burd);R(x+w-5,y+3,3,22,P.burd)},
 // persona de pie (11 px de ancho, ~46 de alto); pasos: animación de andar
 persona(t,x,y=32,o={}){const traje=o.traje||P.suit,pant=o.pant||P.suit2,pelo=o.pelo||P.hair,piel=o.piel||P.skin;
  const w=o.anda?Math.floor(t*6)%2:0;
  R(x+2,y+30,3,14+w,pant);R(x+6,y+30,3,15-w,pant);R(x+1,y+44+w,4,2,P.ink);R(x+6,y+45-w,4,2,P.ink);
  R(x,y+12,11,19,traje);if(!o.toga){R(x+4,y+12,3,8,P.white);R(x+5,y+13,1,6,o.corbata||P.lacre)}else{R(x+3,y+12,5,3,P.white)}
  R(x+2,y+2,7,9,piel);R(x+1,y,9,4,pelo);R(x+1,y+2,2,3,pelo);R(x+6,y+5,1,1,P.ink);R(x+3,y+5,1,1,P.ink)},
 mini(x,y,col=P.suit,piel=P.skin,pelo=P.hair){R(x,y+5,5,6,col);R(x+1,y,3,4,piel);R(x+1,y-1,3,2,pelo);R(x+1,y+11,1,4,P.suit2);R(x+3,y+11,1,4,P.suit2)},
 papel(x,y,w,h,cab=P.blue,lineas=P.stras){R(x+2,y+2,w,h,P.ink);R(x,y,w,h,P.paper);R(x,y,w,3,cab);for(let i=0;i*5+7<h-4;i++)R(x+3,y+6+i*5,w-6-(i%3)*4,2,lineas)},
 aspa(cx,cy,sz,col=P.lacre,k=1){X.save();X.globalAlpha=k;X.fillStyle=col;for(let i=0;i<sz;i++){X.fillRect(Math.round(cx-sz/2+i),Math.round(cy-sz/2+i),3,3);X.fillRect(Math.round(cx+sz/2-i-3),Math.round(cy-sz/2+i),3,3)}X.restore()},
 estrellas(cx,cy,rad,t,col=P.gold){for(let i=0;i<12;i++){const an=i/12*Math.PI*2,sx=cx+Math.cos(an)*rad,sy=cy+Math.sin(an)*rad,tw=((t*4+i)|0)%6==0;R(sx-1,sy,3,1,col);R(sx,sy-1,1,3,tw?P.paper:col)}},
 bloqueUE(x,y,w,h,t){R(x,y,w,h,P.wall);R(x,y,w,2,P.blue);PX.estrellas(x+w/2,y+h/2,Math.min(w,h)*0.32,t)},
 bandera(x,y,w,h,pais){if(pais==='it'){const s=Math.round(w/3);R(x,y,w,h,P.white);R(x,y,s,h,P.green);R(x+w-s,y,s,h,P.red)}
  else if(pais==='es'){const s=Math.round(h/4);R(x,y,w,h,P.esYel);R(x,y,w,s,P.esRed);R(x,y+h-s,w,s,P.esRed)}},
 mazo(x,y){R(x,y,14,5,P.terra);R(x,y,14,1,P.terra2);R(x+5,y+5,3,9,P.burd)},
 columnas(x,y,w,h,n=5,col=P.paper,sombra=P.paper2){R(x-2,y-6,w+4,3,col);X.fillStyle=col;X.beginPath();X.moveTo(x-2,y-6);X.lineTo(x+w/2,y-14);X.lineTo(x+w+2,y-6);X.fill();
  R(x,y-3,w,3,sombra);const g=(w-4)/(n-1);for(let i=0;i<n;i++){R(x+i*g,y,4,h,col);R(x+i*g+3,y,1,h,sombra)}R(x-2,y+h,w+4,3,col);R(x-4,y+h+3,w+8,3,sombra)},
};
const ESCENAS={};
