const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();
const R=async(svg,out,W)=>{let m=svg.match(/viewBox="([^"]+)"/),w,h;if(m){[, ,w,h]=m[1].split(/[ ,]+/).map(Number)}else{w=parseFloat(svg.match(/<svg[^>]*\swidth="([\d.]+)/)[1]);h=parseFloat(svg.match(/<svg[^>]*\sheight="([\d.]+)/)[1])}
const H=Math.round(W*h/w);await p.setViewportSize({width:W,height:H});await p.setContent(`<body style="margin:0;background:transparent"><img style="display:block" width=${W} height=${H} src="data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}">`);await p.waitForTimeout(40);await p.screenshot({path:out,omitBackground:true})};
for(const[o,k]of JSON.parse(fs.readFileSync('ban/j.json')))await R(fs.readFileSync(o,'utf8'),`ban/${k}.png`,1500);
if(process.argv[2])for(const f of fs.readdirSync('cy/reels/biblioteca/svg').filter(x=>/^ICONO/.test(x))){let s=fs.readFileSync('cy/reels/biblioteca/svg/'+f,'utf8');await R(s,'ico/'+f.slice(0,-4)+'.png',1400)}
await b.close()})()
