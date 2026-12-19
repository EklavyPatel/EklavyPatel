'use strict'
const $ = s => document.querySelector(s)
const base = 'https://github.com/EklavyPatel'
const apps = [
  ['FloatChat','floatchat','ocean','Explore Argo measurements and compare depths in the Indian Ocean.','https://floatchat-ocean.onrender.com/#start'],
  ['LabTalk','LabTalk','lab','Prepare a doctor visit brief from a blood report and questions in English or Hinglish.','https://labtalk.pages.dev/'],
  ['CineMaTicS','MICROSOFT-TEAM-BLITZ','cinema','Discover films, soundtracks and trivia with friends.','https://microsoft-team-blitz.onrender.com/']
]
const icons = {
  Terminal:'M4 6l6 6-6 6m9 0h7',
  Files:'M2 5h8l2 3h10v12H2z',
  Activity:'M1 12h5l4-9 4 18 4-9h5',
  Stack:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  Contact:'M2 5h20v14H2zM2 5l10 8L22 5',
  Home:'M3 11l9-8 9 8M5 10v11h5v-7h4v7h5V10'
}
const logs=['Mounting virtual home directory','Indexing 3 project folders','Loading command history','Binding keyboard controls','Starting session monitor','Desktop ready']
const dock={}, panels={}
let z=1, timer,stats='Connecting to GitHub…', current='', commands=[], pos=0
const mobile=()=>matchMedia('(max-width:760px)').matches
const link=(url,label)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+label+' ↗</a>'
function show(name) {
  if(name==='Home'){Object.keys(panels).forEach(hide);return}
  let win=panels[name]
  if(!win)return
  win.hidden=false
  if(!mobile()&&!win.classList.contains("max"))constrain(win,win.offsetLeft,win.offsetTop)
  win.style.zIndex=++z
  if(dock[name])dock[name].setAttribute('aria-pressed','true')
  if(name==='Terminal'&&!mobile())$('#cmd').focus()
  else win.focus({preventScroll:true})
}
function hide(name) {
  panels[name].hidden=true
  if(dock[name])dock[name].setAttribute('aria-pressed','false')
}
function constrain(win,x,y){
  const area=$('main')
  win.style.left=Math.max(0,Math.min(x,area.clientWidth-win.offsetWidth))+'px'
  win.style.top=Math.max(0,Math.min(y,area.clientHeight-win.offsetHeight))+'px'
}
function panel(name,html,x,y){
  let win=document.createElement('section')
  panels[name]=win
  win.tabIndex=-1
  win.setAttribute('aria-label',name)
  win.innerHTML='<div class="bar"><b>◢　'+name+'</b><button aria-label="Minimize">−</button><button aria-label="Maximize">□</button><button aria-label="Close">×</button></div><div class="content">'+html+'</div>'
  $('#windows').append(win)
  win.style.left=x+'%'
  win.style.top=y+'%'
  win.hidden=true
  const bar=win.firstChild
  let [min,max,close]=bar.querySelectorAll('button')
  min.onclick=close.onclick=()=>hide(name)
  max.onclick=()=>{max.ariaLabel=win.classList.toggle('max')?'Restore':'Maximize'}
  win.onpointerdown=()=>win.style.zIndex=++z
  bar.onpointerdown=e=>{
    if(mobile()||e.target.closest('button')||win.classList.contains('max'))return
    bar.setPointerCapture(e.pointerId)
    const dx=e.clientX-win.offsetLeft,dy=e.clientY-win.offsetTop
    bar.onpointermove=e=>constrain(win,e.clientX-dx,e.clientY-dy)
    bar.onlostpointercapture=()=>bar.onpointermove=null
  }
}
Object.entries(icons).forEach(([name,path])=>{
  let b=document.createElement('button')
  b.innerHTML='<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>'+name
  b.onclick=()=>show(name)
  dock[name]=b
  $('nav').append(b)
})
panel('Terminal','<div class="row"><small>LOCAL SHELL　/　PORTFOLIO</small></div><div id="history" role="log"></div><form><label for="cmd">aura:~$</label><input id="cmd" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"><button>↵</button></form>',4,12)
panel('Files','<h2>~/apps</h2>'+apps.map(([name,,pic],i)=>'<button class="file" data-app="'+i+'"><img src="assets/'+pic+'.svg" alt="">'+name+'<small>Preview →</small></button>').join('')+'<button class="file" id="brain">◉　Neural Brain<small>Archive ↗</small></button><button class="file" id="about">▤　about.txt</button>',18,9)
panel('Preview','',28,16)
panel('Activity','<h2>GitHub activity</h2><div class="stats"></div><small id="status"></small> <button id="refresh">↻ Refresh</button><img src="assets/activity.svg" alt="Contribution calendar with date shown">'+link(base+'?tab=repositories','All repositories'),24,15)
panel('Stack','<h2>Toolkit</h2><img src="assets/tools.svg" alt="Python, NumPy, pandas, JavaScript, HTML, CSS, Git"><p>My current focus is Python, NumPy and pandas. I’m working through algorithms and machine learning as part of my BS–MS in Data Science &amp; AI.</p><button class="file" id="work">Browse projects →</button>',22,16)
panel('Contact','<h2>Connect on GitHub</h2>'+link(base,'@EklavyPatel')+'<p>Have feedback or found a bug? Choose a project to open a public issue. Keep personal details and medical records private.</p>'+apps.map(([name,repo])=>link(base+'/'+repo+'/issues',name+' issues')).join(' '),30,11)
function preview(i){
  const [name,repo,pic,desc,url]=apps[i]
  panels.Preview.lastChild.innerHTML='<img src="assets/'+pic+'.svg" alt="'+name+'"><p>'+desc+'</p>'+link(url,'Launch app')+link(base+'/'+repo,'View source')+link(base+'/'+repo+'/issues','Issues')+'<button class="file">← Project files</button>'
  panels.Preview.lastChild.querySelector('button').onclick=()=>{hide('Preview');show('Files')}
  show('Preview')
}
document.querySelectorAll('[data-app]').forEach(b=>b.onclick=()=>preview(+b.dataset.app))
$('#brain').onclick=()=>window.open('brain.html','_blank','noopener')
$('#about').onclick=()=>show('Stack')
$('#work').onclick=()=>show('Files')
function write(text,cls=''){
  let el=document.createElement('pre')
  el.className=cls
  el.textContent=text
  let hist=$('#history')
  hist.append(el)
  if(hist.childElementCount>120)hist.firstChild.remove()
  hist.parentNode.scrollTop=hist.parentNode.scrollHeight
}
const help='help · whoami · ls · open <name> · files · stats · activity · stack · contact · history · boot · clear · home'
const names=apps.map(a=>a[0].toLowerCase())
const options=help.split(' · ').filter(x=>!x.startsWith('open')).concat(names.map(n=>'open '+n))
function run(raw){
  const cmd=raw.trim().toLowerCase()
  if(!cmd)return
  commands.push(raw);pos=commands.length
  write('aura:~$ '+raw,'command')
  if(cmd==='clear')$('#history').replaceChildren()
  else if(cmd==='help')write(help+'\n↑ ↓ history   Tab complete   Esc minimize')
  else if(cmd==='whoami')write('Eklavy Patel • BS–MS, Data Science & AI')
  else if(cmd==='ls'||cmd==='ls ~/apps | paste -sd " " -')write(apps.map(a=>a[0]).join('  '))
  else if(cmd==='stats')write(stats)
  else if(cmd==='history')write(commands.slice(-12).join('\n'))
  else if(cmd==='boot')boot()
  else if(cmd==='journalctl -u aura -n 1 -o cat')write('Demo • Sandbox ready, read-only')
  else if(cmd==='sha256sum -c manifest.sha256')write('Demo • aura.img: OK')
  else if(cmd.startsWith('open ')&&names.includes(cmd.slice(5)))preview(names.indexOf(cmd.slice(5)))
  else if(['stack','contact','home','files','activity'].includes(cmd))show(cmd[0].toUpperCase()+cmd.slice(1))
  else write('Unknown command. Try help or open floatchat.')
}
$('form').onsubmit=e=>{e.preventDefault();let raw=$('#cmd').value;$('#cmd').value='';run(raw)}
$('#cmd').onkeydown=e=>{
  const input=e.target
  if(e.key==='Tab'&&input.value&&!e.shiftKey){
    const found=options.find(x=>x.startsWith(input.value.toLowerCase())&&x!==input.value)
    if(found){e.preventDefault();input.value=found}
  }
  if(['ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault()
    if(pos===commands.length)current=input.value
    pos=Math.min(commands.length,Math.max(0,pos+(e.key==='ArrowUp'?-1:1)))
    input.value=commands[pos]??current
  }
}
document.onkeydown=e=>{
  if(e.key!=='Escape'||$('#boot').open)return
  const top=Object.keys(panels).filter(n=>!panels[n].hidden).sort((a,b)=>panels[b].style.zIndex-panels[a].style.zIndex)[0]
  if(top)hide(top)
}
function fit(){
  for(const w of Object.values(panels))if(!mobile()&&!w.hidden&&!w.classList.contains('max'))constrain(w,w.offsetLeft,w.offsetTop)
}
window.onresize=fit
function display(values,label){
  const keys=['Repos','Followers','Stars']
  $('.stats').innerHTML=keys.map((k,i)=>'<div><b>'+values[i]+'</b>'+k+'</div>').join('')
  stats=keys.map((k,i)=>k+' '+values[i]).join(' • ')+'\n'+label
  $('#status').textContent=label
}
display([15,1,7],'Snapshot • 19 Dec 2026')
async function refresh(){
  const button=$('#refresh')
  button.disabled=true
  const controller=new AbortController()
  const timeout=setTimeout(()=>controller.abort(),12000)
  const get=async path=>{
    const r=await fetch('https://api.github.com/users/EklavyPatel'+path,{signal:controller.signal,credentials:'omit'})
    if(!r.ok)throw Error()
    return r.json()
  }
  try{
    const u=await get('')
    let repos=new Map()
    for(let page=1;repos.size<u.public_repos;page++){
      let data=await get('/repos?type=owner&per_page=100&page='+page)
      const before=repos.size
      for(let r of data)if(!r.private&&r.owner.login===u.login)repos.set(r.id,r.stargazers_count)
      if(before===repos.size)throw Error()
    }
    if(repos.size!==u.public_repos)throw Error()
    const vals=[u.public_repos,u.followers,[...repos.values()].reduce((a,b)=>a+b,0)]
    if(!vals.every(Number.isSafeInteger))throw Error()
    display(vals,'GitHub • '+new Date().toLocaleTimeString())
  }catch{
    if(!$('#status').textContent.includes('unavailable'))$('#status').textContent+=' • refresh unavailable'
  }finally{clearTimeout(timeout);button.disabled=false}
}
$('#refresh').onclick=refresh
const dialog=$('#boot')
function ready(){
  clearInterval(timer)
  if(dialog.open)dialog.close()
  show('Terminal')
  fit()
}
function boot(){
  let n=0
  dialog.querySelector('pre').textContent=''
  $('progress').value=0
  dialog.showModal()
  timer=setInterval(()=>{
    if(n===logs.length){ready();return}
    dialog.querySelector('pre').textContent+='[ OK ] '+logs[n++]+'\n'
    $('progress').value=n
  },300)
}
$('#restart').onclick=boot
dialog.querySelector('button').onclick=ready
dialog.oncancel=e=>{e.preventDefault();ready()}
function tick(){$('time').textContent=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}
tick();setInterval(tick,10000)
const shortcuts=document.createElement('div')
shortcuts.className='row'
for(const value of ['ls','open floatchat','stats','help']){
  const button=document.createElement('button')
  button.textContent=value
  button.onclick=()=>run(value)
  shortcuts.append(button)
}
$('form').after(shortcuts)
write('EKLAVY PATEL  /  Data Science & AI','command')
write('Welcome to AURA OS. Try “open floatchat” or use the dock below. This shell only runs portfolio commands.')
write(help)
refresh()
if(matchMedia('(prefers-reduced-motion: reduce)').matches)ready()
else boot()
