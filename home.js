const $=s=>document.querySelector(s), groups=[...document.querySelectorAll('details')]
const study=$('#study'),reel=$('#reel')
function route(){
 const group=groups.find(g=>'#'+g.id===location.hash)
 if(group){
 groups.forEach(g=>g.open=g===group)
 group.scrollIntoView({block:'start'})
 }
 if(location.hash==='#study')study.showModal()
 else if(study.open)study.close()
}
groups.forEach(g=>g.querySelector('summary').onclick=e=>{
 e.preventDefault()
 if(g.open){g.open=false;history.replaceState(null,'','#work')}
 else {history.replaceState(null,'','#'+g.id);route()}
})
window.addEventListener('hashchange',route)
route()
study.onclose=()=>{if(location.hash==='#study')history.replaceState(null,'','#ai')}
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
$('#copy').onclick=async function(){
 const email=$('#contact a').textContent
 try{await navigator.clipboard.writeText(email);this.textContent='Copied ✓';setTimeout(()=>this.textContent='Copy email',2000)}
 catch{window.prompt('Copy email',email)}
}
const movie=$('#reel video'), reduced=matchMedia('(prefers-reduced-motion: reduce)')
$('#preview').onclick=$('#play').onclick=()=>{reel.showModal();movie.currentTime=0;movie.play().catch(()=>{})}
reel.onclose=()=>movie.pause()
const red=$('#redline')
function redRoute(){
 if(location.hash==='#redline'&&!red.open)red.showModal()
 else if(location.hash!=='#redline'&&red.open)red.close()
}
red.onclose=()=>{if(location.hash==='#redline')history.replaceState(null,'',scrollY<innerHeight?'#home':'#ai')}
window.addEventListener('hashchange',redRoute)
redRoute()
const hero=$('#home'), images=[...hero.querySelectorAll('.slide')]
const motion=$('#pauseMotion')
let active=0,start=null,timer,showing=true,enabled=!reduced.matches
function choose(index){
 active=(index+images.length)%images.length
 images.forEach((image,i)=>image.classList.toggle('chosen',i===active))
 schedule()
}
function schedule(){
 clearTimeout(timer)
 const run=enabled&&showing&&!document.hidden&&!document.querySelector('dialog[open]')
 hero.classList.toggle('paused',!run);if(run)hero.querySelector('.belt').scrollLeft=0
 motion.setAttribute('aria-label',enabled?'Pause animations':'Play animations')
 motion.querySelector('path').setAttribute('d',enabled?'M4 3h4v14H4zm8 0h4v14h-4z':'M5 2L18 10 5 18Z')
 if(run)timer=setTimeout(()=>choose(active+1),5000)
}
motion.onclick=()=>{enabled=!enabled;schedule()}
reduced.addEventListener('change',()=>{enabled=!reduced.matches;schedule()})
document.addEventListener('visibilitychange',schedule)
new IntersectionObserver(([entry])=>{showing=entry.isIntersecting;schedule()}).observe(hero)
const watch=new MutationObserver(schedule)
document.querySelectorAll('dialog').forEach(d=>watch.observe(d,{attributes:true,attributeFilter:['open']}))
schedule()
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||scrollY>innerHeight*.6||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
 e.preventDefault();choose(active+(e.key==='ArrowRight'?1:-1))
 }
})
hero.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('a,button,.software'))return
 start=[e.clientX,e.clientY];hero.setPointerCapture(e.pointerId)
}
hero.onpointerup=e=>{
 if(!start)return
 const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null
 if(Math.abs(dx)>Math.max(38,Math.abs(dy)*1.4))choose(active+(dx>0?-1:1))
}
hero.onpointercancel=()=>start=null
hero.onpointermove=e=>{
 if(!enabled||reduced.matches||e.pointerType!=='mouse')return
 hero.style.setProperty('--x',((.5-e.clientX/innerWidth)*30)+'px')
 hero.style.setProperty('--y',((.5-e.clientY/innerHeight)*20)+'px')
}
hero.onpointerleave=()=>{hero.style.removeProperty('--x');hero.style.removeProperty('--y')}
const panels=[...document.querySelectorAll('.scene')], signature=$('.headline')
let scheduled=false
function positionWork(){
 scheduled=false
 const h=innerHeight
 const work=$('#work').getBoundingClientRect()
 const navY=h*.07
 $('body>nav').classList.toggle('on-art', $('#home').getBoundingClientRect().bottom>navY || (work.top<navY && work.bottom>navY) || $('#contact').getBoundingClientRect().top<navY)
 const progress=Math.min(1,Math.max(0,scrollY/h))
 signature.style.setProperty('--alpha',reduced.matches?1:Math.max(0,1-progress*1.7))
 signature.style.setProperty('--lift',reduced.matches?'0px':progress*h*.35+'px')
 for(const scene of panels){
 const rect=scene.getBoundingClientRect(),offset=(h-rect.height)/2-rect.top
 const visible=rect.bottom>0 && rect.top<h
 scene.classList.toggle('inside',reduced.matches||rect.bottom>h*.27&&rect.top<h*.75)
 scene.classList.add('tracked')
 if(!visible)continue
 scene.style.setProperty('--legends',Math.max(0,Math.min(1, (0.37-Math.abs(offset/h))*9)))
 scene.style.setProperty('--pin',reduced.matches?'0px':offset+'px')
 scene.style.setProperty('--pan',reduced.matches?'0px':offset*.097+'px')
 }
}
function queueFrame(){if(!scheduled){scheduled=true;requestAnimationFrame(positionWork)}}
addEventListener('scroll',queueFrame,{passive:true})
addEventListener('resize',queueFrame)
reduced.addEventListener('change',queueFrame)
positionWork()

const initialCategory=groups.find(g=>'#'+g.id===location.hash)
if(initialCategory) addEventListener('load',async()=>{
 await document.fonts.ready
 if(initialCategory.open && location.hash==='#'+initialCategory.id)
   initialCategory.scrollIntoView({block:'start',behavior:'instant'})
},{once:true})
