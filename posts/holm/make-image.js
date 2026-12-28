const {chromium}=require('playwright');
const t=(x,y,z,c,w,v,a='middle')=>`<text x="${x}" y="${y}" font-size="${z}" fill="${c}" font-weight="${w}" text-anchor="${a}" font-family="DejaVu Serif, serif">${v}</text>`;
const pawn=(x,y,z,k)=>`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" font-family="DejaVu Sans" ${['fill="#f2c14e"','fill="none" stroke="#f2c14e" stroke-width="3"','fill="#73434f"'][k]}>♟</text>`;
let p='';
for(let i=0;i<26;i++)p+=pawn(140+(i%13)*110,370+Math.floor(i/13)*170,140,i<12?0:i<17?1:2);
const row=(y,k,n,s)=>pawn(330,y+8,80,k)+t(450,y,46,'#f2c14e',700,n)+t(500,y,38,'#fff4e0',400,s,'start');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1080"><rect width="1600" height="1080" fill="#3a0f1e"/>
${t(800,115,58,'#fff4e0',700,'26 сравнений. Сколько доказано?')}${p}
${row(700,0,12,'выдержали строгую проверку')}${row(800,1,5,'выглядели удачей, но не доказаны')}${row(900,2,9,'не показали явного прироста')}
${t(800,1015,34,'#d9b9a8',400,'Lemma · поправка Холма')}</svg>`;
(async()=>{const b=await chromium.launch();const g=await b.newPage({viewport:{width:1600,height:1080},deviceScaleFactor:2});
await g.setContent(`<body style="margin:0">${svg}`);await g.screenshot({path:require('path').join(__dirname,'lemma-holm.png')});await b.close()})()
