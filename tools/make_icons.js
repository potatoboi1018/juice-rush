// Renders the app icons with headless Chromium. Run: node tools/make_icons.js
const {chromium}=require('playwright');const path=require('path');
const OUT=path.join(__dirname,'..','icons');
const draw=`(S,mask)=>{const c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d');const TAU=Math.PI*2;
 // bamboo board
 const tones=['#5a3617','#633c1a','#523114','#6b421e','#5d3818'];const sw=S/7;
 for(let i=0;i<8;i++){const x=i*sw,t=tones[i%tones.length],gr=g.createLinearGradient(x,0,x+sw,0);gr.addColorStop(0,'#2e1a08');gr.addColorStop(.2,t);gr.addColorStop(.8,t);gr.addColorStop(1,'#26140a');g.fillStyle=gr;g.fillRect(x,0,sw+1,S);
  const y=S*((i*.37)%1);g.fillStyle='rgba(18,7,1,.45)';g.fillRect(x+2,y,sw-4,S*.008);g.fillStyle='rgba(255,215,165,.18)';g.fillRect(x+2,y+S*.009,sw-4,S*.005)}
 const v=g.createRadialGradient(S/2,S/2,S*.25,S/2,S/2,S*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,3,0,.65)');g.fillStyle=v;g.fillRect(0,0,S,S);
 const k=mask?.78:1;g.translate(S/2,S/2);g.scale(k,k);
 const r=S*.27,a=-.6;
 // juice splash
 g.fillStyle='#ffa424';for(const[x,y,q]of[[-.55,.55,.07],[.6,-.5,.06],[.75,.2,.045],[-.7,-.15,.04],[.15,.78,.05],[-.25,-.8,.035]]){g.beginPath();g.arc(x*S*.5,y*S*.5,q*S,0,TAU);g.fill()}
 // two halves
 for(const s of[-1,1]){g.save();g.translate(Math.cos(a+Math.PI/2)*s*S*.06,Math.sin(a+Math.PI/2)*s*S*.06);g.rotate(a);
  g.beginPath();s<0?g.arc(0,0,r,Math.PI,TAU):g.arc(0,0,r,0,Math.PI);g.closePath();
  g.fillStyle='#ff9419';g.fill();g.lineWidth=S*.018;g.strokeStyle='#5a2a04';g.stroke();
  // cut face
  g.save();g.scale(1,.32);g.beginPath();g.arc(0,0,r*.98,0,TAU);g.fillStyle='#fff0d2';g.fill();g.beginPath();g.arc(0,0,r*.86,0,TAU);g.fillStyle='#ffad33';g.fill();
  g.strokeStyle='#fff0d2';g.lineWidth=S*.012;for(let i=0;i<10;i++){const b=i/10*TAU;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(b)*r*.86,Math.sin(b)*r*.86);g.stroke()}g.restore();
  g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(-r*.45,s*r*.55,r*.12,r*.07,0,0,TAU);g.fill();
  g.restore()}
 // slash
 g.rotate(a);g.lineCap='round';for(const[w,col,al]of[[S*.07,'#9ad8ff',.35],[S*.03,'#ffffff',1]]){g.globalAlpha=al;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(-S*.46,0);g.lineTo(S*.46,0);g.stroke()}
 return c.toDataURL('image/png')}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage();const fs=require('fs');
 for(const[name,S,mask]of[['icon-512.png',512,0],['icon-192.png',192,0],['apple-touch-icon.png',180,0],['maskable-512.png',512,1],['favicon-32.png',32,0]]){
  const url=await p.evaluate(`(${draw})(${S},${mask})`);fs.writeFileSync(path.join(OUT,name),Buffer.from(url.split(',')[1],'base64'))}
 await b.close();console.log('icons written')})();
