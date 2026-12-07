// Photos and videos (.mp4, .webm, .mov) both work here.
const HARD_CODED_PHOTOS = [
  'photos/2e7961ed97f51b1716b898b5c7876b06.jpeg', 'photos/IMG_7660.jpg', 'photos/IMG_8123.jpg',
  'photos/5c705e7d-e210-4b6a-99dd-7b92f79f9be4.jpg', 'photos/IMG_1246.jpg', 'photos/8864a067-e5a8-4ea3-9180-4c4da68d22ce.mp4',
  'photos/cbbc2916-c9da-4aa2-acf2-3556dfd50492.mp4'
];

// One entry per photo above, in the same order.
const PHOTO_STORIES = [
  { title: 'The first one', text: 'nyanya at her Graduation (Pupunta dapat po ako to see you kaso naulan at that time)' },
  { title: 'Movie', text: 'When we watch Call Me Mother with you, and when you ask me to take you a picture after the movie' },
  { title: 'Taal', text: 'Unexpected gala natin to Taal with you, lalo\'t higit yung madaming hagdagn na grabe, and the same time that you allow me to court you again' },
  { title: 'SM Coffee Date', text: 'One of the best moments of us na magkasama tayo na tayo lang, and no disturbances talking and moments. I took this picture kasi nagpic ka for story, and I have a POV of it you takiing it hehe' },
  { title: 'Arcade', text: 'You\'re Playing basketball here then nag 1v1 us with parang hockey na talo ako Hahaha after natin manood ng Movie ni Kim Chu' },
  { title: 'Flower', text: 'I remember this part na iniintay kitang umuwi, then walking around talking about our day and surprise you with a Rose, which is my first time doing it' },
  { title: 'Duo', text: 'Noong nagcodm tayo at that time nagyaya na tiktok trend ganon at walang kalaban and dapat raw sabay kung hindi ulit Hahaha and this is where it all began that leads us to now' },
  { title: 'Of Course, more to go with u', text: '' }
];

// Shown as its own slide after the last photo. Set to '' to remove it.
const FINAL_MESSAGE = 'Every part of who you are and of course you is my favorite lagi:")';

const BACKGROUND_MUSIC = 'Libu-Libong Buwan - Kyle Raphael.mp3';
const BACKGROUND_MUSIC_TITLE = 'Libu-Libong Buwan';
const BACKGROUND_MUSIC_ARTIST = 'Kyle Raphael';
const BACKGROUND_MUSIC_VOLUME = 0.5;

const bgMusic = document.getElementById('bgMusic');
const musicPlayer = document.getElementById('musicPlayer');
const musicToggle = document.getElementById('musicToggle');
const musicTitle = document.getElementById('musicTitle');
const musicArtist = document.getElementById('musicArtist');
const musicBar = document.getElementById('musicBar');
const musicTimeCurrent = document.getElementById('musicTimeCurrent');
const musicTimeTotal = document.getElementById('musicTimeTotal');

if (BACKGROUND_MUSIC) bgMusic.src = BACKGROUND_MUSIC;
bgMusic.volume = BACKGROUND_MUSIC_VOLUME;
musicTitle.textContent = BACKGROUND_MUSIC_TITLE;
musicArtist.textContent = BACKGROUND_MUSIC_ARTIST;

function formatTime(seconds){
  if (!isFinite(seconds) || seconds < 0) seconds = 0;
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function updateMusicPlayerUI(){
  const playing = !bgMusic.paused;
  musicPlayer.classList.toggle('playing', playing);
  musicPlayer.classList.toggle('paused', !playing);
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
}

function updateMusicProgress(){
  const duration = Number.isFinite(bgMusic.duration) ? bgMusic.duration : 0;
  const currentTime = formatTime(bgMusic.currentTime);
  const totalTime = formatTime(duration);
  musicBar.disabled = duration <= 0;
  musicBar.max = duration;
  musicBar.value = bgMusic.currentTime;
  musicBar.setAttribute('aria-valuetext', `${currentTime} of ${totalTime}`);
  musicTimeCurrent.textContent = currentTime;
  musicTimeTotal.textContent = totalTime;
}

if (BACKGROUND_MUSIC) {
  musicToggle.addEventListener('click', () => {
    if (bgMusic.paused) bgMusic.play().catch(() => {});
    else bgMusic.pause();
  });
  bgMusic.addEventListener('play', updateMusicPlayerUI);
  bgMusic.addEventListener('pause', updateMusicPlayerUI);
  bgMusic.addEventListener('timeupdate', updateMusicProgress);
  bgMusic.addEventListener('loadedmetadata', updateMusicProgress);

  musicBar.addEventListener('input', () => {
    bgMusic.currentTime = musicBar.valueAsNumber;
    updateMusicProgress();
  });
  updateMusicPlayerUI();
  updateMusicProgress();
}

const gallery = document.getElementById('gallery');
const galleryTrack = document.getElementById('galleryTrack');
const galleryDots = document.getElementById('galleryDots');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');

const AUTOPLAY_DELAY = 5000;
const VIDEO_FILE = /\.(mp4|webm|mov|m4v)$/i;

let currentSlide = 0;
let slideCount = 0;
let autoplayTimer = null;

function buildGallery(){
  galleryTrack.innerHTML = '';
  galleryDots.innerHTML = '';

  const photos = HARD_CODED_PHOTOS.length ? [...HARD_CODED_PHOTOS] : [null];
  if (FINAL_MESSAGE) photos.push({ message: FINAL_MESSAGE });
  slideCount = photos.length;

  photos.forEach((src, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    if (src && src.message) {
      slide.innerHTML = `<figure class="polaroid polaroid-message"><span class="polaroid-message-heart" aria-hidden="true">&#10084;</span><p></p></figure>`;
      slide.querySelector('p').textContent = src.message;
    } else if (!src) {
      slide.innerHTML = `<figure class="polaroid polaroid-empty"><span>add your photos in script.js</span></figure>`;
    } else if (VIDEO_FILE.test(src)) {
      slide.innerHTML = `<figure class="polaroid"><video src="${src}" muted loop playsinline preload="metadata" aria-label="A memory of us"></video></figure>`;
      slide.querySelector('video').muted = true;
    } else {
      slide.innerHTML = `<figure class="polaroid"><img src="${src}" alt="A memory of us"></figure>`;
    }
    galleryTrack.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'gallery-dot';
    dot.setAttribute('aria-label', `Go to memory ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i, true));
    galleryDots.appendChild(dot);
  });

  const multiple = slideCount > 1;
  galleryPrev.style.display = multiple ? '' : 'none';
  galleryNext.style.display = multiple ? '' : 'none';
  galleryDots.style.display = multiple ? '' : 'none';

  updateGallery();
}

const showcaseText = document.getElementById('showcaseText');
const showcaseIndex = document.getElementById('showcaseIndex');
const showcaseTotal = document.getElementById('showcaseTotal');
const showcaseTitle = document.getElementById('showcaseTitle');
const showcaseDesc = document.getElementById('showcaseDesc');

let shownStory = -1;
let storyTimer = null;

function setShowcaseText(){
  const story = PHOTO_STORIES[currentSlide] || { title: '', text: '' };
  showcaseIndex.textContent = String(currentSlide + 1).padStart(2, '0');
  showcaseTotal.textContent = String(slideCount).padStart(2, '0');
  showcaseTitle.textContent = story.title;
  showcaseDesc.textContent = story.text;
}

function updateShowcaseText(){
  if (shownStory === currentSlide) return;
  const firstRender = shownStory === -1;
  shownStory = currentSlide;
  if (firstRender) return setShowcaseText();

  clearTimeout(storyTimer);
  showcaseText.classList.add('is-changing');
  storyTimer = setTimeout(() => {
    setShowcaseText();
    showcaseText.classList.remove('is-changing');
  }, 300);
}

function activeVideo(){
  const slide = galleryTrack.children[currentSlide];
  return slide ? slide.querySelector('video') : null;
}

function syncVideos(){
  const current = activeVideo();
  galleryTrack.querySelectorAll('video').forEach((video) => {
    if (video === current) {
      if (video.paused) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    } else {
      video.pause();
    }
  });
}

function updateGallery(){
  galleryTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  [...galleryDots.children].forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
  syncVideos();
  updateShowcaseText();
}

function goToSlide(index, userInitiated){
  currentSlide = (index + slideCount) % slideCount;
  updateGallery();
  if (userInitiated) restartAutoplay();
}

function startAutoplay(){
  stopAutoplay();
  if (slideCount < 2) return;
  // Photos stay up for AUTOPLAY_DELAY; videos stay up until they finish playing.
  const video = activeVideo();
  const delay = video && isFinite(video.duration)
    ? Math.max((video.duration - video.currentTime) * 1000, 1000)
    : AUTOPLAY_DELAY;
  autoplayTimer = setTimeout(() => goToSlide(currentSlide + 1, true), delay);
}
function stopAutoplay(){
  clearTimeout(autoplayTimer);
  autoplayTimer = null;
}
function restartAutoplay(){
  stopAutoplay();
  startAutoplay();
}

galleryNext.addEventListener('click', () => goToSlide(currentSlide + 1, true));
galleryPrev.addEventListener('click', () => goToSlide(currentSlide - 1, true));

gallery.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse') stopAutoplay();
});
gallery.addEventListener('pointerleave', (e) => {
  if (e.pointerType === 'mouse' && dragPointer === null) startAutoplay();
});

let dragStartX = 0;
let dragPointer = null;

gallery.addEventListener('pointerdown', (e) => {
  if (dragPointer !== null || !e.isPrimary || e.button !== 0) return;
  dragPointer = e.pointerId;
  dragStartX = e.clientX;
  stopAutoplay();
  galleryTrack.style.transition = 'none';
  gallery.setPointerCapture(e.pointerId);
});
gallery.addEventListener('pointermove', (e) => {
  if (e.pointerId !== dragPointer) return;
  const percent = ((e.clientX - dragStartX) / gallery.clientWidth) * 100;
  galleryTrack.style.transform = `translateX(calc(-${currentSlide * 100}% + ${percent}%))`;
});

function finishDrag(e){
  if (e.pointerId !== dragPointer) return;
  dragPointer = null;
  galleryTrack.style.transition = '';

  const delta = e.clientX - dragStartX;
  const threshold = gallery.clientWidth * 0.15;
  if (e.type === 'pointerup' && Math.abs(delta) > threshold) {
    goToSlide(currentSlide + (delta < 0 ? 1 : -1));
  } else {
    updateGallery();
  }
  startAutoplay();
}

gallery.addEventListener('pointerup', finishDrag);
gallery.addEventListener('pointercancel', finishDrag);
gallery.addEventListener('lostpointercapture', finishDrag);

buildGallery();

const introScreen = document.getElementById('introScreen');
const introButton = document.getElementById('introButton');
const mainContent = document.getElementById('mainContent');
const loadingScreen = document.getElementById('loadingScreen');

document.body.classList.add('intro-active');

introButton.addEventListener('click', () => {
  introButton.disabled = true;
  loadingScreen.classList.add('show');

  setTimeout(() => {
    introScreen.classList.add('hide');
    document.body.classList.remove('intro-active');
  }, 200);

  setTimeout(() => {
    loadingScreen.classList.add('zoom-out');
    loadingScreen.classList.remove('show');
    mainContent.classList.remove('pre-reveal');
    mainContent.inert = false;
    mainContent.focus({ preventScroll: true });
    startAutoplay();
  }, 1100);
});

const envelope = document.getElementById('envelope');
const flap = document.getElementById('flap');
const seal = document.getElementById('seal');
const letterPaper = document.getElementById('letterPaper');
const backdrop = document.getElementById('backdrop');
const closeLetter = document.getElementById('closeLetter');
const tapHint = document.getElementById('tapHint');

let isOpen = false;
let flapTimer;
let letterTimer;
let sealTimer;

function spawnButterflies(){
  const rect = seal.getBoundingClientRect();
  const startX = rect.left + rect.width / 2;
  const startY = rect.top + rect.height / 2;
  const count = 5 + Math.floor(Math.random() * 3);

  for (let i = 0; i < count; i++){
    const butterfly = document.createElement('span');
    butterfly.className = 'butterfly';
    butterfly.innerHTML = '<span class="butterfly-wing">&#129419;</span>';

    const dx = Math.round(Math.random() * 220 - 110);
    const dy = -Math.round(180 + Math.random() * 160);
    const rot = Math.round(Math.random() * 60 - 30);
    const dur = (1.6 + Math.random() * 1.2).toFixed(2);
    const delay = (Math.random() * 0.3).toFixed(2);

    butterfly.style.setProperty('--start-x', startX + 'px');
    butterfly.style.setProperty('--start-y', startY + 'px');
    butterfly.style.setProperty('--dx', dx + 'px');
    butterfly.style.setProperty('--dy', dy + 'px');
    butterfly.style.setProperty('--rot', rot + 'deg');
    butterfly.style.setProperty('--dur', dur + 's');
    butterfly.style.setProperty('--delay', delay + 's');

    document.body.appendChild(butterfly);
    butterfly.addEventListener('animationend', (e) => {
      if (e.animationName === 'butterfly-fly') butterfly.remove();
    });
  }
}

function openLetter(){
  if (isOpen) return;
  isOpen = true;
  clearTimeout(flapTimer);
  clearTimeout(sealTimer);

  const envRect = envelope.getBoundingClientRect();
  const envCenterX = envRect.left + envRect.width / 2;
  const envCenterY = envRect.top + envRect.height / 2;
  const viewportCenterX = window.innerWidth / 2;
  const viewportCenterY = window.innerHeight / 2;
  letterPaper.style.setProperty('--dx', (envCenterX - viewportCenterX) + 'px');
  letterPaper.style.setProperty('--dy', (envCenterY - viewportCenterY) + 'px');

  seal.classList.add('seal-break');
  envelope.setAttribute('aria-expanded', 'true');
  spawnButterflies();

  if (BACKGROUND_MUSIC) {
    musicPlayer.classList.add('show');
    musicPlayer.inert = false;
    if (bgMusic.paused) bgMusic.play().catch(() => {});
  }
  tapHint.style.opacity = '0';

  flapTimer = setTimeout(() => flap.classList.add('flap-open'), 150);

  letterTimer = setTimeout(() => {
    document.documentElement.classList.add('letter-open');
    backdrop.classList.add('show');
    letterPaper.classList.add('open');
    letterPaper.inert = false;
    closeLetter.focus({ preventScroll: true });
    mainContent.inert = true;
  }, 400);
}

function closeLetterFn(){
  if (!isOpen) return;
  isOpen = false;
  clearTimeout(flapTimer);
  clearTimeout(letterTimer);

  document.documentElement.classList.remove('letter-open');
  mainContent.inert = false;
  envelope.focus({ preventScroll: true });
  letterPaper.inert = true;
  backdrop.classList.remove('show');
  letterPaper.classList.remove('open');
  envelope.setAttribute('aria-expanded', 'false');

  flapTimer = setTimeout(() => flap.classList.remove('flap-open'), 250);
  sealTimer = setTimeout(() => {
    seal.classList.remove('seal-break');
    tapHint.style.opacity = '';
  }, 650);
}

envelope.addEventListener('click', openLetter);
closeLetter.addEventListener('click', closeLetterFn);
backdrop.addEventListener('click', closeLetterFn);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLetterFn();
});
