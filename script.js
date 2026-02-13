// To My Celia — Interactive Features

document.addEventListener('DOMContentLoaded', () => {
  initEnvelopes();
  initBackgroundMusic();
  initReasonsJar();
  updateHeroName();
  initPlaylistLink();
});

function updateHeroName() {
  if (typeof CONFIG !== 'undefined' && CONFIG.herName) {
    const heroName = document.querySelector('.hero-name');
    if (heroName) {
      heroName.textContent = `— For ${CONFIG.herName} ♡`;
    }
  }
}

function initPlaylistLink() {
  const link = document.getElementById('playlist-link');
  if (!link || typeof CONFIG === 'undefined') return;
  const url = (CONFIG.playlistUrl || '').trim();
  if (url) {
    link.href = url;
    link.setAttribute('title', 'Open playlist');
  } else {
    link.href = '#';
    link.setAttribute('title', 'Add your playlist URL in config.js');
  }
}

function initEnvelopes() {
  const envelopes = document.querySelectorAll('.envelope');

  envelopes.forEach(envelope => {
    const outer = envelope.querySelector('.envelope-outer');
    const content = envelope.querySelector('.envelope-content');

    // Hide envelope if image doesn't exist
    const img = envelope.querySelector('img');
    if (img) {
      img.addEventListener('error', () => {
        envelope.classList.add('hidden');
      });
    }

    outer.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = envelope.classList.contains('open');
      if (isOpen) {
        envelope.classList.remove('open');
      } else {
        envelope.classList.add('open');
      }
    });
  });

  // Click outside envelope to close all
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.envelope')) {
      envelopes.forEach(env => env.classList.remove('open'));
    }
  });
}

function initBackgroundMusic() {
  const audio = document.getElementById('bg-music');
  const toggle = document.getElementById('music-toggle');

  if (!audio || !toggle) return;

  // Try to autoplay (browsers often block this until user interacts)
  audio.play().catch(() => {});

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (audio.paused) {
      audio.play();
      toggle.classList.add('playing');
      toggle.textContent = '♫';
    } else {
      audio.pause();
      toggle.classList.remove('playing');
      toggle.textContent = '♫';
    }
  });

  audio.addEventListener('play', () => toggle.classList.add('playing'));
  audio.addEventListener('pause', () => toggle.classList.remove('playing'));
}

function initReasonsJar() {
  const section = document.getElementById('reasons-section');
  const jar = document.getElementById('reasons-jar');
  const wrap = document.getElementById('reasons-jar-wrap');

  if (!section || !jar || !wrap) return;

  wrap.addEventListener('click', () => {
    if (section.classList.contains('jar-open')) return;
    jar.classList.add('burst');
    // Spawn little hearts that fly out
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * 2 * Math.PI + Math.random() * 0.5;
      const dist = 60 + Math.random() * 40;
      const heart = document.createElement('span');
      heart.textContent = '♥';
      heart.className = 'jar-burst-heart';
      heart.style.setProperty('--x', Math.cos(angle) * dist);
      heart.style.setProperty('--y', Math.sin(angle) * dist);
      wrap.appendChild(heart);
      setTimeout(() => heart.remove(), 700);
    }
    setTimeout(() => {
      section.classList.remove('jar-closed');
      section.classList.add('jar-open');
      jar.classList.remove('burst');
    }, 600);
  });
}
