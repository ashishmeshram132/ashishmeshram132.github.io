const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
const plates=all('.plate'),dialog=$('dialog'),zoom=$('#zoom'),tabs=all('nav div a')
let current=0
function openPlate(i){
 current=(i+plates.length)%plates.length
 let el=plates[current].cloneNode(true)
 let [w,h]=el.style.aspectRatio.split('/').map(Number)
 el.style.setProperty('--ratio',w/h)
 el.classList.remove('waiting','reveal')
 el.hidden=false;el.removeAttribute('data-pose');el.setAttribute('aria-label','Toggle zoom');document.querySelector('.count').textContent=(current+1)+' / '+plates.length
 el.onclick=()=>el.classList.toggle('big')
 zoom.replaceChildren(el)
 if(!dialog.open)dialog.showModal()
 zoom.scrollTo(0,0)
}
plates.forEach((p,i)=>p.onclick=()=>openPlate(i))
$('#prev').onclick=()=>openPlate(current-1)
$('#next').onclick=()=>openPlate(current+1)
$('#dismiss').onclick=()=>dialog.close()
if(plates.length===1)$('#prev').hidden=$('#next').hidden=true
const viewer=$('#viewer')
if(viewer){
 $('#expand').onclick=()=>{viewer.classList.add('expanded');$('#shut').focus()}
 $('#shut').onclick=()=>{viewer.classList.remove('expanded');$('#expand').focus()}
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')viewer?.classList.remove('expanded')
 if(dialog.open&&e.key==='ArrowRight')openPlate(current+1)
 if(dialog.open&&e.key==='ArrowLeft')openPlate(current-1)
})
all('.swatch').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.innerText);$('output').textContent='Copied '+b.innerText}catch{$('output').textContent=b.innerText}})
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}}))
all('.reveal').forEach(e=>{e.classList.add('waiting');observer.observe(e)})
function track(){let active=tabs.filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.45).pop();tabs.forEach(a=>a.classList.toggle('active',a===active));$('nav').style.setProperty('--read',100*scrollY/(document.documentElement.scrollHeight-innerHeight)+'%')}
addEventListener('scroll',track,{passive:true});track()
