// Escenas de «Costa contra ENEL». Cada función recibe t (segundos desde que empieza la escena) y tg (tiempo global).
ESCENAS.despacho=(t,tg)=>{PX.pared();PX.ventana(tg);const on=PX.lampara(tg);PX.suelo();PX.mesa();
 R(58,55,8,3,P.paper);R(59,54,7,1,P.paper2);R(46,51,4,4,on?P.gold:P.piz);R(47,55,2,2,P.piedra);
 const x=20+Math.min(8,t*3);PX.persona(t,x,32,{anda:t<2.7});R(x+10,47,6,3,P.suit);PX.papel(x+15,43,7,9,P.ocre,P.piz)};

ESCENAS.central=(t,tg)=>{PX.cielo(tg,24);R(0,74,78,30,P.verde);R(0,74,78,1,'#3d7564');
 // central eléctrica
 R(6,48,30,26,P.piz);R(6,48,30,2,P.stras);for(let i=0;i<4;i++)R(9+i*7,54,4,6,((tg*2+i)|0)%3?P.ocre:P.night);R(18,64,6,10,P.ink);
 R(28,28,6,20,P.piedra);R(28,28,6,2,P.paper2);
 for(let i=0;i<4;i++){const k=((t*0.8+i*0.25)%1);X.fillStyle=`rgba(201,208,230,${0.5*(1-k)})`;X.fillRect(29-k*4+i,22-k*20,5+k*6,4)}
 // torres y cables
 [[46,40],[66,44]].forEach(([x,y])=>{R(x,y,2,34,P.stras);R(x-4,y+4,10,1,P.stras);R(x-3,y+10,8,1,P.stras);R(x-2,y+20,6,1,P.stras)});
 for(let i=0;i<20;i++){R(36+i*0.5,44+Math.sin(i/6)*2,1,1,P.tint);R(48+i,44+Math.sin(i/6.3*Math.PI)*3,1,1,P.tint)}
 const ch=((tg*5)|0)%4==0;if(ch)R(56+((tg*20)|0)%10,46,2,2,P.gold);
 // bandera italiana que sube
 const k=PX.ease(t/1.6);R(40,14,1,60,P.paper2);PX.bandera(41,52-36*k,15,10,'it')};

ESCENAS.gobierno=(t,tg)=>{PX.cielo(tg,10);R(0,64,78,40,P.piedra);for(let i=0;i<78;i+=8)R(i,64,1,40,P.piedra2);PX.columnas(14,26,50,30,6);
 // el Tratado (1957) en el suelo y la ley italiana (1962), más nueva, que cae encima
 PX.papel(10,70,30,24,P.blue,P.stras);PX.estrellas(25,84,5,tg);
 const k=PX.ease((t-0.6)/1.1);const y=-30+(66+30)*k;PX.papel(36,y,30,24,P.white,P.stras);PX.bandera(36,y,30,4,'it')};

ESCENAS.tribunal=(t,tg)=>{R(0,0,78,104,P.wall);for(let i=0;i<78;i+=6)R(i,0,1,104,P.wall2);
 // estrado y tres jueces con toga
 [[14,P.hair],[33,'#5a4632'],[52,'#b9b2a6']].forEach(([x,pelo],i)=>{PX.persona(tg,x,30,{traje:P.robe,pant:P.robe,pelo,toga:true});});
 R(6,60,66,16,P.terra);R(6,60,66,2,P.terra2);R(6,76,66,28,P.burd);PX.estrellas(39,88,6,tg);
 // mazo que golpea
 const g=t>0.8?Math.max(0,Math.sin((t-0.8)*9)):0;const up=t>0.8&&t<1.6?Math.round(g*6):0;
 X.save();PX.mazo(56,50-up);X.restore();R(54,58,16,2,P.ink);
 if(t>1.1&&t<1.6){R(52,56,2,1,P.paper);R(70,56,2,1,P.paper);R(60,53,1,1,P.paper)}};

ESCENAS.primacia=(t,tg)=>{PX.cielo(tg);const by=72;PX.bandera(14,by,50,20,'it');R(14,by,50,1,P.white);R(12,92,54,3,P.piedra);
 const k=PX.ease(t/1.4);const ey=-30+(by-34+30)*k;PX.bloqueUE(14,ey,50,32,tg);
 if(t>=1.4){const sh=Math.max(0,1-(t-1.4)*3);if(sh>0){X.fillStyle=`rgba(234,231,220,${.5*sh})`;X.fillRect(10,by-4,58,4)}}
 PX.mini(68,79)};

ESCENAS.hoy=(t,tg)=>{PX.pared(P.wall,P.wall2);PX.suelo(80);
 PX.persona(tg,34,26,{traje:P.robe,pant:P.robe,toga:true,pelo:'#5a4632'});
 R(8,56,62,4,P.terra);R(8,56,62,1,P.terra2);R(10,60,58,24,P.burd);
 // ley española apartada y norma europea encima
 const k=PX.ease((t-0.8)/0.9);const sx=14-28*k;X.globalAlpha=1-0.6*k;PX.papel(sx,36,18,20,P.esRed,P.stras);R(sx,39,18,2,P.esYel);X.globalAlpha=1;
 PX.papel(48,34,20,22,P.wall,P.stras);PX.estrellas(58,47,4,tg);
 PX.mini(70,84,P.verde)};
