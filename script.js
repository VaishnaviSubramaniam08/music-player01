let currentMusic = 0;

const music = document.querySelector('#audio');
const seekBar = document.querySelector('.seek-bar');
const songName = document.querySelector('.music-name');
const artistName = document.querySelector('.artist-name');
const disk = document.querySelector('.disk');
const currentTime = document.querySelector('.current-time');
const duration = document.querySelector('.duration');
const playBtn = document.querySelector('.play-btn');
const forwardBtn = document.querySelector('.forward');
const backwardBtn = document.querySelector('.backward');

// play/pause button
playBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        playBtn.classList.remove('pause');
        disk.classList.add('play');
    } else {
        music.pause();
        playBtn.classList.add('pause');
        disk.classList.remove('play');
    }
});

// set music
const setMusic = (i) => {
    seekBar.value = 0;
    let song = songs[i];
    currentMusic = i;
    music.src = song.path;

    songName.innerHTML = song.name;
    artistName.innerHTML = song.artist;
    disk.style.backgroundImage = `url('${song.cover}')`;
    currentTime.innerHTML = '00:00';
    duration.innerHTML = '00:00';
};

// when metadata is loaded, update duration
music.addEventListener('loadedmetadata', () => {
    seekBar.max = music.duration;
    duration.innerHTML = formatTime(music.duration);
});

// format time helper
const formatTime = (time) => {
    let min = Math.floor(time / 60);
    if (min < 10) {
        min = `0${min}`;
    }
    let sec = Math.floor(time % 60);
    if (sec < 10) {
        sec = `0${sec}`;
    }
    return `${min}:${sec}`;
};

// update current time every 500ms
setInterval(() => {
    if (!isNaN(music.duration)) {
        seekBar.value = music.currentTime;
        currentTime.innerHTML = formatTime(music.currentTime);

        if (Math.floor(music.currentTime) === Math.floor(seekBar.max)) {
            forwardBtn.click();
        }
    }
}, 500);

// seek bar change
seekBar.addEventListener('change', () => {
    music.currentTime = seekBar.value;
});

// play function
const playMusic = () => {
    music.play();
    playBtn.classList.remove('pause');
    disk.classList.add('play');
};

// forward
forwardBtn.addEventListener('click', () => {
    if (currentMusic >= songs.length - 1) {
        currentMusic = 0;
    } else {
        currentMusic++;
    }
    setMusic(currentMusic);
    playMusic();
});

// backward
backwardBtn.addEventListener('click', () => {
    if (currentMusic <= 0) {
        currentMusic = songs.length - 1;
    } else {
        currentMusic--;
    }
    setMusic(currentMusic);
    playMusic();
});

// load first song
setMusic(0);
