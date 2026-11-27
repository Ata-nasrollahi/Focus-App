let pausePlay = document.querySelector('.pause-play');
let pausePlayButs=Array.from(pausePlay.children)
let time=document.querySelector('.timer')
let isPlaying = false;

pausePlay.addEventListener('click', () => {
  isPlaying = !isPlaying;

  pausePlayButs[0].classList.toggle('hidden', !isPlaying);
  pausePlayButs[1].classList.toggle('hidden', isPlaying);
});
set