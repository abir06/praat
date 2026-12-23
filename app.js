const $ = s => document.querySelector(s)
const samples = `[Introductions]
Waar kom je vandaan?
Hoe heet je?
Waar woon je?
Hoe oud ben je?

[Daily life]
Hoe laat sta je op?
Wat eet je als ontbijt?
Hoe ga je naar je werk?
Wat doe je in het weekend?

[Travel]
Waar is het station?
Hoe laat vertrekt de trein?
Hoeveel kost een kaartje?
Mag ik hier zitten?`
const key = location.pathname.replace(/index\.html$/, '') + 'praat1'
let state = {raw:samples, category:'', index:0, learned:[]}
try { Object.assign(state,JSON.parse(localStorage.getItem(key))) } catch {}
function parse(raw){
  let group='General'
  const items=[]
  for(const line of raw.split(/\r?\n/)){
    const q=line.trim(), heading=q.match(/^\[(.+)\]$/)
    if(heading) group=heading[1].trim()||'General'
    else if(q) items.push({group,q,id:JSON.stringify([group,q])})
  }
  return [...new Map(items.map(item=>[item.id,item])).values()]
}
let list, speech
const synth=window.speechSynthesis, select=$('select'), modal=$('dialog')
function setup(){
  const all=parse(state.raw)
  select.replaceChildren(new Option('All categories',''))
  for(const group of new Set(all.map(i=>i.group))) select.add(new Option(group,group))
  select.value=state.category
  list=all.filter(i=>!state.category||i.group===state.category)
  render()
}
function stop(){
  speech=null
  synth?.cancel()
  $('#listen span').textContent='Listen'
}
function render(){
  stop()
  const i=state.index, item=list[i], learned=state.learned.includes(item.id)
  $('#topic').textContent=item.group
  $('h1').textContent=item.q
  $('#position').textContent='Question '+(i+1)+' of '+list.length
  $('#count').textContent=list.filter(x=>state.learned.includes(x.id)).length+' learned'
  $('#bar').style.width=100*(i+1)/list.length+'%'
  $('#prev').disabled=!i
  $('#next span').textContent=i===list.length-1?'Restart':'Next'
  $('#known').setAttribute('aria-pressed',learned)
  $('#known span').textContent=learned?'Learned':'Mark as learned'
  $('#notice').textContent=''
  try {localStorage.setItem(key,JSON.stringify(state))}
  catch {$('#notice').textContent='Storage unavailable. Changes may be lost when you close the app.'}
}
select.onchange=()=>{state.category=select.value;state.index=0;setup()}
$('#prev').onclick=()=>{state.index--;render()}
$('#next').onclick=()=>{state.index=(state.index+1)%list.length;render()}
$('#known').onclick=()=>{
  const id=list[state.index].id
  state.learned=state.learned.includes(id)?state.learned.filter(x=>x!==id):[...state.learned,id]
  render()
}
$('#listen').onclick=()=>{
  stop()
  const fail=()=>$('#notice').textContent='Speech unavailable. Check your volume and install a Dutch voice in device settings.'
  if(!synth || !window.SpeechSynthesisUtterance) return fail()
  const u=speech=new SpeechSynthesisUtterance(list[state.index].q)
  u.lang='nl-NL'
  const voices=synth.getVoices().filter(v=>/^nl[-_]/i.test(v.lang)&&v.localService)
  if(voices.length) u.voice=voices.find(v=>v.lang==='nl-NL')||voices[0]
  u.rate=.88
  u.onerror=()=>{if(speech===u) fail()}
  $('#notice').textContent=''
  $('#listen span').textContent='Replay'
  synth.speak(u)
}
$('#edit').onclick=()=>{
  stop()
  $('textarea').value=state.raw
  $('[role=alert]').textContent=''
  modal.showModal()
}
$('#cancel').onclick=()=>modal.close()
$('#save').onclick=()=>{
  const raw=$('textarea').value.trim(), items=parse(raw)
  if(!items.length) return $('[role=alert]').textContent='Add at least one question.'
  if(raw!==state.raw){
    const old=list[state.index].id
    state.raw=raw
    state.category=''
    state.index=Math.max(0,items.findIndex(i=>i.id===old))
    state.learned=state.learned.filter(id=>items.some(i=>i.id===id))
    setup()
  }
  modal.close()
}
setup()
if('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(()=>{
  $('#notice').textContent='Offline setup failed. Reopen online to try again.'
})
