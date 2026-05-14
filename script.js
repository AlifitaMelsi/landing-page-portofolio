/* ----------------- 1. NAVBAR ------------------- */
const fabBtn  = document.getElementById('fabBtn');
const fabMenu = document.getElementById('fabMenu');
const fabIcon = document.getElementById('fabIcon');

// Buka / tutup menu saat tombol diklik
fabBtn.addEventListener('click', () => {
  const isOpen = fabMenu.classList.toggle('open');
  fabBtn.classList.toggle('open', isOpen);
  // Ganti ikon: list → X
  fabIcon.className = isOpen ? 'bi bi-x-lg' : 'bi bi-list';
});

// Tutup menu saat klik di luar FAB
document.addEventListener('click', (e) => {
  if (!document.getElementById('fabContainer').contains(e.target)) {
    fabMenu.classList.remove('open');
    fabBtn.classList.remove('open');
    fabIcon.className = 'bi bi-list';
  }
});

// Tutup menu saat salah satu link diklik
fabMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    fabMenu.classList.remove('open');
    fabBtn.classList.remove('open');
    fabIcon.className = 'bi bi-list';
  });
});

// Highlight link aktif saat scroll
window.addEventListener('scroll', highlightActiveNav);

function highlightActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const fabLinks = document.querySelectorAll('.fab-menu a');

  sections.forEach(section => {
    const top    = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;

    if (window.scrollY >= top && window.scrollY < bottom) {
      fabLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + section.id) {
          link.classList.add('active');
        }
      });
    }
  });
}




/* --------------------- 3. REVEAL ON SCROLL --------------------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // Hanya sekali
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});


/* -------------------- 4. SKILL ----------------- */
const skillBarObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-bar-fill');
        fills.forEach(fill => {
          const target = fill.style.getPropertyValue('--target-width');
          setTimeout(() => {
            fill.style.width = target;
          }, 200);
        });
        skillBarObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

const skillsSection = document.getElementById('skills');
if (skillsSection) skillBarObserver.observe(skillsSection);
// Observe juga baris bawah skill
document.querySelectorAll('.skills-grid-bottom').forEach(el => skillBarObserver.observe(el));


/* ------------------------ 5. TYPED TEXT --------------------------- */
const typedEl = document.getElementById('typedText');

// Frasa yang akan diketik bergantian — ubah sesuai kebutuhan
const phrases = [
  "I'm junior developer web",
  "UI/UX Enthusiast",
  "Figma Designer",
  "Bootstrap Lover",
];

let phraseIdx = 0;
let charIdx   = 0;
let isDeleting = false;
let typeDelay  = 100;

function typeEffect() {
  if (!typedEl) return;

  const currentPhrase = phrases[phraseIdx];

  if (!isDeleting) {
    // Ketik karakter satu per satu
    typedEl.textContent = currentPhrase.substring(0, charIdx + 1);
    charIdx++;

    if (charIdx === currentPhrase.length) {
      // Jeda sebelum mulai hapus
      typeDelay = 1800;
      isDeleting = true;
    } else {
      typeDelay = 80 + Math.random() * 40; // Sedikit acak agar lebih natural
    }
  } else {
    // Hapus karakter satu per satu
    typedEl.textContent = currentPhrase.substring(0, charIdx - 1);
    charIdx--;

    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      typeDelay = 400;
    } else {
      typeDelay = 45;
    }
  }

  setTimeout(typeEffect, typeDelay);
}

// Mulai efek ketik setelah halaman load
window.addEventListener('load', () => {
  setTimeout(typeEffect, 800);
});


/* -------------------  6. HERO PARTICLES ---------------------- */
function createHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const particleCount = 45; // Ubah angka ini untuk lebih/kurang partikel

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('span');
    p.style.cssText = `
      position: absolute;
      width: ${Math.random() * 4 + 1}px;
      height: ${Math.random() * 4 + 1}px;
      background: rgba(255,255,255,${Math.random() * 0.4 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 8 + 6}s ease-in-out ${Math.random() * 5}s infinite alternate;
    `;
    container.appendChild(p);
  }

  // Inject keyframes untuk partikel
  const style = document.createElement('style');
  style.textContent = `
    @keyframes particleFloat {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0.5; }
      100% { transform: translateY(-40px) translateX(${Math.random() > 0.5 ? '' : '-'}20px) scale(1.5); opacity: 0.1; }
    }
  `;
  document.head.appendChild(style);
}

createHeroParticles();


/* ---------------------------- 7. SMOOTH SCROLL ------------------------ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    // Tutup navbar mobile jika terbuka
    const navMenu = document.getElementById('navMenu');
    if (navMenu && navMenu.classList.contains('show')) {
      const toggle = document.querySelector('.navbar-toggler');
      if (toggle) toggle.click();
    }

    // Scroll ke section dengan offset navbar
    const offset = 75;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ---------------------- 8. CONTACT FORM --------------------- */
function sendMessage() {
  const name    = document.getElementById('formName').value.trim();
  const email   = document.getElementById('formEmail').value.trim();
  const phone   = document.getElementById('formPhone').value.trim();
  const message = document.getElementById('formMessage').value.trim();
  const btn     = document.getElementById('btnSendMessage');
  const success = document.getElementById('formSuccess');

  // --- Validasi sederhana ---
  if (!name || !email || !message) {
    shakeElement(btn);
    alert('Mohon isi nama, email, dan pesan terlebih dahulu! ✉️');
    return;
  }

  // Validasi format email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    shakeElement(document.getElementById('formEmail'));
    alert('Format email tidak valid. Contoh: nama@gmail.com');
    return;
  }

  // --- Animasi loading tombol ---
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status"></span>Sending...';

  // Simulasi pengiriman (ganti dengan fetch ke backend jika ada)
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = '<i class="bi bi-check-circle-fill me-2"></i>Sent!';
    btn.style.background = 'linear-gradient(135deg,#059669,#10b981)';

    // Tampilkan pesan sukses
    success.classList.remove('d-none');

    // Reset form setelah 3 detik
    setTimeout(() => {
      document.getElementById('formName').value    = '';
      document.getElementById('formEmail').value   = '';
      document.getElementById('formPhone').value   = '';
      document.getElementById('formMessage').value = '';

      btn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Send Message';
      btn.style.background = '';
      success.classList.add('d-none');
    }, 3000);

  }, 1800);
}

/* Helper: efek guncang elemen jika validasi gagal */
function shakeElement(el) {
  el.style.animation = 'none';
  el.offsetHeight; // reflow
  el.style.animation = 'shake 0.4s ease';
  setTimeout(() => { el.style.animation = ''; }, 400);
}

// Inject keyframes shake
(function() {
  const s = document.createElement('style');
  s.textContent = `
    @keyframes shake {
      0%,100% { transform: translateX(0); }
      25%      { transform: translateX(-6px); }
      75%      { transform: translateX(6px); }
    }
  `;
  document.head.appendChild(s);
})();


/* ------------------------ 9. WORK CARD HOVER TILT -------------------------- */
document.querySelectorAll('.work-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect    = card.getBoundingClientRect();
    const xCenter = rect.left + rect.width  / 2;
    const yCenter = rect.top  + rect.height / 2;
    const rotateX = ((e.clientY - yCenter) / (rect.height / 2)) * -5;
    const rotateY = ((e.clientX - xCenter) / (rect.width  / 2)) *  5;

    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
  });
});


/* --------------- 10. COUNTER ANIMASI ----------- */
// Sudah ditangani oleh progress bar — tidak perlu counter terpisah


/* ---------------- 11. BACK TO TOP ------------------- */
(function createBackToTop() {
  const btn = document.createElement('button');
  btn.id    = 'backToTop';
  btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
  btn.setAttribute('aria-label', 'Back to top');
  btn.style.cssText = `
    position: fixed;
    top: 24px; right: 24px;
    width: 42px; height: 42px;
    background: linear-gradient(135deg, var(--primary, #2563eb), var(--accent, #06b6d4));
    color: #fff;
    border: none;
    border-radius: 50%;
    font-size: 1rem;
    cursor: pointer;
    box-shadow: 0 4px 18px rgba(37,99,235,0.4);
    display: flex; align-items: center; justify-content: center;
    opacity: 0; pointer-events: none;
    transition: opacity 0.3s ease, transform 0.3s ease;
    z-index: 999;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.style.opacity = '1';
      btn.style.pointerEvents = 'auto';
    } else {
      btn.style.opacity = '0';
      btn.style.pointerEvents = 'none';
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  btn.addEventListener('mouseover',  () => { btn.style.transform = 'scale(1.1)'; });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
})();