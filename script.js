const data=window.SEE_CONTENT, $=s=>document.querySelector(s);
const make=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el};
function link(label,url,cls){const a=make('a',cls,label);a.href=url;return a}
function renderPeople(){for(const [key,group] of [['faculty','Faculty'],['current','Current'],['alumni','Alumni']]){const list=data.people.filter(p=>p.group===group);const dest=$('#'+key);dest.replaceChildren();for(const p of list){const item=make('article','person'),avatar=make('div','avatar');if(p.photo){const im=make('img');im.src=p.photo;im.alt=p.name;avatar.append(im)}else avatar.textContent=p.name.split(' ').filter(x=>!x.startsWith('(')).slice(0,2).map(x=>x[0]).join('');const body=make('div'),h=make('h3');h.append(p.url?link(p.name,p.url):document.createTextNode(p.name));body.append(h,make('p','',p.role));if(p.note)body.append(make('p','note',p.note));item.append(avatar,body);dest.append(item)}const count=$('#'+key+'-count');if(count)count.textContent='('+list.length+')'}}
let mode='all';
const cats=[...new Set(data.activities.map(e=>e.category))];cats.forEach(c=>{const o=make('option','',c);o.value=c;$('#category').append(o)});
function showPhoto(photo){$('#large-photo').src=photo.url;$('#large-photo').alt=photo.caption||'Lab activity photo';$('#photo-caption').textContent=photo.caption||'';$('#photo-dialog').showModal()}
$('#close-photo').onclick=()=>$('#photo-dialog').close();$('#photo-dialog').onclick=e=>{if(e.target===$('#photo-dialog'))$('#photo-dialog').close()};
function renderLife(){const cat=$('#category').value;const list=data.activities.slice().sort((a,b)=>b.date.localeCompare(a.date)).filter(e=>(cat==='all'||e.category===cat)&&(mode==='all'||(mode==='photos'&&e.photos?.length)||(mode==='videos'&&e.videos?.length)));const root=$('#activities');root.replaceChildren();for(const e of list){const card=make('article','event');card.id=activityId(e);const meta=make('div','meta');meta.append(make('time','',e.date),make('span','',e.category));card.append(meta,make('h3','',e.title));if(mode==='all')card.append(make('p','',e.description));if(e.url&&mode==='all')card.append(link('Read more',e.url));const media=make('div','media');if(mode!=='videos')for(const p of e.photos||[]){const b=make('button','media-photo');const im=make('img');im.src=p.url;im.alt=p.caption||e.title;im.loading='lazy';b.append(im,make('span','',p.caption||e.title));b.onclick=()=>showPhoto(p);media.append(b)}if(mode!=='photos')for(const v of e.videos||[]){const a=link('',v.url,'video-link');a.append(make('span','play','▶'),make('span','',v.caption||'Watch video'));media.append(a)}if(media.childElementCount)card.append(media);root.append(card)}const empty=$('#activity-empty');empty.hidden=list.length>0;empty.textContent=mode==='photos'?'No photo albums have been added yet.':mode==='videos'?'No videos match this category.':'No activities match this category.'}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;document.querySelectorAll('[data-mode]').forEach(c=>{c.classList.toggle('active',c===b);c.setAttribute('aria-pressed',String(c===b))});renderLife()});$('#category').onchange=renderLife;
[...new Set(data.publications.map(p=>p.year))].sort().reverse().forEach(y=>{const o=make('option','',y);o.value=y;$('#year').append(o)});
function renderPapers(){const q=$('#search').value.trim().toLowerCase(),y=$('#year').value,root=$('#papers');const list=data.publications.filter(p=>(y==='all'||p.year===y)&&[p.title,p.authors,p.topic,p.venue].join(' ').toLowerCase().includes(q));root.replaceChildren();for(const p of list){const a=make('article','paper'),body=make('div');body.append(make('h3','',p.title),make('p','',p.authors),make('p','',p.topic));const l=make('div','links');for(const x of p.links||[])l.append(link(x.label,x.url));body.append(l);a.append(make('div','venue',p.venue),body);root.append(a)}$('#paper-empty').hidden=!!list.length}
$('#search').oninput=renderPapers;$('#year').onchange=renderPapers;
$('#menu').onclick=()=>{let open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open))};$('#nav').onclick=()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')};
function activityId(e){return 'activity-'+data.activities.indexOf(e)}
function showActivity(e){mode='all';$('#category').value='all';document.querySelectorAll('[data-mode]').forEach(c=>{const active=c.dataset.mode==='all';c.classList.toggle('active',active);c.setAttribute('aria-pressed',String(active))});renderLife()}
const reel=$('#reel-track'), viewport=$('#reel-viewport'), pause=$('#reel-pause'), reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
const reelItems=data.activities.slice().sort((a,b)=>b.date.localeCompare(a.date)).filter(e=>e.reel!==false).flatMap(e=>{
 const media=[...(e.photos||[]).map(p=>({type:'photo',src:p.url,title:p.caption||e.title})),...(e.videos||[]).map(v=>({type:'video',poster:v.poster||'',preview:v.preview||(/\.(mp4|webm)(\?.*)?$/i.test(v.url||'')?v.url:''),start:Number(v.start)||0,seconds:Math.min(5,Math.max(3,Number(v.seconds)||4)),title:v.caption||e.title}))].slice(0,3);
 return (media.length?media:[{type:'text',title:e.title}]).map(m=>({event:e,...m}))
}).slice(0,12);
let paused=reduce.matches,focused=false,offset=0,lastTick=0,raf=0,initialReel=true;
const activeMedia=new Set();
function canPlayPreview(){return !paused&&!focused&&!reduce.matches&&!navigator.connection?.saveData&&!document.hidden}
function refreshVideos(){
 const candidates=[...reel.querySelectorAll('video')].filter(v=>v.dataset.visible==='yes');
 const center=viewport.getBoundingClientRect().left+viewport.clientWidth/2;
 candidates.sort((a,b)=>Math.abs(a.getBoundingClientRect().left+a.clientWidth/2-center)-Math.abs(b.getBoundingClientRect().left+b.clientWidth/2-center));
 const limit=window.innerWidth<700?1:2, next=new Set(canPlayPreview()?candidates.slice(0,limit):[]);
 for(const v of activeMedia)if(!next.has(v)){v.pause();activeMedia.delete(v)}
 for(const v of next){
   if(activeMedia.has(v))continue;
   activeMedia.add(v);v.muted=true;
   if(!v.getAttribute('src')){v.src=v.dataset.source;v.load()}
   v.play().catch(()=>{activeMedia.delete(v);v.pause()});
 }
}
function updateMotion(){reel.classList.toggle('paused',paused);pause.textContent=paused?'Play motion':'Pause motion';pause.setAttribute('aria-pressed',String(paused));refreshVideos();if(!paused&&!focused&&!raf){lastTick=0;raf=requestAnimationFrame(tick)}}
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{for(const entry of entries)entry.target.dataset.visible=entry.isIntersecting?'yes':'no';refreshVideos()},{root:viewport,threshold:0.45}):null;
const validPreview=s=>/\.(mp4|webm)(\?.*)?$/i.test(s||'');
function configureClip(v,item){
 v.muted=true;v.defaultMuted=true;v.volume=0;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('muted','');v.preload='none';v.dataset.source=item.preview;v.dataset.previewSeconds=String(item.seconds||4);v.dataset.previewStart=String(item.start||0);
 if(item.poster)v.poster=item.poster;
 let start=0,end=4;
 const boundary=()=>{if(!Number.isFinite(v.duration)||v.duration<=0)return;start=Math.max(0,Math.min(Number(v.dataset.previewStart)||0,Math.max(0,v.duration-.25)));end=Math.min(v.duration,start+Number(v.dataset.previewSeconds));if(v.currentTime<start||v.currentTime>=end)v.currentTime=start;};
 v.addEventListener('loadedmetadata',boundary);v.addEventListener('play',boundary);
 v.addEventListener('timeupdate',()=>{if(v.currentTime>=end||v.currentTime<start-.1)v.currentTime=start});
 v.addEventListener('ended',()=>{v.currentTime=start;if(activeMedia.has(v)&&canPlayPreview())v.play().catch(()=>{})});
}
function createFrame(item,duplicate){
 const a=make('a','reel-frame');a.href='#'+activityId(item.event);if(duplicate){a.tabIndex=-1;a.setAttribute('aria-hidden','true')}a.addEventListener('click',()=>showActivity(item.event));
 const inner=make('div','reel-frame-inner');const text=make('div','reel-frame-text');text.append(make('span','',item.event.date+' · '+item.event.category),make('strong','',item.title));inner.append(text);
 const addPhoto=(src,isResearch)=>{const img=make('img','reel-media'+(isResearch?' research-cover':''));img.src=src;img.alt='';img.loading='eager';img.onerror=()=>{img.remove();a.classList.remove('has-media')};inner.prepend(img);a.classList.add('has-media')};
 if(item.type==='photo'&&item.src)addPhoto(item.src,false);
 if(item.type==='video'){
   if(validPreview(item.preview)){const v=make('video','reel-media');configureClip(v,item);v.setAttribute('aria-hidden','true');v.onerror=()=>{activeMedia.delete(v);if(observer)observer.unobserve(v);v.remove();if(item.poster)addPhoto(item.poster,true);else a.classList.remove('has-media')};inner.prepend(v);a.classList.add('has-media');if(observer)observer.observe(v)}
   else if(item.poster)addPhoto(item.poster,true)
 }
 a.append(inner);return a
}
const canvas=$('#reel-ribbon'),ctx=canvas.getContext('2d');
let geometry=null,frames=[];
function curve(x){
 const g=geometry, k=2*Math.PI/g.wavelength, phase=k*x-.62;
 return {x,y:g.height/2+g.amp*Math.sin(phase),angle:Math.atan(g.amp*k*Math.cos(phase))}
}
function pointAt(x,normal){const p=curve(x);return {x:p.x-Math.sin(p.angle)*normal,y:p.y+Math.cos(p.angle)*normal}}
function arcAt(x){const g=geometry;const i=Math.max(0,Math.min(g.arc.length-2,Math.floor((x-g.minX)/g.step)));const c=g.arc[i],n=g.arc[i+1];return c.s+(n.s-c.s)*(x-c.x)/(n.x-c.x)}
function atArc(s){const a=geometry.arc;let lo=0,hi=a.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(a[mid].s<s)lo=mid;else hi=mid}const u=a[lo],v=a[hi];return curve(u.x+(v.x-u.x)*Math.max(0,Math.min(1,(s-u.s)/(v.s-u.s))))}
function geometryBuild(){
 const width=viewport.clientWidth,height=viewport.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2),mobile=width<700;
 const g={width,height,dpr,amp:mobile?25:Math.min(60,width*.046),wavelength:Math.max(980,width*1.2),frameWidth:mobile?223:290,frameHeight:mobile?137:174,band:mobile?180:220,pitch:mobile?232:301,step:4,minX:-Math.max(1400,width),arc:[]};geometry=g;
 let dist=0,prev=curve(g.minX);g.arc.push({...prev,s:0});for(let x=g.minX+g.step;x<=width+Math.max(1400,width);x+=g.step){const p=curve(x);dist+=Math.hypot(p.x-prev.x,p.y-prev.y);g.arc.push({...p,s:dist});prev=p}
 g.start=arcAt(-g.pitch*1.25);g.end=arcAt(width+g.pitch*1.25);g.visibleStart=arcAt(0);g.visibleEnd=arcAt(width);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
 return g;
}
function traceEdge(normal,reverse=false){const g=geometry,from=reverse?g.width+180:-180,to=reverse?-180:g.width+180,step=reverse?-8:8;for(let x=from;reverse?x>=to:x<=to;x+=step){const p=pointAt(x,normal);ctx.lineTo(p.x,p.y)}}
function drawRibbon(){
 const g=geometry;ctx.clearRect(0,0,g.width,g.height);
 const filmColor='#414a56';
 ctx.save();ctx.shadowColor='#05090d75';ctx.shadowBlur=12;ctx.shadowOffsetY=7;ctx.beginPath();traceEdge(-g.band/2);traceEdge(g.band/2,true);ctx.closePath();ctx.fillStyle=filmColor;ctx.fill();ctx.restore();
 ctx.lineWidth=1.5;ctx.strokeStyle='#77818c';ctx.beginPath();const p=pointAt(-180,-g.band/2);ctx.moveTo(p.x,p.y);traceEdge(-g.band/2);ctx.stroke();
 ctx.strokeStyle='#77818c';ctx.beginPath();const b=pointAt(-180,g.band/2);ctx.moveTo(b.x,b.y);traceEdge(g.band/2);ctx.stroke();
 // The perforations advance at the same speed as the photos on the film.
 const holeSpace=g.pitch/9, local=((offset%holeSpace)+holeSpace)%holeSpace, start=g.start-local;
 for(let d=start;d<g.end+holeSpace;d+=holeSpace){const center=atArc(d);for(const sign of [-1,1]){let n=sign*(g.band/2-10);ctx.save();ctx.translate(center.x-Math.sin(center.angle)*n,center.y+Math.cos(center.angle)*n);ctx.rotate(center.angle);ctx.fillStyle='#161c23';ctx.beginPath();ctx.roundRect(-8,-4.1,16,8.2,2);ctx.fill();ctx.restore()}}
}
function placeFrames(){
 const g=geometry;if(!g||!frames.length)return;drawRibbon();const loop=frames.length*g.pitch;
 frames.forEach((node,i)=>{let d=g.start+((i*g.pitch-offset)%loop+loop)%loop;let p=atArc(d);let outside=d>g.end+g.pitch;node.style.width=g.frameWidth+'px';node.style.height=g.frameHeight+'px';node.style.transform='translate3d('+(p.x-g.frameWidth/2)+'px,'+(p.y-g.frameHeight/2)+'px,0) rotate('+p.angle+'rad)';
 const visible=!outside&&p.x>-g.frameWidth/2&&p.x<g.width+g.frameWidth/2;
 node.style.visibility=outside?'hidden':'visible';if(document.activeElement!==node){node.tabIndex=visible?0:-1;node.setAttribute('aria-hidden',String(!visible))}})
}
function tick(t){raf=0;if(paused||focused||!geometry)return;const dt=lastTick?Math.min(50,t-lastTick):0;lastTick=t;offset=(offset+dt*.055)%(frames.length*geometry.pitch);placeFrames();raf=requestAnimationFrame(tick)}
function renderReel(){
 if(raf){cancelAnimationFrame(raf);raf=0}if(observer)observer.disconnect();for(const v of activeMedia)v.pause();activeMedia.clear();reel.replaceChildren();frames=[];
 if(!reelItems.length){reel.append(make('p','','No featured activities yet.'));return}
 const g=geometryBuild(),needed=Math.ceil((g.end-g.start)/g.pitch)+2,copies=Math.max(1,Math.ceil(needed/reelItems.length)),count=copies*reelItems.length;
 for(let i=0;i<count;i++){const el=createFrame(reelItems[i%reelItems.length],i>=reelItems.length);reel.append(el);frames.push(el)}
 if(initialReel){const first=arcAt(Math.min(g.width*.58,g.frameWidth*2.2));offset=(frames.length*g.pitch-(first-g.start))%(frames.length*g.pitch);initialReel=false}else offset%=frames.length*g.pitch;placeFrames();updateMotion()
}
pause.onclick=()=>{paused=!paused;if(paused&&raf){cancelAnimationFrame(raf);raf=0}updateMotion()};
reduce.addEventListener?.('change',()=>{paused=reduce.matches;if(paused&&raf){cancelAnimationFrame(raf);raf=0}updateMotion()});
reel.addEventListener('focusin',()=>{focused=true;if(raf){cancelAnimationFrame(raf);raf=0}updateMotion()});
reel.addEventListener('focusout',()=>{focused=false;updateMotion()});
let resizeWidth=window.innerWidth;window.addEventListener('resize',()=>{if(Math.abs(window.innerWidth-resizeWidth)>20){resizeWidth=window.innerWidth;renderReel()}});
document.addEventListener('visibilitychange',refreshVideos);navigator.connection?.addEventListener?.('change',refreshVideos);renderPeople();renderLife();renderPapers();renderReel();
