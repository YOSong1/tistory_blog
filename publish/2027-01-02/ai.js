const host='all-tech-hub.tistory.com',day='2027-01-02',J=[['a-ces','생성형AI'],['a-health','생성형AI'],['a-connect','생성형AI'],['a-agentsafe','생성형AI'],['a-circle','생성형AI']];
// 글 관리 화면에서 실행. host, root, day, J=[[id,카테고리],...]. 중복 제목이 있거나 이미 시작했으면 아무것도 하지 않는다.
if(location.host!==host||!location.pathname.startsWith('/manage/posts')||window.__log||window.__go)return JSON.stringify({st:'not started',go:window.__go,log:window.__log});
window.__go=1;
const F=Object.getPrototypeOf(async()=>{}).constructor;
const T=document.body.innerText;
const ti=await Promise.all(J.map(async j=>(await(await fetch(root+day+'/'+j[0]+'.json')).json()).title));
const dup=ti.filter(x=>T.includes(x));
if(dup.length){window.__go=0;return JSON.stringify({st:'dup',dup})}
const q=await(await fetch(root+'queue.js')).text();
new F('jobs','root','day',q)(J,root,day).catch(e=>(window.__log=window.__log||[]).push('ERR '+e.message));
return JSON.stringify({st:'started',n:ti.length});
