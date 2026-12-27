// 글 관리 화면에서 실행. jobs=[[id,카테고리],...]를 화면 안의 작은 창에서 차례로 발행한다.
// 하나라도 확인에 실패하면 멈춘다. 결과는 window.__log 에 쌓인다.
const zz=ms=>new Promise(r=>setTimeout(r,ms));
const code=await(await fetch(root+'tist.js')).text();
const log=window.__log=[];
for(const [id,cat] of jobs){
  const f=document.createElement('iframe');
  f.style.cssText='position:fixed;left:0;top:0;width:1400px;height:900px;z-index:99999;background:#fff';
  f.src='/manage/newpost/';document.body.appendChild(f);
  // 저장된 초안을 이어 쓰겠냐는 질문에는 아니오로 답한다.
  for(let k=0;k<200;k++){const w=f.contentWindow;if(w&&w.location.pathname.startsWith('/manage/newpost')){w.confirm=()=>false;if(w.document.querySelector('#editor-mode-layer-btn-open'))break}await zz(50)}
  await zz(1500);
  let r;
  try{const w=f.contentWindow;const F=Object.getPrototypeOf(w.eval('(async()=>{})')).constructor;r=await new F('id','cat','base',code)(id,cat,root+day+'/')}catch(e){r='ERROR '+e.message}
  if(!r.startsWith('PUBLISHING')){log.push([id,r]);break}
  let ok=false;for(let k=0;k<60;k++){await zz(500);if(f.contentWindow.location.pathname.startsWith('/manage/posts')){ok=true;break}}
  log.push([id,ok?'DONE':'NOT LEFT EDITOR']);
  if(!ok)break;
  f.remove();await zz(1500);
}
log.push('END');
return log;
