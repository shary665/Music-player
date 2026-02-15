// @ts-nocheck
let progress = document.querySelector(".progress");
let song = document.querySelector("#song");
let ctrlIcon = document.querySelector("#ctrlIcon");



song.addEventListener("onloadedmetadata",()=> {
  progress.max = song.duration;
  progress.value = 0;
})

song.addEventListener("timeupdate", () => {
  progress.value = song.currentTime;
});

function playPause() {
 if (song.paused) {
    song.play();
    ctrlIcon.classList.add("fa-pause");
    ctrlIcon.classList.remove("fa-play");
  } else {
    song.pause();
    ctrlIcon.classList.remove("fa-pause");
    ctrlIcon.classList.add("fa-play");
  }
}



progress.addEventListener("input",()=>{
  song.play();
  song.currentTime = progress.value;
  ctrlIcon.classList.add("fa-pause");
    ctrlIcon.classList.remove("fa-play");
})



