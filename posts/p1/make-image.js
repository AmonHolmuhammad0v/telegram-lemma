const {chromium}=require('playwright');
const S=80;
function board(x0,y0,f,r){let s='',lines='',heads='';
for(let i=0;i<8;i++)for(let j=0;j<8;j++)s+=`<rect x="${x0+i*S}" y="${y0+(7-j)*S}" width="${S}" height="${S}" fill="${(i+j)%2?'#f0dfc0':'#ab5f48'}"/>`;
for(const [a,b] of [[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]]){const i=f+a,j=r+b;if(i<0||j<0||i>7||j>7)continue;
const cx=x0+f*S+S/2,cy=y0+(7-r)*S+S/2,tx=x0+i*S+S/2,ty=y0+(7-j)*S+S/2;
// Стрелка буквой «Г»: сначала два поля, потом одно
const long=Math.abs(b)===2,kx=long?cx:tx,ky=long?ty:cy,dx=long?Math.sign(a):0,dy=long?0:-Math.sign(b);
const ex=tx-dx*8,ey=ty-dy*8,px=-dy,py=dx;
lines+=`M${cx} ${cy}L${kx} ${ky}L${ex} ${ey}`;
heads+=`M${tx+dx*26} ${ty+dy*26}L${ex+px*24} ${ey+py*24}L${ex-px*24} ${ey-py*24}Z`}
const g=(c,w,h)=>`<path d="${lines}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/><path d="${heads}" fill="${c}" stroke="${c}" stroke-width="${h}" stroke-linejoin="round"/>`;
s+=g('#3a0f1e',22,12)+g('#f2c14e',13,3);
s+=`<text x="${x0+f*S+S/2}" y="${y0+(7-r)*S+S/2+27}" font-size="76" text-anchor="middle" font-family="DejaVu Sans" fill="#1a1013" stroke="#fff" stroke-width="5" paint-order="stroke">♞</text>`;return s}
const t=(x,y,z,c,w,v)=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-weight="${w}" text-anchor="middle" font-family="DejaVu Serif, serif">${v}</text>`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1080"><rect width="1600" height="1080" fill="#3a0f1e"/>
${t(800,105,58,'#fff4e0',700,'Сколько стоит свобода фигуры?')}
${board(100,180,0,0)}${board(860,180,3,3)}
${t(420,905,46,'#f2c14e',700,'В углу: 2 поля')}${t(1180,905,46,'#f2c14e',700,'В центре: 8 полей')}
${t(800,1015,34,'#d9b9a8',400,'Lemma · исследование P1')}</svg>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1080},deviceScaleFactor:2});
await p.setContent(`<body style="margin:0">${svg}`);await p.screenshot({path:require('path').join(__dirname,'lemma-p1.png')});await b.close()})()
