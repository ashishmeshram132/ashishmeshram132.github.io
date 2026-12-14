;(()=>{
 const directory=document.querySelector('.directory')
 document.querySelector('.switch').onclick=()=>directory.showModal()
 directory.querySelector('.exit').onclick=()=>directory.close()
 const buttons=document.querySelectorAll('[data-angle]')
 buttons.forEach(b=>b.onclick=()=>{
 buttons.forEach(c=>c.setAttribute('aria-pressed',c===b))
 document.querySelectorAll('[data-pose]').forEach(el=>{el.hidden=el.dataset.pose!==b.dataset.angle;el.classList.remove('waiting')})
 })
 const gallery=document.getElementById('zoom')
 if(gallery){
 let start
 gallery.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
 gallery.addEventListener('touchend',e=>{if(!start||gallery.querySelector('.big'))return
 const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>Math.max(60,Math.abs(dy)*2))document.getElementById(dx<0?'next':'prev').click()
 start=null},{passive:true})
 }
 document.querySelectorAll('nav a[href^="#"]').forEach(a=>a.addEventListener('click',()=>a.blur()))
})()
