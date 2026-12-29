import { bundle } from '@remotion/bundler'; import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
const b=process.env.CHROME_PATH; const serveUrl=await bundle({entryPoint:'/tmp/repo/reels/src/muestra/index.tsx',publicDir:'/tmp/pub'});
const composition=await selectComposition({serveUrl,id:'Expediente',browserExecutable:b,chromeMode:'chrome-for-testing'});
if(process.argv[2]==='v'){await renderMedia({composition,serveUrl,codec:'h264',crf:19,outputLocation:'/tmp/fl/puigdemont.mp4',browserExecutable:b,chromeMode:'chrome-for-testing',concurrency:+(process.env.CON||4),imageFormat:"jpeg",jpegQuality:92});}
else{const T=process.argv[2].split(',').map(Number);let i=0;await Promise.all([0,1,2].map(async()=>{for(;i<T.length;){const k=i++;await renderStill({composition,serveUrl,frame:Math.round(T[k]*30),output:`/tmp/fl/p-${String(k).padStart(2,'0')}.jpg`,imageFormat:'jpeg',scale:0.5,browserExecutable:b,chromeMode:'chrome-for-testing'})}}))}
