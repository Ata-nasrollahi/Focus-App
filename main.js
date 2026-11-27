let pausePlay = document.querySelector('.pause-play');
let flowBox = document.querySelector('.flow-box');
let time = document.querySelector('.timer')
let setting=document.querySelector('.setting').firstElementChild
let focusBox = document.querySelector('.focus-box')

let pausePlayButs = Array.from(pausePlay.children)
let flowItems = Array.from(flowBox.children)
let isPlaying = false;
let preFlowItem=flowItems[1]

pausePlay.addEventListener('click', () => {
  isPlaying = !isPlaying;
  pausePlayButs[0].classList.toggle('hidden', !isPlaying);
  pausePlayButs[1].classList.toggle('hidden', isPlaying);
});

flowItems.forEach(flowItem => {
  flowItem.addEventListener('click', () => {
    flowItem.classList.toggle('active')
    console.log(flowItem.classList)
    focusBox.classList.toggle(`${flowItem.classList[2]}`)
    if (preFlowItem!=null){
      preFlowItem.classList.toggle('active')
      focusBox.classList.toggle(`${preFlowItem.classList[2]}`)
    }
    preFlowItem=flowItem
  })
});

setting.addEventListener('click',()=>{
  flowBox.classList.toggle('visi-hidden')
})