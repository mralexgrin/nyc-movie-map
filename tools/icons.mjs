// Makes the home-screen icons from the app's own cab: node tools/icons.mjs
import fs from 'fs';import{chrome}from'./chrome.mjs';
const b=await chrome({w:600,h:600});await b.open((process.env.URL||'http://127.0.0.1:4220')+'/tools/shoot.html','window.ready');
const make=(px,w,type='png')=>b.js(`(async()=>{const{makeStage}=await import('../js/stage.js');window.kid??=(()=>{const c=document.createElement('canvas');document.body.append(c);const st=makeStage(c,{still:true,shot:true});return{c,st}})();const{c,st}=kid;c.style.cssText='width:512px;height:512px';
 const S={sky:['#1c3a63','#5d8fc4'],hemi:['#c4d8f0','#2a3f58',.7],key:['#ffdca0',2.5,[-5,10,8]],span:7,env:.3,build(k){k.floor(900,900,'#1f447c',0,0,0,{rough:.9});k.cab(0,0,{ry:-1.02,on:1});},shots:[{at:[.3,.82,0],w:${w},h:${w},pitch:17,yaw:0}]};
 st.load(S);st.size();st.cut(0);const o=document.createElement('canvas');o.width=o.height=${px};const g=o.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,${px},${px});return o.toDataURL('image/${type}')})()`).then(d=>Buffer.from(d.split(',')[1],'base64'));
for(const[f,px,w]of[['icon-192',192,5.3],['icon-512',512,5.3],['icon-mask',512,6.9],['icon-touch',180,5.4]])fs.writeFileSync(`img/${f}.png`,await make(px,w));
console.log(b.errors.join('\n')||'icons made');await b.close();
