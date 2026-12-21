const Q=s=>document.querySelector(s), R='../resources/', gallery=document.body.classList.contains('gallery')
let en=false,slide=0,chosen=-1,filter=-1
const t=(m,e)=>en?e:m
const photos=['tusul1.jpg','cabinet.jpg','tusul3.jpg','kidsroom.png','commercial.png','tusul2.png','DSC_6231.jpg','tvstand.jpg']
const kinds=[0,1,2,3,4,0,0,2],routes=['home','furniture','projects','studio','services','about','contact']
const sizes=[[2048,1365],[1600,1067],[1200,1200],[1280,853],[1280,853],[2048,1365],[1600,1067],[1920,1080]]
const img=(i,attrs='')=>'<img width="'+sizes[i][0]+'" height="'+sizes[i][1]+'" '+attrs+' src="'+R+photos[i]+'" alt="'+cats()[kinds[i]]+'">'
const cats=()=>t(['Гал тогоо','Хувцасны шүүгээ','ТВ тавилга','Хүүхдийн өрөө','Бизнесийн орчин'],['Kitchens','Wardrobes','TV units','Children’s rooms','Commercial'])
const labels=()=>t(['Нүүр','Тавилга','Төслүүд','Гал тогооны студи','Үйлчилгээ','Бидний тухай','Холбоо барих'],['Home','Furniture','Projects','Kitchen Studio','Services','About','Contact'])
const colors=['#eeeae2','#c7b9a7','#909e86','#545958','#262725']
const names=()=>t(['Цагаан','Элсэн шаргал','Ногоон','Саарал','Хар'],['Alpine white','Cashmere','Sage','Graphite','Matt black'])
const socials=Q('template').innerHTML
const logo='<a class="logo" translate="no" href="#home"><img width="940" height="788" src="'+R+'logo.png" alt="The Space Furniture"></a>'
const link=(id,txt,cls='')=>'<a class="'+cls+'" href="#'+id+'">'+txt+'</a>'
let cleanup, paused=false
const reduce=matchMedia('(prefers-reduced-motion: reduce)')
function caption(){
 if(gallery)return '0'+(slide+1)+' / 03　 '+cats()[[0,2,3][slide]]
 return '0'+(slide+1)+' / 04　 '+(slide?cats()[[0,2,3][slide-1]]:t('Танилцуулга','Film'))
}
function motion(){
 cleanup?.()
 const v=Q('.film')
 if(!v)return
 const c=Q('.playback'), abort=new AbortController(), opts={signal:abort.signal}
 let visible=false, manual=false
 function update(){
   c.hidden=slide!==0||!!v.error
   c.ariaLabel=v.paused?t('Видео тоглуулах','Play video'):t('Түр зогсоох','Pause video')
   c.dataset.paused=v.paused
 }
 function sync(){
   if(!slide&&visible&&!document.hidden&&!dialog.open&&!paused&&(!reduce.matches||manual)){
     if(!v.getAttribute('src'))v.src=R+'video.mp4'
     v.muted=true
     v.play().catch(update)
   }else v.pause()
   Q('.scene').classList.toggle('still',slide!==0)
   update()
 }
 const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
 observer.observe(v)
 v.onplay=v.onpause=update
 v.onerror=()=>{v.style.visibility='hidden';update()}
 c.onclick=()=>{paused=!v.paused;manual=!paused;sync()}
 document.addEventListener('visibilitychange',sync,opts)
 reduce.addEventListener('change',()=>{manual=false;sync()},opts)
 const modal=new MutationObserver(sync)
 modal.observe(dialog,{attributes:true,attributeFilter:['open']})
 v.refresh=sync
 cleanup=()=>{abort.abort();observer.disconnect();modal.disconnect();v.pause();cleanup=null}
 sync()
}
function hero(){
return `<section class="hero"><div class="scene">${gallery?img([0,2,3][slide],'fetchpriority="high"'):'<video class="film" muted loop playsinline preload="none" poster="../resources/hero-poster.webp" aria-hidden="true"></video><div class="stills">'+(slide?img([0,2,3][slide-1]):'')+'</div>'}</div><div class="intro"><h1>${gallery?t('Хүслийн<br>орон зай','Space to<br>live in'):t('<span>ХҮСЛИЙН</span> ОРОН&nbsp;ЗАЙ','<span>SPACE</span> OF&nbsp;DESIRE')}</h1><p>${t('Таны орон зай, амьдралын хэв маягт тохируулан урласан тавилга.','Furniture made to fit your home and the way you live.')}</p>${link('furniture',t('Тавилга үзэх','Explore furniture'),'btn')}</div>
<div class="controls"><span aria-live="polite">${caption()}</span><div>${gallery?'':'<button class="playback" hidden></button>'}<button data-step="-1" aria-label="${t('Өмнөх','Previous')}">←</button><button data-step="1" aria-label="${t('Дараах','Next')}">→</button></div></div></section>`}
function cards(ids,category=false){
 return '<div class="grid">'+ids.map(i=>{
 const start=category?'<a href="#furniture?category='+kinds[i]+'">':'<button data-photo="'+i+'">'
 return start+img(i,'loading="lazy"')+'<span>'+cats()[kinds[i]]+'<i aria-hidden="true">'+(category?'↗':'＋')+'</i></span>'+(category?'</a>':'</button>')
 }).join('')+'</div>'
}
function studio(){return `<section class="studio"><div class="kitchen"><img width="1280" height="853" loading="lazy" src="${R}kitchen.png" alt="${labels()[3]}"><svg aria-hidden="true" viewBox="0 0 600 400" preserveAspectRatio="none"><path d="M145 233H212V331L146 329Z M213 236L243 219V276L214 316Z M245 219H275V275H245Z M377 91H429V227H377Z M443 91H494V278H443Z M299 238H441V324H299Z"/></svg></div>
<div class="panel"><small>${labels()[3]}</small><h2>${t('Өнгөө сонгоорой','Choose a finish')}</h2><p>${t('Шүүгээний өнгийг зурган дээр туршаарай. Өнгө нь бодит материалаас зөрж болно.','Preview cabinet colours. Actual finishes may vary.')}</p>
<div class="chips">${colors.map((c,i)=>`<button data-color="${i}" aria-label="${names()[i]}" style="background:${c}"></button>`).join('')}</div>
<div class="reset"><span aria-live="polite" id="shade"></span><button data-color="-1">${t('Сэргээх','Reset')}</button></div>${link('contact',t('Үнийн санал авах','Request a quote'),'btn')}</div></section>`}
function tint(){if(!Q('.studio'))return
Q('.kitchen path').style.fill=colors[chosen]||'transparent'
Q('#shade').textContent=names()[chosen]||t('Эх зураг','Original')
document.querySelectorAll('.chips button').forEach((b,i)=>b.setAttribute('aria-pressed',i===chosen))}
function content(id){
const all=t('Бүгдийг үзэх','View all')
if(id==='home')return hero()+`<section class="wrap"><div class="row"><h2>${t('Тавилгын төрөл','Collections')}</h2>${link('furniture',all)}</div>${cards([0,1,2],true)}</section>`+studio()+`<section class="wrap projects"><div class="row"><h2>${t('Онцлох төслүүд','Selected projects')}</h2>${link('projects',all)}</div>${cards([6,3])}</section>`
if(id==='studio')return studio().replaceAll("h2>","h1>")
if(id==='furniture'||id==='projects')return `<section class="wrap"><h1>${labels()[routes.indexOf(id)]}</h1><div class="filters">${[t('Бүгд','All'),...cats()].map((n,i)=>`<button data-filter="${i-1}" aria-pressed="${filter===i-1}">${n}</button>`).join('')}</div>${cards((id==='projects'?[6,3,7,4,5,1,0,2]:[0,1,2,3,4,5,6,7]).filter(i=>filter<0||kinds[i]===filter))}</section>`
let details={
about:t('2015 оноос хойш Улаанбаатарт айл өрх, байгууллагын захиалгаар тавилга үйлдвэрлэж байна. Зураг төсөл, материалын сонголтоос угсралт хүртэл бид тантай хамтран ажиллана.','Since 2015 we’ve made furniture for homes and businesses in Ulaanbaatar. We work with you from the first drawing to material selection and installation.'),
services:t('Хэмжилтийн цаг захиалаарай. Дизайнер танай орон зайд хэмжилт хийж, анхны зургийг гаргана.','Book a measurement visit. Our designer measures your space and prepares the initial drawings.')+'</p><p>'+t('Шоурумд материал, тоноглолоо сонгон зургаа батална. Гэрээ байгуулсны дараа бид тавилгыг үйлдвэрлэж, хүргэж угсарна.','Choose materials and fittings at the showroom and approve your design. After signing, we manufacture, deliver and install your furniture.'),
contact:t('Зайсан Хилл цогцолборын баруун талд, Зайсан Пийк, Хан-Уул дүүрэг, Улаанбаатар','Zaisan Peak, west of Zaisan Hill, Khan-Uul, Ulaanbaatar')+'<br>'+t('Даваа–Бямба','Mon–Sat')+' · 09:00–18:00</p><p><a href="tel:+97677774404">+976 7777 4404</a><br><a href="mailto:Sales@chb.mn">Sales@chb.mn</a><br><a target="_blank" rel="noopener" href="https://www.google.com/maps/place/The+Space+Furniture/@47.8857971,106.9138618,16z/data=!4m6!3m5!1s0x5d9693b6efde43bf:0xea37ee5d0b3b48f7!8m2!3d47.8862396!4d106.9143178!16s%2Fg%2F11pcqyltb8?entry=ttu&g_ep=EgoyMDI2MDUzMS4wIKXMDSoASAFQAw%3D%3D">'+t('Газрын зураг','Directions')+'</a></p><p>'+t('Тавилгын төрөл, ойролцоо хэмжээгээ имэйлээр илгээнэ үү.','Email us the furniture type and approximate dimensions.')+(chosen>=0?' '+names()[chosen]:'')}
return `<section class="detail"><div><h1>${labels()[routes.indexOf(id)]}</h1><p>${details[id]}</p>${id==='contact'?'<a class="btn" href="mailto:Sales@chb.mn?subject='+encodeURIComponent(t('Үнийн санал','Quotation')+' '+(names()[chosen]||''))+'">'+t('Имэйл бичих','Email for a quote')+'</a>':link('contact',labels()[6],'btn')}</div>${img(id==='services'?1:6)}</section>`}
function render(){
const [page,query]=location.hash.slice(1).split('?')
const id=routes.includes(page)?page:'home'
const cat=new URLSearchParams(query).get('category')
filter=cat!==null&&/^[0-4]$/.test(cat)?Number(cat):-1
document.body.classList.toggle('landing',id==='home')
document.documentElement.lang=en?'en':'mn'
document.title=labels()[routes.indexOf(id)]+' | The Space Furniture'
let nav=routes.map((r,i)=>link(r,labels()[i],id===r?'active':'')).join('')
Q('#app').innerHTML=`<a class="skip" href="#main">${t("Үндсэн хэсэг рүү очих","Skip to content")}</a><header>${logo}<nav>${nav}</nav><button id="lang" aria-label="${en?'Монгол хэл':'English'}">${en?'MN':'EN'}</button><button id="menu" aria-label="${t('Цэс','Menu')}" aria-haspopup="dialog"><i></i><i></i><i></i></button></header><main tabindex="-1" id="main">${content(id)}</main><footer>${logo}<a href="tel:+97677774404">+976 7777 4404</a>${id==='contact'?'':link('contact',t('Үнийн санал авах','Request a quote'),'btn')}${socials}</footer>`
Q('dialog').innerHTML='<button class="close" aria-label="'+t('Хаах','Close')+'">×</button><nav>'+nav+'</nav>'+socials
Q('dialog').ariaLabel=t('Цэс','Menu')
document.querySelectorAll('nav .active').forEach(a=>a.setAttribute('aria-current','page'))
tint();if(!gallery)motion()}
const dialog=Q('dialog')
document.addEventListener('click',e=>{
let b=e.target.closest('button,a');if(!b)return
let d=b.dataset
if(b.matches('.skip')){e.preventDefault();Q('main').focus();return}
if(b.id==='menu'){dialog.ariaLabel=t('Цэс','Menu');dialog.showModal()}
if(b.matches('.close,a')&&dialog.open)dialog.close()
if(b.id==='lang'){en=!en;render();Q('#lang').focus({preventScroll:true})}
if(b.matches('a[href^="#"]')){filter=-1;if(b.hash===location.hash){render();scrollTo(0,0)}}
if(d.filter){history.replaceState(null,'',location.hash.split('?')[0]+(d.filter==='-1'?'':'?category='+d.filter));render();Q('[data-filter="'+filter+'"]').focus({preventScroll:true})}
if(d.step){
 const count=gallery?3:4
 slide=(slide+count+Number(d.step))%count
 if(gallery)changeSlide(slide)
 else{
   Q('.film').refresh()
   if(slide)changeSlide(slide-1)
 }
 Q('.controls span').textContent=caption()
}
if(d.color){chosen=+d.color;tint()}
if(d.photo){menuMarkup=dialog.innerHTML;dialog.ariaLabel=cats()[kinds[d.photo]];dialog.innerHTML='<button class="close" aria-label="'+t('Хаах','Close')+'">×</button>'+img(+d.photo)+link('contact',t('Үнийн санал авах','Request a quote'),'btn');dialog.showModal()}
})
let menuMarkup=''
dialog.onclose=()=>{if(dialog.querySelector('img'))dialog.innerHTML=menuMarkup}
async function changeSlide(index){
 const scene=Q(gallery?'.scene':'.stills'), next=new Image()
 next.src=R+photos[[0,2,3][index]]
 next.alt=cats()[[0,2,3][index]]
 ;[next.width,next.height]=sizes[[0,2,3][index]]
 try{await next.decode()}catch{return}
 if(index!==(gallery?slide:slide-1)||!scene.isConnected)return
 const old=scene.lastElementChild
 if(!old){scene.append(next);return}
 scene.replaceChildren(old,next)
 old.setAttribute('aria-hidden','true')
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   await next.animate([{opacity:0,transform:'scale(1.04)'},{opacity:1,transform:'scale(1)'}],{duration:520,easing:'ease-out'}).finished
 }
 old.remove()
}
window.onhashchange=()=>{dialog.close();render();Q("main").focus({preventScroll:true});scrollTo(0,0)}
render()


let touch
document.addEventListener('touchstart',e=>{
 touch=e.touches.length===1 && e.target.closest('.hero')?e.touches[0]:null
},{passive:true})
document.addEventListener('touchend',e=>{
 if(!touch)return
 const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY
 touch=null
 if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))Q('[data-step="'+(dx<0?1:-1)+'"]')?.click()
},{passive:true})
