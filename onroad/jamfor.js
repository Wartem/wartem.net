const scene=document.getElementById('scene')
const slider=scene.querySelector('input')
const outside=document.getElementById('outside')
const inside=document.getElementById('inside')
function split(){
  scene.style.setProperty('--split',slider.value+'%')
  slider.setAttribute('value',slider.value)
  slider.setAttribute('aria-valuetext',slider.value+' procent före, '+(100-slider.value)+' procent efter')
}
function camera(wide){
  outside.setAttribute('aria-pressed',String(!wide))
  inside.setAttribute('aria-pressed',String(wide))
  scene.classList.toggle('wide',wide)
  const suffix=wide?'32.jpg':'16.jpg'
  document.getElementById('current').src='/onroad/efter-'+suffix
  document.getElementById('old').src='/onroad/fore-'+suffix
  document.getElementById('dimensions').textContent=wide?'1 280 × 360 pixlar':'960 × 540 pixlar'
}
slider.addEventListener('input',split)
outside.onclick=()=>camera(false)
inside.onclick=()=>camera(true)
split()
