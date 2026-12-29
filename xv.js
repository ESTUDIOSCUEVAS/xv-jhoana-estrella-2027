(async()=>{
const $=s=>document.querySelector(s), root=$('#rootXV'),url=new URL(location.href),id=url.searchParams.get('i'),test=!id,base=location.origin+location.pathname
if(root.children.length)return

const safe=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
let secret=""
async function api(op,data={}){
 const headers={'content-type':'application/json'}
 const staff=['create','list','check'].includes(op)
 if(staff){
 secret=secret||prompt('Clave de administración')||''
 if(!secret)throw Error('Se necesita la clave de administración.')
 headers.Authorization='Bearer '+secret
 }
 let r=await fetch('./api',{method:'POST',headers,body:JSON.stringify({op,id,...data})})
 if(r.status===401)secret='';if(!r.ok)throw Error(r.status===401?'Clave incorrecta.':r.status===404?'No encontramos esta invitación. Revisa tu enlace.':'No pudimos guardar o consultar los datos. Intenta de nuevo.')
 return r.json()
}
if(url.searchParams.has('panel')||url.searchParams.has('pase')){
 root.innerHTML='<article><h1>Jhoana Estrella</h1><section></section></article>'
 const s=$('section')
 try{
 if(url.searchParams.has('pase')){
 let g=await api('check',{pass:url.searchParams.get('pase')})
 s.innerHTML=g?'<h2>Pase vigente</h2>'+safe(g.name)+' · '+g.count+' personas':'No se encontró un pase vigente en tu lista.'
 return}
 s.innerHTML=`<h2>Invitaciones</h2><form><label>Nombre tal como aparecerá en el sobre<input name="who" required maxlength="90" placeholder="Familia Hernández López"></label><label>Pases<input required type="number" name="qty" min="1" value="1"></label><label><input type="checkbox" name="plural"> Dedicatoria en plural</label><button>Crear invitación</button></form><p id="summary"></p><div id="list"></div><p><a href="./">Probar la invitación</a></p>`
 function render(rows){
 $('#summary').textContent=rows.reduce((n,g)=>n+(g.count||0),0)+' asistentes confirmados · '+rows.filter(g=>g.count===null).length+' invitaciones pendientes'
 $('#list').innerHTML=rows.map(g=>`<div class="row"><strong>${safe(g.name)}</strong><br>${g.seats} pase(s) · ${g.count===null?'Pendiente':g.count?g.count+' confirmados':'No asistirá'}<br><a target="_blank" href="?i=${g.id}">Ver invitación</a> <button data-id="${g.id}">Copiar enlace</button></div>`).join('')
 }
 render(await api('list'))
 $('form').onsubmit=async e=>{e.preventDefault();let f=e.target,b=f.querySelector('button');b.disabled=true;try{render(await api('create',{name:f.who.value,seats:+f.qty.value,plural:f.plural.checked}));f.reset()}catch(e){alert(e.message)}finally{b.disabled=false}}
 $('#list').onclick=async e=>{let b=e.target;if(!b.dataset.id)return;let link=base+'?i='+b.dataset.id;try{await navigator.clipboard.writeText(link);b.textContent='Copiado'}catch{prompt('Enlace',link)}}
 }catch(e){s.innerHTML=safe(e.message)+' <button onclick="location.reload()">Reintentar</button>'}
 return
}
let g
try{g=test?(url.searchParams.has('familia')?{name:'Familia Hernández López',plural:true,seats:4}:{name:'Mariana Rodríguez',seats:1}):await api('read')}catch(e){root.innerHTML='<article>'+safe(e.message)+'</article>';return}
let n=safe(g.name),many=g.seats>1
root.innerHTML=`
<div id="lining"></div><div id="gate"><button id="open" aria-label="Abrir invitación para ${n}">
<div class="pocket"><div class="paper"></div></div><div class="paper closed"></div><div class="hinge"><div class="paper flap"><div class="guest">PARA<br><span>${n}</span></div></div></div>
</button></div>
<audio id="song" loop preload="auto" src="./never-enough.mp3"></audio>
<button hidden id="music" aria-label="Reproducir música">♫</button>
<main inert>
<section id="cover"><img src="./portada.webp" alt="Mis XV años · Jhoana Estrella · 31 de enero de 2027"><i class="star"></i></section>
<section id="family"><img src="./familia.webp" alt="Mi mamá Judith Sánchez Barrera. Mis padrinos Carlos Alberto Sánchez Barrera y Carlos César Castellanos García"></section>
<section id="hall"><img src="./salon.webp" alt="Recepción · 31 de enero de 2027, 5:00 p. m. Palacio La Rochelle San Ángel, Álvaro Obregón, Ciudad de México"><a class="hot map" href="https://maps.google.com/maps/place//data=!4m2!3m1!1s0x85d20001bee8346d:0x9f9d0e0bee818bcb" target="_blank" rel="noopener noreferrer" aria-label="Ver ubicación en Google Maps"></a></section>
<section id="gift"><img src="./regalos.webp" alt="Mesa de regalos Liverpool, evento 60022535"><div id="timer"></div><a class="hot gifts" href="https://mesaderegalos.liverpool.com.mx/milistaderegalos/60022535" aria-label="Ver mesa de regalos en Liverpool" target="_blank" rel="noopener noreferrer"></a></section>
<section id="letter"><div class="mono"></div><h1>${n}</h1><p>Me haría muy feliz compartir<br>mis XV años ${g.plural?'con ustedes':'contigo'}.</p><div class="amount">${g.seats} ${many?'PASES':'PASE'}</div><div class="sign">Con cariño, Jhoana</div><button class="choice" id="rsvp"></button><div class="trim"></div></section>
</main><dialog><button id="close" aria-label="Cerrar">×</button><div id="inside"></div></dialog>`
$('.guest span').style.setProperty('--size',Math.min(5.7,135/g.name.length)+'cqw');const gate=$('#gate'),song=$('#song'),music=$('#music'),main=$('main'),open=$('#open')
document.body.style.overflow='hidden'
history.scrollRestoration='manual';scrollTo(0,0)
function sparkle(node,x,y,delay){let i=document.createElement('i');i.className='star';i.style.cssText='left:'+x+'%;top:'+y+'%;animation-delay:'+delay+'s';node.append(i)}
;[[11,6],[22,3],[93,5],[87,8],[9,91],[88,92],[53,56]].forEach(([x,y],i)=>sparkle(open,x,y,i*.74))
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
song.volume=.35
function showScrollHint(){
 if(window.scrollY>0)return
 const hint=document.createElement('button')
 hint.id='scrollHint'
 hint.setAttribute('aria-label','Desliza para continuar')
 hint.innerHTML='<span>Desliza</span><svg width="28" height="16" viewBox="0 0 28 16" aria-hidden="true"><path d="M3 3L14 12L25 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
 root.append(hint)
 const dismiss=()=>{
  window.removeEventListener('scroll',dismiss)
  hint.disabled=true
  hint.classList.add('leaving')
  setTimeout(()=>hint.remove(),reduced?0:300)
 }
 hint.onclick=()=>{
  dismiss()
  window.scrollBy({top:Math.round(window.innerHeight*.75),behavior:reduced?'instant':'smooth'})
 }
 window.addEventListener('scroll',dismiss,{passive:true})
}
function sound(){music.setAttribute('aria-label',song.paused?'Reproducir música':'Pausar música');music.innerHTML=song.paused?'♫':'Ⅱ'}
song.onplay=song.onpause=sound
music.onclick=()=>song.paused?song.play().catch(()=>alert('Toca de nuevo para reproducir.')):song.pause()
const ready=Promise.allSettled([$('#cover img').decode(), ...['abierto','sobre'].map(name=>{const img=new Image();img.src='./'+name+'.webp';return img.decode()})])
open.onclick=async()=>{
 if(open.disabled)return
 open.disabled=true
 song.play().catch(sound)
 const finish=()=>{gate.remove();$('#lining').remove();main.classList.remove('lifting');main.inert=false;document.body.style.overflow='';music.hidden=false;sound();showScrollHint()}
 await Promise.race([ready,new Promise(resolve=>setTimeout(resolve,1800))])
 main.classList.add('enter')
 if(reduced){finish();return}
 const fit=()=>{
  main.style.setProperty('--fit',String(.912*open.clientWidth/main.clientWidth))
 }
 fit()
 window.addEventListener('resize',fit)
 main.classList.add('lifting')
 gate.classList.add('go')
 $('#lining').classList.add('go')
 await Promise.allSettled([...main.getAnimations(),...$('.pocket').getAnimations()].map(anim=>anim.finished))
 window.removeEventListener('resize',fit)
 finish()
}
function tick(){if(!root.isConnected)return;
 let t=Math.max(0,Math.floor((Date.parse('2027-01-31T17:00:00-06:00')-Date.now())/1000))
 $('#timer').innerHTML=t?[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((v,i)=>'<div>'+String(v).padStart(2,'0')+'<small>'+['DÍAS','HORAS','MINUTOS','SEGUNDOS'][i]+'</small></div>').join(''):'31 · 01 · 2027'
}
tick();setInterval(tick,1000)
const dlg=$('dialog'),box=$('#inside'),btn=$('#rsvp')
$('#close').onclick=()=>dlg.close()
function label(){btn.textContent=g.count>0?'Ver pase digital →':g.count===0?'Cambiar respuesta →':'Confirmar asistencia →'}
label()
function ask(){
 let amount=g.count||g.seats
 box.innerHTML=`<div class="mono"></div><h2>${n}</h2><p>${many?'¿Cuántos asistirán?':g.plural?'¿Nos acompañan?':'¿Me acompañas?'}</p>
 ${many?'<select aria-label="Cantidad de asistentes">'+Array.from({length:g.seats},(_,i)=>'<option '+(i+1===amount?'selected':'')+' value="'+(i+1)+'">'+(i+1)+(i?' personas':' persona')+'</option>').join('')+'</select>':''}
 <button class="choice" id="yes">${many?'Confirmar asistencia':'Sí, asistiré'}</button><button class="link" id="no">${g.plural?'No podremos asistir':'No podré asistir'}</button>`
 $('#yes').onclick=()=>save(many?+$('#inside select').value:1)
 $('#no').onclick=()=>{box.innerHTML='<h2>¿Confirmas que no asistirás?</h2><button class="choice">Sí, confirmar</button><button class="link">Volver</button>';$('#inside .choice').onclick=()=>save(0);$('#inside .link').onclick=ask}
}
async function save(count){
 box.innerHTML='<p>Guardando…</p>'
 try{g=test?{...g,count,pass:'MUESTRA'}:await api('respond',{count});label()
 if(count)return await ticket()
 box.innerHTML='<h2>Gracias por avisarme</h2><p>Con cariño, Jhoana</p><button class="link">Cambiar respuesta</button>';$('#inside button').onclick=ask
 }catch(e){box.textContent=e.message}
}
let lib
async function ticket(){
 box.innerHTML='<p>Preparando tu pase…</p>'
 lib??=new Promise((ok,fail)=>{let a=document.createElement('script');a.src='./lib.js';a.onload=ok;a.onerror=()=>fail(Error('Vuelve a abrir el pase.'));document.head.append(a)})
 await lib;await document.fonts.ready
 let c=document.createElement('canvas');c.width=1000;c.height=1400;let ctx=c.getContext('2d')
 ctx.fillStyle='#fff9ef';ctx.fillRect(0,0,1000,1400);ctx.strokeStyle='#88878b';ctx.lineWidth=2;ctx.strokeRect(28,28,944,1344)
 ctx.textAlign='center';ctx.fillStyle='#0c2040'
 function line(s,y,f){ctx.font=f;ctx.fillText(s,500,y,860)}
 line('✧    MIS XV AÑOS    ✧',115,'40px texto');line('Jhoana Estrella',260,'128px firma')
 line(g.name,365,'bold 60px Georgia');line(g.count+(g.count===1?' PERSONA':' PERSONAS'),440,'44px texto')
 let qr=document.createElement('canvas');await QR.toCanvas(qr,test?'MUESTRA · SIN VALIDEZ':base+'?pase='+g.pass,{width:560,margin:4,errorCorrectionLevel:'M'})
 ctx.drawImage(qr,220,475)
 line(test?'MUESTRA · SIN VALIDEZ':'PASE DE ACCESO',1090,'36px texto')
 line('31 de enero de 2027  ·  5:00 p. m.',1190,'50px texto');line('Palacio La Rochelle San Ángel',1285,'49px texto')
 box.innerHTML='<div id="pass"></div><button class="choice" id="png">Guardar imagen</button><button class="link" id="pdf">Descargar PDF</button><button class="link" id="edit">Cambiar respuesta</button>'
 c.setAttribute('aria-label','Pase para '+g.name+' · '+g.count);$('#pass').append(c)
 $('#png').onclick=()=>{let a=document.createElement('a');a.href=c.toDataURL();a.download='Pase-Jhoana.png';a.click()}
 $('#pdf').onclick=()=>{let p=new PDF({unit:'pt',format:[500,700]});p.addImage(c.toDataURL(),'PNG',0,0,500,700);p.save('Pase-Jhoana.pdf')}
 $('#edit').onclick=ask
}
btn.onclick=()=>{dlg.showModal();if(g.count)ticket().catch(e=>box.textContent=e.message);else ask()}
})()
