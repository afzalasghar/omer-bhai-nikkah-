
// Create floating golden particles
const particleBox = document.getElementById('particles');

for (let i = 0; i < 65; i++) {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + '%';
  p.style.animationDuration = (5 + Math.random() * 10) + 's';
  p.style.animationDelay = Math.random() * 10 + 's';
  p.style.opacity = Math.random();
  particleBox.appendChild(p);
}

// Floating rose petals
for (let i = 0; i < 16; i++) {
  const r = document.createElement('div');
  r.innerHTML = '🌹';

  r.style.cssText = `
    position: fixed;
    left: ${Math.random() * 100}%;
    top: -50px;
    font-size: ${12 + Math.random() * 13}px;
    opacity: .45;
    pointer-events: none;
    z-index: 1;
    animation: float ${9 + Math.random() * 10}s linear infinite;
    animation-delay: ${Math.random() * 10}s;
  `;

  document.body.appendChild(r);
}

// Scroll to prayer
function scrollToBlessing() {
  document.getElementById('blessing').scrollIntoView({
    behavior: 'smooth'
  });
}

// Open virtual gift
function openGift() {
  const box = document.getElementById('surprise');
  box.style.display = 'block';
  box.scrollIntoView({
    behavior: 'smooth',
    block: 'center'
  });
}

// Original synthesized background melody
let audioContext;
let musicPlaying = false;
let musicTimer;
let noteIndex = 0;

const melody = [
  261.63, 329.63, 392, 329.63,
  293.66, 349.23, 440, 392
];

function playNote() {
  if (!musicPlaying) return;

  const notes = [
    melody[noteIndex % melody.length],
    melody[(noteIndex + 2) % melody.length] / 2
  ];

  notes.forEach((frequency, index) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.type = 'sine';
    osc.frequency.value = frequency;

    gain.gain.setValueAtTime(0, audioContext.currentTime);

    gain.gain.linearRampToValueAtTime(
      index === 0 ? 0.035 : 0.018,
      audioContext.currentTime + 0.3
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 2
    );

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.start();
    osc.stop(audioContext.currentTime + 2);
  });

  noteIndex++;
  musicTimer = setTimeout(playNote, 850);
}

// Play / pause music
function toggleMusic() {
  const btn = document.getElementById('musicBtn');

  if (!audioContext) {
    audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();
  }

  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }

  if (!musicPlaying) {
    musicPlaying = true;
    playNote();
    btn.innerText = '♫ PAUSE BACKGROUND MUSIC';
  } else {
    musicPlaying = false;
    clearTimeout(musicTimer);
    btn.innerText = '♫ PLAY BACKGROUND MUSIC';
  }
}
