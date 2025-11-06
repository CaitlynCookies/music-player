const audio = document.getElementById('audio');
const playButton = document.getElementById('play-button');
const pauseButton = document.getElementById('pause-button');
const nextButton = document.getElementById('next-button');
const prevButton = document.getElementById('prev-button');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const progressHandle = document.getElementById('progress-handle');
const albumCover = document.getElementById('album-cover');
const songTitle = document.getElementById('song-title');

const playlist = [
  { song: "像晴天像雨天.mp3", cover: "像晴天像雨天cover.png" },
  { song: "神메뉴 God’s Menu.mp3", cover: "GodsMenucover.png" },
  { song: "如果可以.mp3", cover: "如果可以cover.png" },
  { song: "락 (樂) LALALALA.mp3", cover: "LALALAcover.png"},
  { song: "소리꾼 Thunderous.mp3", cover: "noeasy.png"},
  { song: "DOMINO.mp3", cover: "noeasy.png"},
  { song: "CASE 143.mp3", cover: "maxident.png"},
];

let currentTrack = 0;
let isDragging = false;

function loadTrack(index) {
  currentTrack = index;
  audio.src = `assets/${playlist[index].song}`;
  albumCover.src = `assets/${playlist[index].cover}`;
}

// 🎧 Load a track
function loadTrack(index) {
  currentTrack = index;
  const track = playlist[index];
  audio.src = `assets/${track.song}`;
  albumCover.src = `assets/${track.cover}`;
  songTitle.textContent = track.song.replace('.mp3', ''); // remove .mp3
  audio.play();
  playButton.classList.add('hidden');
  pauseButton.classList.remove('hidden');
}

// ▶️ Play / ⏸ Pause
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

// ⏭ Next / ⏮ Previous
nextButton.addEventListener('click', () => {
  currentTrack = (currentTrack + 1) % playlist.length;
  loadTrack(currentTrack);
});

prevButton.addEventListener('click', () => {
  currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
  loadTrack(currentTrack);
});

// 📊 Progress Bar Updates
audio.addEventListener('timeupdate', () => {
  if (!isDragging && audio.duration) {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progressPercent}%`;
  }
});

// ⏩ Seek by clicking
progressContainer.addEventListener('click', (e) => {
  const containerWidth = progressContainer.clientWidth;
  const clickX = e.offsetX;
  audio.currentTime = (clickX / containerWidth) * audio.duration;
});

// 🔘 Drag to scrub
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

// ⏱ Auto next when song ends
audio.addEventListener('ended', () => {
  currentTrack = (currentTrack + 1) % playlist.length;
  loadTrack(currentTrack);
});

// 🚀 Initial load
loadTrack(currentTrack);
