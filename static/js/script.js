/* =========================================
   MAISON — Ecommerce Homepage Scripts
   ========================================= */
'use strict';

/* ----------------------------------------
   CUSTOM CURSOR
---------------------------------------- */
const cursor = document.getElementById('cursor');
const follower = document.getElementById('follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

if (cursor) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    const el = document.getElementById('cursor-follower');
    if (el) {
      el.style.left = followerX + 'px';
      el.style.top = followerY + 'px';
    }
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    const el = document.getElementById('cursor-follower');
    if (el) el.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    const el = document.getElementById('cursor-follower');
    if (el) el.style.opacity = '1';
  });
}

/* ----------------------------------------
   STICKY NAV
---------------------------------------- */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}, { passive: true });

/* ----------------------------------------
   MOBILE MENU TOGGLE
---------------------------------------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

// Close on link click
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ----------------------------------------
   SCROLL REVEAL
---------------------------------------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ----------------------------------------
   WISHLIST TOGGLE
---------------------------------------- */
document.querySelectorAll('.product-card__wishlist').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    btn.classList.toggle('active');
    const isActive = btn.classList.contains('active');
    showToast(isActive ? '❤️ Added to wishlist' : 'Removed from wishlist');
  });
});

/* ----------------------------------------
   QUICK ADD
---------------------------------------- */
document.querySelectorAll('.product-card__quick-add').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const card = btn.closest('.product-card');
    const name = card.querySelector('.product-card__name')?.textContent || 'Item';
    animateCartCount();
    showToast(`🛍️ "${name}" added to cart`);
  });
});

/* ----------------------------------------
   CART COUNT ANIMATION
---------------------------------------- */
function animateCartCount() {
  const countEl = document.querySelector('.nav__cart-count');
  if (!countEl) return;
  const current = parseInt(countEl.textContent, 10) || 0;
  countEl.textContent = current + 1;
  countEl.style.transform = 'scale(1.4)';
  setTimeout(() => { countEl.style.transform = 'scale(1)'; }, 250);
}

/* ----------------------------------------
   COLOR DOT SELECTION
---------------------------------------- */
document.querySelectorAll('.product-card__colors').forEach(group => {
  group.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      group.querySelectorAll('.color-dot').forEach(d => d.style.borderColor = '');
      dot.style.borderColor = '#1a1916';
    });
  });
});

/* ----------------------------------------
   NEWSLETTER FORM
---------------------------------------- */
const newsletterForm = document.getElementById('newsletter-form');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('.newsletter__input');
    const email = input.value.trim();
    if (email) {
      showToast('✨ You\'re subscribed! Welcome to The Edit.');
      input.value = '';
    }
  });
}

/* ----------------------------------------
   TOAST NOTIFICATION
---------------------------------------- */
let toastTimeout;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

/* ----------------------------------------
   PARALLAX HERO
---------------------------------------- */
const heroImage = document.querySelector('.hero__image-frame img');
const heroShape1 = document.querySelector('.hero__bg-shape--1');
const heroShape2 = document.querySelector('.hero__bg-shape--2');

if (heroImage) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const rate = scrolled * 0.18;
    heroImage.style.transform = `translateY(${rate}px)`;
    if (heroShape1) heroShape1.style.transform = `translateY(${scrolled * 0.08}px)`;
    if (heroShape2) heroShape2.style.transform = `translateY(${-scrolled * 0.05}px)`;
  }, { passive: true });
}

/* ----------------------------------------
   CATEGORY CARD TILT
---------------------------------------- */
document.querySelectorAll('.category-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    card.style.transform = `perspective(600px) rotateX(${y}deg) rotateY(${x}deg) scale(1.02)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});

/* ----------------------------------------
   SMOOTH ANCHOR LINKS
---------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ----------------------------------------
   PRODUCT IMAGE PRELOAD
---------------------------------------- */
document.querySelectorAll('.product-card__img--hover').forEach(img => {
  const src = img.getAttribute('src');
  if (src) {
    const preload = new Image();
    preload.src = src;
  }
});

/* ----------------------------------------
   INIT LOG
---------------------------------------- */
console.log('%cMAISON — Storefront loaded ✦', 'font-family: Georgia, serif; font-size: 14px; color: #c17b5c;');