const moodsDiv = document.getElementById('moods');
const playlistEl = document.getElementById('playlist');
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const fileInput = document.getElementById('fileInput');

let currentList = [], index = 0;

const moods = {
  happy: {bg:['#fff2cc','#ffd6a5'], songs:[{title:'Sunny', artist:'A', src:'assets/audio/happy1.mp3'}, {title:'Good Vibes', artist:'B', src:'assets/audio/happy2.mp3'}]},
  chill: {bg:['#cfe8f7','#9ad3f5'], songs:[{title:'LoFi', artist:'B', src:'assets/audio/chill1.mp3'}]},
  sad: {bg:['#d3d3d8','#8c9fbf'], songs:[{title:'Rain', artist:'C', src:'assets/audio/sad1.mp3'}]}
};

Object.keys(moods).forEach(key => {
  const b = document.createElement('button');
  b.textContent = key;
  b.onclick = () => selectMood(key);
  moodsDiv.appendChild(b);
});

function selectMood(key){
  currentList = moods[key].songs;
  index = 0;
  renderPlaylist();
  loadTrack(0);
  setBg(...moods[key].bg);
}

function renderPlaylist(){
  playlistEl.innerHTML = '';
  currentList.forEach((s,i) => {
    const li = document.createElement('li');
    li.textContent = `${s.title} — ${s.artist}`;
    li.onclick = () => playTrack(i);
    playlistEl.appendChild(li);
  });
}

function loadTrack(i){
  if(!currentList[i]) return;
  index = i;
  const s = currentList[i];
  audio.src = s.src;
  titleEl.textContent = s.title;
  artistEl.textContent = s.artist;
  if(s.colorStart && s.colorEnd) setBg(s.colorStart,s.colorEnd);
}

function playTrack(i){
  loadTrack(i);
  audio.play();
  playBtn.textContent = '⏸';
}

function setBg(a,b){
  document.documentElement.style.setProperty('--bg-start', a);
  document.documentElement.style.setProperty('--bg-end', b);
}

playBtn.onclick = () => {
  audio.paused ? (audio.play(), playBtn.textContent='⏸') : (audio.pause(), playBtn.textContent='▶');
}

function changeTrack(step){
  if(!currentList.length) return;
  index = (index + step + currentList.length) % currentList.length;
  playTrack(index);
}

prevBtn.onclick = () => changeTrack(-1);
nextBtn.onclick = () => changeTrack(1);
audio.onended = () => changeTrack(1);

fileInput.onchange = e => {
  Array.from(e.target.files).forEach(f => {
    const url = URL.createObjectURL(f);
    const rnd = ()=>`hsl(${Math.random()*360},70%,85%)`;
    currentList.push({title:f.name, artist:'Local', src:url, colorStart:rnd(), colorEnd:rnd()});
  });
  renderPlaylist();
}

// Auto-start random mood/song
window.addEventListener('DOMContentLoaded', () => {
  const keys = Object.keys(moods);
  const rndMood = keys[Math.floor(Math.random()*keys.length)];
  selectMood(rndMood);
  if(currentList.length) playTrack(Math.floor(Math.random()*currentList.length));
});
