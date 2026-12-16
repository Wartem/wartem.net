const $ = selector => document.querySelector(selector)
const root = document.documentElement
const looks = {panorama:'Panorama', magasin:'Magasin', vagvisare:'Vägvisare'}
const views = ['Follow camera', 'Wide camera', 'Driver’s seat']
const panel = $('dialog')
const canvas = $('canvas')
import {pages,fillHome} from './collection.js'
fillHome()
panel.addEventListener('error', event=>{
  if (event.target instanceof HTMLImageElement) event.target.hidden=true
},true)

let refresh = () => {}
let look = 'panorama', clean = false, timer
const state = {
  weather:'auto', area:'road', quality:'auto', advance:false,
  camera:0, paused:matchMedia('(prefers-reduced-motion: reduce)').matches,
  framing() {
    const portrait = matchMedia('(max-width: 760px) and (orientation: portrait)').matches
    if (clean) return {x:.5, y:0}
    if (look === 'magasin') return {x:.5, y:portrait ? -.055 : 0}
    if (portrait) return {x:.51, y:state.camera===2 ? .14 : .09}
    const x = look === 'panorama' ? .68 : .63
    return {x:state.camera===2 ? x-.065 : x, y:0}
  }
}
const options = $('#drive-options'), toggle = $('#adjust-drive')
const weather = $('#weather'), route = $('#landscape-mode'), quality = $('#quality')
if (matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints>0) {
  quality.querySelector('[value=ultra]').remove()
}
function showOptions(open,returnFocus=false){
  options.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
  if(open) $('#options-close').focus({preventScroll:true})
  else if(returnFocus) toggle.focus({preventScroll:true})
}
toggle.onclick=()=>showOptions(options.hidden)
$('#options-close').onclick=()=>showOptions(false,true)
document.addEventListener('pointerdown', e=>{
  if(!options.hidden && !options.contains(e.target) && !toggle.contains(e.target))showOptions(false)
})
document.addEventListener('focusin', e=>{
  if(!options.hidden && !options.contains(e.target) && e.target!==toggle)showOptions(false)
})
function changeOptions(){
  Object.assign(state,{weather:weather.value,area:route.value,quality:quality.value})
  $('#next-area').hidden=route.value!=='tour'
  refresh()
}
for(const input of [weather,route,quality]) input.onchange=changeOptions
$('#defaults').onclick=()=>{
  state.resetQuality=true
  weather.value=quality.value='auto'
  route.value='road'
  changeOptions()
}
$('#next-area').onclick=()=>{state.advance=true;refresh()}
changeOptions()
function message(text) {
  const box = $('.notice')
  box.textContent = text
  box.classList.add('show')
  clearTimeout(timer)
  timer = setTimeout(()=>box.classList.remove('show'),1650)
}
function button(selector,name,symbol) {
  const btn = $(selector)
  btn.title = name
  btn.setAttribute('aria-label',name)
  if (symbol) btn.querySelector('use').setAttribute('href','#'+symbol)
}
function focusMode(value) {
  showOptions(false)
  clean = value
  root.classList.toggle('clean',clean)
  button('#focus',clean?'Show portfolio (Esc)':'Hide portfolio',clean?'close':'expand')
  refresh()
}
function render() {
  showOptions(false)
  const [theme,section] = location.hash.slice(1).split('/')
  const next = Object.hasOwn(looks,theme) ? theme : 'panorama'
  const page = Object.hasOwn(pages,section) ? section : 'home'
  if (next !== look && root.dataset.game) {
    if (clean) focusMode(false)
    message(looks[next])
  }
  look = root.dataset.look = next
  document.title = 'Wartem — ' + looks[look]
  const open = page !== 'home' && !(look === 'magasin' && page === 'projects')
  if (open) {
    $('#content').innerHTML = pages[page]
    if (!panel.open) panel.showModal()
    $('#content').scrollTop = 0
    $('#dismiss').focus({preventScroll:true})
  } else if (panel.open) {
    panel.close()
    $('#content').replaceChildren()
  }
  for (const link of document.querySelectorAll('[data-page]')) {
    const dest = link.dataset.page
    link.hash = look + (dest==='home' || (look==='magasin' && dest==='projects') ? '' : '/'+dest)
  }
  for (const link of document.querySelectorAll('.choices a')) {
    if (link.dataset.look === look) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  refresh()
}
function closePanel() {
  history.replaceState(null,'','#'+look)
  render()
}
$('#dismiss').onclick = closePanel
panel.oncancel = event => {event.preventDefault(); closePanel()}
panel.onclick = event => {
  const box = panel.getBoundingClientRect()
  if (event.target===panel && (event.clientX>box.right || event.clientX<box.left ||
    event.clientY>box.bottom || event.clientY<box.top)) closePanel()
}
window.addEventListener('hashchange',render)
render()

function motionButton() {
  for (const id of ['#motion','#panel-motion']) {
    button(id,state.paused?'Resume drive':'Pause drive',state.paused?'play':'pause')
  }
  root.classList.toggle('paused',state.paused)
  if (root.dataset.game==='ready') $('#speed').textContent = state.paused ? 'Paused' : '32 km/h'
}
motionButton()
$('#panel-motion').onclick = $('#motion').onclick = () => {
  state.paused = !state.paused
  motionButton()
  refresh()
}
$('#view').onclick = () => {
  state.camera = (state.camera+1)%views.length
  message(views[state.camera])
  button('#view','Change camera · '+views[state.camera])
  refresh()
}
$('#focus').onclick = () => focusMode(!clean)
window.addEventListener('keydown', event => {
  if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return
  const key = event.key.toLowerCase()
  if(!options.hidden){
    if(key==='escape')showOptions(false,true)
    return
  }
  if (['1','2','3'].includes(key)) {
    const next = Object.keys(looks)[Number(key)-1]
    if (next===look && clean) focusMode(false)
    location.hash = next
  }
  if (key==='p') $('#motion').click()
  if (panel.open) return
  if (key==='escape' && clean) focusMode(false)
  if (key==='f') $('#focus').click()
  if (key==='c') $('#view').click()
})
const label = (select,value) => Array.from(select.options).find(item=>item.value===value)?.text || value
let lastInfo = ''
function report({location,distance,speed,area,weather:sky,profile,fps}) {
  const info=[area,sky,profile,fps,canvas.width,canvas.height,state.paused].join()
  if(info!==lastInfo){
    lastInfo=info
    Object.assign(canvas.dataset,{area,sky,profile})
    $('#conditions').textContent=label(route,area)+' · '+label(weather,sky)
    $('#metrics').textContent=label(quality,profile)+' · '+canvas.width+' × '+canvas.height+' · '+(state.paused?'Paused':fps?fps+' fps':'Measuring…')
  }
  if (root.dataset.game !== 'ready') root.dataset.game='ready'
  if ($('#place').textContent !== location) $('#place').textContent = location
  const text = state.paused ? 'Paused' : speed+' km/h'
  if ($('#speed').textContent !== text) $('#speed').textContent = text
  const meters = String(Math.floor(distance))
  if (canvas.dataset.meters !== meters) canvas.dataset.meters = meters
}
function failed(error) {
  console.error(error)
  showOptions(false)
  toggle.disabled = true
  root.dataset.game = 'still'
  $('#speed').textContent = 'Still image'
  $('#panel-motion').disabled = $('#motion').disabled = $('#view').disabled = true
  message('Live drive unavailable · Check WebGL 2')
}
try {
  const {drive} = await import('/scene/drive.js')
  refresh = await drive(canvas,state,report,failed)
} catch (error) {
  failed(error)
}
