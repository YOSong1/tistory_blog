// 티스토리 새 글 화면에서 실행. id의 JSON을 채우고, 모두 확인되면 공개 발행을 누른다.
const z=ms=>new Promise(r=>setTimeout(r,ms));
const B=s=>[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===s);
const set=(e,v)=>{Object.getOwnPropertyDescriptor(e.constructor.prototype,'value').set.call(e,v);e.dispatchEvent(new Event('input',{bubbles:true}))};
const CM=()=>[...document.querySelectorAll('.CodeMirror')].find(c=>c.offsetHeight)?.CodeMirror;
const d=await(await fetch(base+id+'.json')).json();
for(let k=0;k<20&&!document.querySelector('#editor-mode-layer-btn-open');k++)await z(300);
await z(700);
if(B('취소')&&document.querySelector('.box_thumb')){const x=[...document.querySelectorAll('.box_thumb button')].find(b=>/삭제/.test(b.textContent));if(x){x.click();await z(600)}B('취소').click();await z(900)}
const cb=document.querySelector('#category-btn');
if(!cb.textContent.includes(cat)){cb.click();await z(400);[...document.querySelectorAll('[id^=category-item]')].find(e=>e.textContent.trim().replace(/^- /,'')===cat).click();await z(300)}
// '#코스피'가 '#코스피전망'에 걸리지 않도록 태그 칸에서 똑같은지 본다.
const hasTag=t=>[...document.querySelectorAll('.editor_tag .txt_tag>a:first-child')].some(a=>a.textContent.trim()==='#'+t);
const tg=document.querySelector('#tagText');
for(const t of d.tags){if(hasTag(t))continue;tg.focus();set(tg,t);await z(150);tg.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true}));await z(250)}
if(!CM()){const oc=window.confirm;window.confirm=()=>true;document.querySelector('#editor-mode-layer-btn-open').click();await z(500);document.querySelector('#editor-mode-html').click();await z(1800);window.confirm=oc}
const t=[...document.querySelectorAll('textarea')].find(x=>/제목/.test(x.placeholder)&&x.offsetHeight);set(t,d.title);await z(300);
const cm=CM();cm.focus();cm.execCommand('selectAll');cm.replaceSelection(d.body,'end','paste');await z(500);
const tags=d.tags.every(hasTag);
B('완료').click();await z(1500);
const src=d.body.match(/src="([^"]*)"/g).map(s=>s.slice(5,-1))[1];
const dt=new DataTransfer();dt.items.add(new File([await(await fetch(src)).blob()],src.split('/').pop(),{type:'image/png'}));
const fi=document.querySelector('.box_thumb input[type=file]');fi.files=dt.files;fi.dispatchEvent(new Event('change',{bubbles:true}));await z(4000);
document.querySelector('#open20').click();await z(500);
const pb=B('공개 발행');
const r={title:t.value===d.title,body:cm.getValue()===d.body,cat:cb.textContent.includes(cat),tags,thumb:document.querySelector('.box_thumb').innerText.includes('삭제'),open:document.querySelector('#open20').checked,pb:!!pb};
if(Object.values(r).every(Boolean)){setTimeout(()=>pb.click(),800);return 'PUBLISHING '+d.title}
return JSON.stringify(r);
