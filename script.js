/* ============================================
   Johnson Performance Painting — Scripts
   Wheatley's Build | May 2026
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- NAVBAR SCROLL ---
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // --- MOBILE MENU ---
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('active');
    });
  });

  // --- HERO BEFORE/AFTER SLIDER ---
  function initHeroSlider() {
    const slider = document.getElementById('heroSlider');
    const beforeSlide = document.querySelector('.hero-slide--before');
    if (!slider || !beforeSlide) return;

    let isDragging = false;

    function updatePosition(clientX) {
      const rect = slider.parentElement.getBoundingClientRect();
      let x = clientX - rect.left;
      let percent = (x / rect.width) * 100;
      percent = Math.max(5, Math.min(95, percent));

      beforeSlide.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
      slider.style.left = `${percent}%`;
    }

    slider.addEventListener('mousedown', () => isDragging = true);
    slider.addEventListener('touchstart', () => isDragging = true);
    
    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    });
    
    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      updatePosition(e.touches[0].clientX);
    });

    window.addEventListener('mouseup', () => isDragging = false);
    window.addEventListener('touchend', () => isDragging = false);

    // Click anywhere on hero to move slider
    slider.parentElement.addEventListener('click', (e) => {
      updatePosition(e.clientX);
    });
  }

  initHeroSlider();

  // --- GALLERY BEFORE/AFTER SLIDERS ---
  function initBASliders() {
    document.querySelectorAll('.ba-slider').forEach(slider => {
      const beforeWrap = slider.querySelector('.ba-slider__before-wrap');
      const handle = slider.querySelector('.ba-slider__handle');
      const grip = slider.querySelector('.ba-slider__grip');
      if (!beforeWrap || !handle) return;

      let isDragging = false;

      function updatePosition(clientX) {
        const rect = slider.getBoundingClientRect();
        let x = clientX - rect.left;
        let percent = (x / rect.width) * 100;
        percent = Math.max(5, Math.min(95, percent));

        beforeWrap.style.width = `${percent}%`;
        handle.style.left = `${percent}%`;
      }

      grip.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isDragging = true;
      });

      grip.addEventListener('touchstart', () => isDragging = true);

      window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        updatePosition(e.clientX);
      });

      window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        updatePosition(e.touches[0].clientX);
      });

      window.addEventListener('mouseup', () => isDragging = false);
      window.addEventListener('touchend', () => isDragging = false);

      // Click anywhere on slider to move
      slider.addEventListener('click', (e) => {
        updatePosition(e.clientX);
      });
    });
  }

  initBASliders();

  // --- CONTACT FORM ---
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData.entries());

      // For demo: just show success state
      const btn = contactForm.querySelector('.btn');
      const originalText = btn.textContent;
      btn.textContent = '✓ Request Sent!';
      btn.style.background = '#22C55E';
      btn.style.borderColor = '#22C55E';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.disabled = false;
        contactForm.reset();
      }, 3000);
    });
  }

  // --- SMOOTH SCROLL OFFSET ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;

      const offset = 68; // navbar height
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

      window.scrollTo({
        top,
        behavior: 'smooth'
      });
    });
  });

});
