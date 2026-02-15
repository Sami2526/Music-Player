let progress = document.querySelector("#progress");
let song = document.querySelector("#song");
let ctrlIcon = document.querySelector("#ctrlIcon");

// Jab metadata load ho jaye
song.onloadedmetadata = function () {
    progress.max = song.duration;
    progress.value = song.currentTime;
};

// Progress bar update hoti rahe jab song play ho
song.ontimeupdate = function () {
    progress.value = song.currentTime;
};

function playPause() {
    if (song.paused) {   // Direct song state check karo
        song.play();
        ctrlIcon.classList.remove("fa-play");
        ctrlIcon.classList.add("fa-pause");
    } else {
        song.pause();
        ctrlIcon.classList.remove("fa-pause");
        ctrlIcon.classList.add("fa-play");
    }
}

// Jab user progress bar change kare
progress.oninput = function () {
    song.currentTime = progress.value;
};
