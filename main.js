let pausePlay = document.querySelector('.pause-play');
let flowBox = document.querySelector('.flow-box');
let time = document.querySelector('.timer')
let setting = document.querySelector('.setting').firstElementChild
let focusBox = document.querySelector('.focus-box')
let focusText = document.querySelector('.focus')
let timer = document.querySelector('.timer')
let timeValue = Number(timer.value)
const clickSound = new Audio('./Assets/sfx/bmw-check-oshibka.mp3');

let pausePlayButs = Array.from(pausePlay.children)
let flowItems = Array.from(flowBox.firstElementChild.children[1].children)
let isPlaying = false;
let preFlowItem = flowItems[1]

function togglePlayButs(isPlaying) {
  pausePlayButs[0].classList.toggle('hidden', !isPlaying);
  pausePlayButs[1].classList.toggle('hidden', isPlaying);
}

//pause and play button
pausePlay.addEventListener('click', () => {
  isPlaying = !isPlaying;
  togglePlayButs(isPlaying)
  focusText.style.opacity = '0'
  if (isPlaying) {
    timerControl = setInterval(() => {
      if (Number(timer.value) > 0) {
        timer.value -= 1;
      } else {
        clearInterval(timerControl);
        isPlaying = false;
        clickSound.currentTime = 0;
        clickSound.play();
        togglePlayButs(isPlaying)
        timer.value = timeValue;
      }
    }, 1000);
  } else {
    clearInterval(timerControl);
  }
});

//flow box control
flowItems.forEach(flowItem => {
  flowItem.addEventListener('click', () => {
    flowItem.classList.toggle('active')
    console.log(flowItem.classList)
    focusBox.classList.toggle(`${flowItem.classList[2]}`)
    if (preFlowItem != null) {
      preFlowItem.classList.toggle('active')
      focusBox.classList.toggle(`${preFlowItem.classList[2]}`)
    }
    preFlowItem = flowItem
  })
});

//flow box visibility
setting.addEventListener('click', () => {
  flowBox.classList.toggle('visi-hidden')
})