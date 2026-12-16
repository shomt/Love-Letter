const openButton = document.getElementById('openLetter');
const intro = document.getElementById('intro');
const letterSection = document.getElementById('letterSection');
const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
openButton.addEventListener('click', () => {
  intro.classList.add('hidden');
  letterSection.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('photoUpload').addEventListener('change', event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const preview = document.getElementById('photoPreview');
    preview.innerHTML = '';
    const img = document.createElement('img');
    img.src = reader.result;
    img.alt = 'A favourite shared memory';
    preview.appendChild(img);
  };
  reader.readAsDataURL(file);
});

const musicUpload = document.getElementById('musicUpload');
const audioPlayer = document.getElementById('audioPlayer');
let currentAudioUrl;
musicUpload.addEventListener('change', event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  if (currentAudioUrl) URL.revokeObjectURL(currentAudioUrl);
  currentAudioUrl = URL.createObjectURL(file);
  audioPlayer.src = currentAudioUrl;
  audioPlayer.hidden = false;
  audioPlayer.load();
  showToast('Your song is ready. Press play when you like. ♫');
});

document.getElementById('yesButton').addEventListener('click', () => {
  document.getElementById('answerMessage').textContent = 'You just made my whole heart smile. I choose you, always. 💗';
  burstHearts();
});
document.getElementById('maybeButton').addEventListener('click', () => {
  document.getElementById('answerMessage').textContent = 'Hug incoming… the biggest, warmest one. 🫂';
  burstHearts();
});
function burstHearts() {
  const symbols = ['💗','💕','💖','♡','💞'];
  for (let i = 0; i < 16; i++) {
    const heart = document.createElement('span');
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:${65+Math.random()*25}vh;font-size:${16+Math.random()*17}px;pointer-events:none;z-index:10;transition:transform 1.5s ease,opacity 1.5s ease;`;
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translateY(-${130+Math.random()*220}px) rotate(${Math.random()*70-35}deg)`;
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 1600);
  }
}
