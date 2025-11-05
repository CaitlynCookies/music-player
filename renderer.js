// Elements
const audio = document.getElementById('audio');
const playButton = document.getElementById('play-button');
const pauseButton = document.getElementById('pause-button');
const nextButton = document.getElementById('next-button');
const prevButton = document.getElementById('prev-button');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const progressHandle = document.getElementById('progress-handle');
const albumCover = document.getElementById('album-cover');


// Playlist
const playlist = ['像晴天像雨天.mp3', '神메뉴 God’s Menu.mp3', '如果可以.mp3'];
const covers = ['像晴天像雨天cover.png', 'GodsMenucover.png', '如果可以cover.png'];
let currentTrack = 0;

// Play/Pause
playButton.addEventListener('click', () => {
  audio.play();
  playButton.classList.add('hidden');
  pauseButton.classList.remove('hidden');
});

pauseButton.addEventListener('click', () => {
  audio.pause();
  pauseButton.classList.add('hidden');
  playButton.classList.remove('hidden');
});

function loadTrack(index) {
  audio.src = `assets/${playlist[index]}`;
  albumCover.src = `assets/${covers[index]}`; // update album cover
  audio.play();
  playButton.classList.add('hidden');
  pauseButton.classList.remove('hidden');
}

// Example: next button
nextButton.addEventListener('click', () => {
  currentTrack = (currentTrack + 1) % playlist.length;
  loadTrack(currentTrack);
});

// Example: previous button
prevButton.addEventListener('click', () => {
  currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
  loadTrack(currentTrack);
});

// Load track
function loadTrack(index) {
  audio.src = `assets/${playlist[index]}`;
  audio.play();
  playButton.classList.add('hidden');
  pauseButton.classList.remove('hidden');
}

// Update progress bar as song plays
let isDragging = false;

audio.addEventListener('timeupdate', () => {
  if (!isDragging) {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
  }
});

// Click to seek
progressContainer.addEventListener('click', (e) => {
  const containerWidth = progressContainer.clientWidth;
  const clickX = e.offsetX;
  audio.currentTime = (clickX / containerWidth) * audio.duration;
});

// Drag handle
progressHandle.addEventListener('mousedown', () => {
  isDragging = true;
});

progressContainer.addEventListener('mousemove', (e) => {
  if (isDragging) {
    const containerWidth = progressContainer.clientWidth;
    let newWidth = e.offsetX;
    newWidth = Math.max(0, Math.min(newWidth, containerWidth));
    progressBar.style.width = `${(newWidth / containerWidth) * 100}%`;
  }
});

document.addEventListener('mouseup', (e) => {
  if (isDragging) {
    const containerWidth = progressContainer.clientWidth;
    const clickX = Math.max(0, Math.min(e.offsetX, containerWidth));
    audio.currentTime = (clickX / containerWidth) * audio.duration;
    isDragging = false;
  }
});
