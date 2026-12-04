const music = document.getElementById('backgroundMusic');
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'Pause our melody';
    } catch (error) {
      musicLabel.textContent = 'Add your song first';
      alert('Add your instrumental MP3 as assets/music/love-song.mp3, then try again.');
    }
  } else {
    music.pause();
    musicToggle.classList.remove('playing');
    musicToggle.setAttribute('aria-pressed', 'false');
    musicLabel.textContent = 'Play our melody';
  }
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const surpriseButton = document.getElementById('surpriseButton');
const confession = document.getElementById('confession');
surpriseButton.addEventListener('click', () => {
  confession.hidden = false;
  surpriseButton.textContent = 'My heart is yours ❤️';
  surpriseButton.disabled = true;
  confession.scrollIntoView({ behavior: 'smooth', block: 'center' });
  for (let i = 0; i < 22; i++) {
    const heart = document.createElement('span');
    heart.textContent = Math.random() > .5 ? '♥' : '♡';
    heart.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:${65+Math.random()*30}vh;color:#e99bb0;font-size:${14+Math.random()*20}px;z-index:20;pointer-events:none;transition:transform 2s ease,opacity 2s ease`;
    document.body.appendChild(heart);
    requestAnimationFrame(() => { heart.style.transform = `translateY(-${100+Math.random()*300}px) rotate(${Math.random()*90-45}deg)`; heart.style.opacity = '0'; });
    setTimeout(() => heart.remove(), 2200);
  }
});

const sparkleLayer = document.querySelector('.sparkles');
for (let i = 0; i < 28; i++) {
  const dot = document.createElement('span');
  dot.className = 'sparkle';
  dot.style.left = `${Math.random()*100}%`;
  dot.style.top = `${Math.random()*100}%`;
  dot.style.animationDelay = `${Math.random()*4}s`;
  dot.style.animationDuration = `${3+Math.random()*4}s`;
  sparkleLayer.appendChild(dot);
}
