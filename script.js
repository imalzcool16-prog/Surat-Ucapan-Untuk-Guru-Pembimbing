/**
 * script.js — Web Ucapan Terima Kasih
 * =====================================================
 * Berisi:
 *  1. Sparkle generator (hero section)
 *  2. IntersectionObserver untuk scroll reveal
 *  3. Parallax sangat tipis pada hero
 *  4. Lazy load image fallback
 * =====================================================
 */

/* -------------------------------------------------------
   1. SPARKLE GENERATOR
   Membuat titik-titik kecil melayang di hero section.
   Ubah SPARKLE_COUNT untuk menambah/kurangi jumlah.
------------------------------------------------------- */
(function initSparkles() {
  const container = document.querySelector('.hero__sparkles');
  if (!container) return;

  const SPARKLE_COUNT = 28; // Jumlah sparkle — ubah sesuai selera

  for (let i = 0; i < SPARKLE_COUNT; i++) {
    const sparkle = document.createElement('span');
    sparkle.classList.add('sparkle');

    // Posisi acak dalam container
    const left = Math.random() * 100;   // persen
    const top  = Math.random() * 100;

    // Ukuran bervariasi: 2-4px untuk efek lebih natural
    const size = (Math.random() * 2 + 2).toFixed(1) + 'px';

    // Durasi dan delay animasi acak agar tidak sinkron
    const dur = (Math.random() * 4 + 3).toFixed(2) + 's'; // 3-7s
    const del = (Math.random() * 5).toFixed(2) + 's';       // 0-5s

    // Beberapa sparkle sedikit lebih besar (bintang)
    const isLarger = Math.random() > 0.75;
    const finalSize = isLarger ? (parseFloat(size) * 1.8).toFixed(1) + 'px' : size;

    Object.assign(sparkle.style, {
      left:    left + '%',
      top:     top + '%',
      width:   finalSize,
      height:  finalSize,
      '--dur': dur,
      '--del': del,
    });

    container.appendChild(sparkle);
  }
})();


/* -------------------------------------------------------
   2. SCROLL REVEAL — IntersectionObserver
   Mengamati semua elemen .reveal-item dan menambah
   class .is-visible saat masuk viewport.
   Ubah threshold untuk mengontrol kapan animasi trigger.
------------------------------------------------------- */
(function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  if (!items.length) return;

  const observerOptions = {
    root:       null,           // viewport
    rootMargin: '0px 0px -60px 0px', // trigger 60px sebelum masuk penuh
    threshold:  0.12,           // 12% elemen harus terlihat
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        // Berhenti mengamati setelah visible agar tidak toggle kembali
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  items.forEach((item) => observer.observe(item));
})();


/* -------------------------------------------------------
   3. PARALLAX HERO — sangat tipis agar tidak mual
   Hanya aktif di layar yang cukup besar (≥640px)
   dan hanya menggeser konten vertikal max 20px.
   Nonaktifkan dengan menghapus blok ini jika tidak perlu.
------------------------------------------------------- */
(function initParallax() {
  const heroContent = document.querySelector('.hero__content');
  const heroLeaves  = document.querySelector('.hero__leaves');
  if (!heroContent) return;

  // Matikan di mobile untuk performa & kenyamanan
  const mq = window.matchMedia('(min-width: 640px)');
  if (!mq.matches) return;

  let ticking = false;

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;

        // Konten bergerak ke atas lebih lambat (faktor 0.25)
        if (heroContent) {
          heroContent.style.transform = `translateY(${scrollY * 0.25}px)`;
        }

        // Daun bergerak berlawanan arah sedikit
        if (heroLeaves) {
          heroLeaves.style.transform = `translateY(${scrollY * -0.08}px)`;
        }

        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();


/* -------------------------------------------------------
   4. LAZY LOAD IMAGE FALLBACK
   Browser modern sudah support loading="lazy" native.
   Script ini hanya sebagai fallback untuk browser lama
   yang tidak mendukung atribut loading="lazy".
------------------------------------------------------- */
(function initLazyLoad() {
  // Jika browser sudah support native lazy load, skip
  if ('loading' in HTMLImageElement.prototype) return;

  // Fallback: IntersectionObserver untuk gambar
  const images = document.querySelectorAll('img[loading="lazy"]');
  if (!images.length) return;

  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        // Pindahkan data-src ke src jika menggunakan pola data-src
        if (img.dataset.src) {
          img.src = img.dataset.src;
        }
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: '200px' }); // Preload 200px sebelum masuk viewport

  images.forEach((img) => imgObserver.observe(img));
})();


/* -------------------------------------------------------
   5. SMOOTH ANCHOR SCROLLING
   Override default anchor behavior dengan smooth scroll
   yang konsisten di semua browser.
------------------------------------------------------- */
(function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();


/* -------------------------------------------------------
   6. HERO SCROLL INDICATOR — sembunyikan setelah scroll
   Memberikan UX yang lebih bersih.
------------------------------------------------------- */
(function initScrollIndicatorHide() {
  const scrollIndicator = document.querySelector('.hero__scroll');
  if (!scrollIndicator) return;

  let hidden = false;

  window.addEventListener('scroll', () => {
    if (!hidden && window.scrollY > 80) {
      scrollIndicator.style.transition = 'opacity 0.5s ease';
      scrollIndicator.style.opacity   = '0';
      scrollIndicator.style.pointerEvents = 'none';
      hidden = true;
    } else if (hidden && window.scrollY <= 10) {
      // Muncul kembali jika kembali ke atas
      scrollIndicator.style.opacity = '1';
      scrollIndicator.style.pointerEvents = '';
      hidden = false;
    }
  }, { passive: true });
})();
