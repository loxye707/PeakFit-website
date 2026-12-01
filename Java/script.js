document.addEventListener('DOMContentLoaded', () => {
  // Dark mode switch & persistent local storage setup
  // Remembers if the user prefers light or dark theme across page reloads
  const themeToggleBtn = document.getElementById('theme-toggle');

  function updateThemeButton(isDark) {
    if (themeToggleBtn) {
      themeToggleBtn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
    }
  }

  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    updateThemeButton(true);
  } else {
    document.body.classList.remove('dark-theme');
    updateThemeButton(false);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDarkNow = document.body.classList.toggle('dark-theme');
      localStorage.setItem('theme', isDarkNow ? 'dark' : 'light');
      updateThemeButton(isDarkNow);
    });
  }

  // Fullscreen photo lightbox
  // Opens clicked gallery images in a popup overlay and closes via click or Escape key
  const imageLightbox = document.getElementById('image-lightbox');
  const lightboxImage = document.getElementById('lightbox-image');

  if (imageLightbox && lightboxImage) {
    document.querySelectorAll('.gallery-card:not(:has(img[src*="M1.jpg"]))').forEach((card) => {
      card.addEventListener('click', () => {
        const image = card.querySelector('img');
        if (image) {
          lightboxImage.src = image.src;
          lightboxImage.alt = image.alt;
          imageLightbox.hidden = false;
        }
      });
    });

    imageLightbox.addEventListener('click', () => {
      imageLightbox.hidden = true;
      lightboxImage.removeAttribute('src');
    });

    lightboxImage.addEventListener('click', (e) => {
      e.stopPropagation();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !imageLightbox.hidden) {
        imageLightbox.hidden = true;
        lightboxImage.removeAttribute('src');
      }
    });
  }

  // Curved text title generator
  // Splits heading text into individual styled letters and arches them using Math curves
  const curvedTitle = document.getElementById('curved-title');
  if (curvedTitle) {
    const text = curvedTitle.textContent.trim();
    curvedTitle.innerHTML = ''; 

    const length = text.length;

    Array.from(text).forEach((char, index) => {
      const span = document.createElement('span');
      span.className = 'curved-char';
      
      if (char === ' ') {
        span.innerHTML = '&nbsp;&nbsp;';
      } else {
        span.textContent = char;
      }

      const normalizedIndex = (index / (length - 1)) * 2 - 1;
      const yOffset = Math.pow(normalizedIndex, 2) * -22; 
      const rotation = normalizedIndex * 18; 
      const scale = 1.6 - Math.cos(normalizedIndex * (Math.PI / 2)) * 0.55; 

      span.style.fontSize = '38px';
      span.style.transform = `translateY(${yOffset}px) rotate(${rotation}deg) scale(${scale})`;

      curvedTitle.appendChild(span);
    });
  }
});

// Rainbow border background animation
// Rotates a custom CSS angle variable frame-by-frame for smooth border gradient effects
(function animateRainbowBorder() {
  const container = document.querySelector('.site-container');
  if (!container) return;

  container.classList.add('rainbow-border');

  let angle = 0;

  function updateBorder() {
    angle = (angle + 1.5) % 360; 
    container.style.setProperty('--rainbow-angle', `${angle}deg`);
    requestAnimationFrame(updateBorder);
  }

  requestAnimationFrame(updateBorder);
})();