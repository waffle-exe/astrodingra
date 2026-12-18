const $=id=>document.getElementById(id)
function theme(light){
 document.documentElement.classList.toggle('light',light)
 $('theme').textContent=light?'☾':'☀'
 $('theme').setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode')
 try{localStorage.dingraTheme=light?'light':'dark'}catch{}
}
try{theme(localStorage.dingraTheme==='light')}catch{}
$('theme').onclick=()=>theme(!document.documentElement.classList.contains('light'))
function menu(open){$('links').classList.toggle('show',open);$('menu').setAttribute('aria-expanded',open);$('menu').textContent=open?'close':'menu'}
$('menu').onclick=()=>menu(!$('links').classList.contains('show'))
$('links').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function clock(){document.querySelector('time').textContent=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})}
clock();setInterval(clock,10000)
document.querySelector('.ticker div').textContent='observe · code · simulate · test · build · publish · repeat · '.repeat(20)
document.querySelector('button.copy').onclick=async function(){
 try{await navigator.clipboard.writeText('astrodingra@gmail.com');this.textContent='✓ email copied';setTimeout(()=>this.textContent='✉ astrodingra@gmail.com',1600)}
 catch{location.href='mailto:astrodingra@gmail.com'}
}
const tracks=[["Laal Meri Pat", "Quratulain Balouch, Akbar Ali & Arieb Azhar", "0aszgmTzbSUKNsN5R2V72z"], ["Tera Hone Laga Hoon", "Atif Aslam, Alisha Chinai & Pritam", "48Ix6ReYdJf2H4mKb3TIpj"], ["Somewhere Only We Know", "Keane", "0ll8uFnc0nANY35E0Lfxvg"]]
let current=0
function player(open){
 $('player').setAttribute('aria-expanded',open)
 $('player').textContent=open?'− hide player':'▶ play preview'
 $('embed').innerHTML=open?'<iframe title="Spotify music player" allow="encrypted-media; fullscreen; picture-in-picture" src="https://open.spotify.com/embed/track/'+tracks[current][2]+'?theme=0"></iframe>':''
}
$('player').onclick=()=>player(!$('embed').children.length)
function select(i){
 current=i
 const [title,artist,id]=tracks[i]
 $('artist').textContent=artist
 $('song').textContent=title+' ↗'
 $('song').href=$('spotify').href='https://open.spotify.com/track/'+id
 document.querySelector('.cover').style.filter='hue-rotate('+90*i+'deg)'
 Array.from($('tracks').children).forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 if($('embed').children.length)player(true)
}
tracks.forEach(([title],i)=>{let b=document.createElement('button');b.textContent=title;b.onclick=()=>select(i);$('tracks').append(b)})
select(0)
const projects=Object.entries(projectInfo)
const tech=projects.slice(0,10).map((_,i)=>i)
const astronomy=[14,10,11,12,13,15,16,17]
const categories={featured:[4,0,14,10],tech,astronomy,all:[...tech,...astronomy]}
function show(category){
 Array.from($('filters').children).forEach(el=>el.setAttribute('aria-pressed',el.dataset.category===category))
 $('list').innerHTML=categories[category].map((i,j)=>{
 const [name,p]=projects[i]
 const links=Object.entries({repo:'github',site:'website',paper:'paper',model:'model'}).filter(([key])=>p[key]).map(([key,label])=>'<a href="'+p[key]+'">'+label+' ↗</a>').join('')
 const views=i>=10?[]:diagrams.filter(d=>d.i===i)
 const label=i>=10?(p.figures?'figures':'details'):views[0].refs.length?'architecture':(i===8?'product overview':'research overview')
 return `<details class="project"><summary><span><small>${String(j+1).padStart(2,'0')} · ${i<10?'tech':'astro'}</small> ${name}<code>${p.stack}</code></span><span class="hint">${label}</span></summary><p class="intro-text">${p.summary}</p>${p.sections?'<div class="study">'+p.sections.map(([heading,body])=>`<div><h3>${heading}</h3><p>${body}</p></div>`).join('')+'</div>':''}<div class="drawings">${views.map(d=>diagram(d,name,label)).join('')}</div>${(p.figures||[]).map(([src,title])=>preview(src,title,'figure')).join('')}<div class="outlinks">${links}</div></details>`
 }).join('')
}
Object.entries(categories).forEach(([category,items])=>{const b=document.createElement('button');b.dataset.category=category;b.textContent=category+' ('+items.length+')';b.onclick=()=>show(category);$('filters').append(b)})
show(new URLSearchParams(location.search).get('view')==='astro'?'astronomy':location.search==='?view=tech'?'tech':'featured')

function preview(src,title,kind){
 return `<button class="preview ${kind}" data-src="${src}" aria-label="Enlarge ${title}"><img loading="lazy" src="${src}" alt="${title}"><span>${title} · expand ⤢</span></button>`
}
function diagram(d,name,label){
 const [repo,...files]=d.refs,base='https://github.com/dingra11/'+repo
 let source=repo?[(repo!=='vdisp_fit'?`<a href="${base}#readme">README ↗</a>`:''),...files.map(f=>`<a href="${base}/blob/main/${f}">${f} ↗</a>`)].join(' '):'Based on the portfolio description. No matching public repository was identified.'
 return `<article class="diagram">${preview(d.file,name+' · '+d.title,'map')}<div class="annotation"><small>${label.toUpperCase()}</small><h3>${d.title}</h3><p>${d.note}</p><div class="refs">${source}</div><a download href="${d.file}">download SVG ↓</a></div></article>`
}
const modal=$('viewer'),pan=modal.querySelector('.pan'),large=$('large')
function sizeView(factor){
 const ratio=large.naturalWidth/large.naturalHeight
 if(!ratio)return
 const fitWidth=Math.min(pan.clientWidth-4,(pan.clientHeight-4)*ratio)
 large.style.width=(factor?Math.max(fitWidth,Math.min(5200,large.width*factor)):fitWidth)+'px'
}
$('list').addEventListener('click',event=>{
 const button=event.target.closest('[data-src]')
 if(!button)return
 $('viewer-title').textContent=large.alt=button.querySelector('img').alt
 large.onload=()=>sizeView(0)
 modal.showModal()
 large.src=button.dataset.src
})
$('fit').onclick=()=>sizeView(0)
$('plus').onclick=()=>sizeView(1.4)
$('minus').onclick=()=>sizeView(.714)
$('closeView').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
large.onclick=()=>sizeView(1.5)
window.addEventListener('resize',()=>{if(modal.open)sizeView(0)})
