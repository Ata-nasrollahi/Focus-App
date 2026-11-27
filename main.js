let pausePlay = document.querySelector('.pause-play');
let flowBox = document.querySelector('.flow-box');
let time = document.querySelector('.timer')
let setting=document.querySelector('.setting').firstElementChild
let focusBox = document.querySelector('.focus-box')
let focusText = document.querySelector('.focus')

let pausePlayButs = Array.from(pausePlay.children)
let flowItems = Array.from(flowBox.children[1].children)
let isPlaying = false;
let preFlowItem=flowItems[1]

//pause and play button
pausePlay.addEventListener('click', () => {
  isPlaying = !isPlaying;
  pausePlayButs[0].classList.toggle('hidden', !isPlaying);
  pausePlayButs[1].classList.toggle('hidden', isPlaying);
  focusText.style.visibility='hidden'
});

//flow box control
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

//flow box visibility
setting.addEventListener('click',()=>{
  flowBox.classList.toggle('visi-hidden')
})