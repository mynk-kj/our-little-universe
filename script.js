const introScreen = document.getElementById('introScreen');
const siteShell = document.getElementById('siteShell');
const mainNav = document.getElementById('mainNav');
const openEnvelope = document.getElementById('openEnvelope');
const enterSite = document.getElementById('enterSite');
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');
const musicPanel = document.getElementById('musicPanel');
const musicToggle = document.getElementById('musicToggle');
const closeMusic = document.getElementById('closeMusic');
const songSelect = document.getElementById('songSelect');
const audioPlayer = document.getElementById('audioPlayer');
const playPause = document.getElementById('playPause');
const trackName = document.getElementById('trackName');
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2600);
}
function enterWebsite() {
  openEnvelope.classList.add('open');
  window.setTimeout(() => {
    introScreen.classList.add('hidden');
    siteShell.classList.remove('hidden');
    mainNav.classList.remove('hidden');
    window.scrollTo(0, 0);
  }, 650);
}
openEnvelope.addEventListener('click', enterWebsite);
enterSite.addEventListener('click', enterWebsite);

function showPage(pageId) {
  const target = document.getElementById(pageId);
  if (!target) return;
  pages.forEach(page => page.classList.toggle('active', page.id === pageId));
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.go === pageId));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (pageId === 'meeting') launchConfetti();
}
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => showPage(button.dataset.go)));

musicToggle.addEventListener('click', () => {
  musicPanel.classList.toggle('hidden');
  musicToggle.setAttribute('aria-expanded', String(!musicPanel.classList.contains('hidden')));
});
closeMusic.addEventListener('click', () => {
  musicPanel.classList.add('hidden');
  musicToggle.setAttribute('aria-expanded', 'false');
});
const songLabels = {
  'music/song1.m4a': 'Blue — Yung Kai',
  'music/song2.m4a': 'There Is A Light That Never Goes Out — The Smiths',
  'music/song3.mp3': 'Steal My Girl — One Direction',
  'music/song4.m4a': 'Rakhlo Tum Chhupake — Arpit Bala',
  
  'music/song6.m4a': 'Deewane — Navaan Sandhu'
};
songSelect.addEventListener('change', () => {
  const selectedSong = songSelect.value;
  if (!selectedSong) {
    audioPlayer.pause(); trackName.textContent = 'Nothing playing yet'; playPause.textContent = '▶'; return;
  }
  audioPlayer.src = selectedSong;
  trackName.textContent = songLabels[selectedSong] || 'Our song';
  audioPlayer.play().then(() => playPause.textContent = 'Ⅱ').catch(() => {
    playPause.textContent = '▶'; showToast('Add this M4A to the music folder first ♡');
  });
});
playPause.addEventListener('click', () => {
  if (!audioPlayer.src) return showToast('Choose a song first ♡');
  if (audioPlayer.paused) audioPlayer.play().then(() => playPause.textContent = 'Ⅱ').catch(() => showToast('Check that the M4A file is in the music folder.'));
  else { audioPlayer.pause(); playPause.textContent = '▶'; }
});
audioPlayer.addEventListener('ended', () => playPause.textContent = '▶');

// Keep friendly placeholders visible until an image is added.
document.querySelectorAll('.media-frame img').forEach(img => {
  const frame = img.closest('.media-frame');
  const showFallback = () => { img.style.display = 'none'; frame.classList.add('no-image'); };
  img.addEventListener('error', showFallback);
  if (img.complete && img.naturalWidth === 0) showFallback();
});

// Compliment generator
const compliments = [
  'You are cute, talkative, and effortlessly adorable. ♡',
  'Your innocence is one of the sweetest things about you.',
  'You make even an ordinary day feel like something to look forward to.',
  'You are my favourite notification and my favourite person.',
  'I could listen to you talk for hours, Kanu.',
  'You have no idea how much happiness you bring into my life.',
  'If I could choose all over again, I would still choose you.'
];
document.getElementById('complimentButton').addEventListener('click', () => {
  const choice = compliments[Math.floor(Math.random() * compliments.length)];
  document.getElementById('complimentText').textContent = choice;
});

// Tiny heart-catching game
const playArea = document.getElementById('heartPlayArea');
const scoreDisplay = document.getElementById('heartScore');
const timeDisplay = document.getElementById('heartTime');
const gameMessage = document.getElementById('heartGameMessage');
const startButton = document.getElementById('startHeartGame');
let score = 0, seconds = 15, gameTimer = null, spawnTimer = null, gameRunning = false;
function spawnHeart() {
  if (!gameRunning) return;
  const heart = document.createElement('button');
  heart.type = 'button'; heart.className = 'catch-heart'; heart.textContent = '♡';
  heart.setAttribute('aria-label', 'Catch heart');
  heart.style.left = `${8 + Math.random() * 82}%`;
  heart.style.top = `${8 + Math.random() * 72}%`;
  heart.addEventListener('click', () => {
    if (!gameRunning) return;
    score++; scoreDisplay.textContent = score; heart.remove();
  });
  playArea.querySelectorAll('.catch-heart').forEach(old => old.remove());
  playArea.appendChild(heart);
}
function endGame() {
  gameRunning = false; clearInterval(gameTimer); clearInterval(spawnTimer);
  playArea.querySelectorAll('.catch-heart').forEach(heart => heart.remove());
  startButton.textContent = 'Play again ♡';
  gameMessage.textContent = score >= 8 ? `You caught ${score} hearts! That's how many reasons there are to smile. ♡` : `You caught ${score} hearts! Sending you a million more. ♡`;
}
startButton.addEventListener('click', () => {
  clearInterval(gameTimer); clearInterval(spawnTimer);
  score = 0; seconds = 15; gameRunning = true;
  scoreDisplay.textContent = score; timeDisplay.textContent = seconds; gameMessage.textContent = '';
  playArea.querySelectorAll('.catch-heart').forEach(heart => heart.remove());
  playArea.querySelector('.game-instructions')?.remove();
  startButton.textContent = 'Catch them! ♡'; spawnHeart();
  spawnTimer = setInterval(spawnHeart, 650);
  gameTimer = setInterval(() => {
    seconds--; timeDisplay.textContent = seconds;
    if (seconds <= 0) endGame();
  }, 1000);
});

// Confetti for the first-meeting chapter. It fires whenever she opens that chapter.
function launchConfetti() {
  const layer = document.createElement('div');
  layer.className = 'confetti-layer';
  document.body.appendChild(layer);
  const pieces = ['♡', '✦', '✿', '♥', '✧'];
  for (let i = 0; i < 55; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.textContent = pieces[Math.floor(Math.random() * pieces.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    piece.style.animationDuration = `${2.2 + Math.random() * 2}s`;
    piece.style.fontSize = `${12 + Math.random() * 17}px`;
    layer.appendChild(piece);
  }
  window.setTimeout(() => layer.remove(), 5000);
}
