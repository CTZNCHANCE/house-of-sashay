/* ═══════════════════════════════════════════════════════
   HOUSE OF SASHAY — Main Entry
   "If Caravaggio had a camera, LaChapelle had a time machine,
    and the Ballroom had a cathedral — that's where we live."
   ═══════════════════════════════════════════════════════ */

import { ROOMS } from './rooms.js';
import { RoomNav } from './room-nav.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ─── App State ─── */
const state = {
  introComplete: false,
  roomNav: null,
};

/* ─── Init ─── */
document.addEventListener('DOMContentLoaded', () => {
  renderRoomsOverview();
  renderRoomSections();
  state.roomNav = new RoomNav();
  setupScrollReveals();
  playIntro();
});

/* ═══════════════════════════════════════════════════════
   INTRO: "Entering the House"
   ═══════════════════════════════════════════════════════ */
function playIntro() {
  const overlay = document.getElementById('intro-overlay');
  if (!overlay) return;

  const tl = gsap.timeline({
    onComplete: () => {
      overlay.classList.add('is-hidden');
      state.introComplete = true;
      animateHeroContent();
      state.roomNav.observeRooms();
    }
  });

  // Phase 1: Let the brand text display (already CSS animated)
  tl.to({}, { duration: 2.5 });

  // Phase 2: Fade content
  tl.to(overlay.querySelector('.intro-overlay__content'), {
    opacity: 0,
    y: -20,
    duration: 0.6,
    ease: 'power2.in',
  });

  // Phase 3: Doors open outward
  tl.to(overlay.querySelector('.intro-overlay__door--left'), {
    x: '-100%',
    duration: 1.2,
    ease: 'power4.inOut',
  }, '-=0.3');

  tl.to(overlay.querySelector('.intro-overlay__door--right'), {
    x: '100%',
    duration: 1.2,
    ease: 'power4.inOut',
  }, '<');

  // Phase 4: Overlay fades entirely
  tl.to(overlay, {
    opacity: 0,
    duration: 0.4,
    ease: 'power2.out',
  });
}

/* ═══════════════════════════════════════════════════════
   HERO CONTENT ANIMATION
   ═══════════════════════════════════════════════════════ */
function animateHeroContent() {
  const tl = gsap.timeline();

  tl.from('.hero__title-line--house', {
    opacity: 0,
    y: 30,
    letterSpacing: '0.5em',
    duration: 1,
    ease: 'power3.out',
  });

  tl.from('.hero__title-line--sashay', {
    opacity: 0,
    y: 40,
    scale: 0.9,
    duration: 1.2,
    ease: 'power3.out',
  }, '-=0.5');

  tl.from('.hero__tagline', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power2.out',
  }, '-=0.5');

  tl.from('.hero__rule', {
    scaleX: 0,
    duration: 0.8,
    ease: 'power2.inOut',
  }, '-=0.3');

  tl.from('.hero__statement', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power2.out',
  }, '-=0.3');

  tl.from('.hero__cta', {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: 'power2.out',
  }, '-=0.3');

  tl.from('.hero__scroll-hint', {
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
  }, '-=0.2');

  // Parallax on hero background
  gsap.to('.hero__painting', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    }
  });

  // Fade scroll hint on scroll
  gsap.to('.hero__scroll-hint', {
    opacity: 0,
    scrollTrigger: {
      trigger: '.hero',
      start: '20% top',
      end: '40% top',
      scrub: true,
    }
  });
}

/* ═══════════════════════════════════════════════════════
   ROOMS OVERVIEW GRID
   ═══════════════════════════════════════════════════════ */
function renderRoomsOverview() {
  const grid = document.getElementById('rooms-grid');
  if (!grid) return;

  grid.innerHTML = ROOMS.map(room => `
    <a href="#${room.id}" class="room-card reveal" data-room="${room.id}">
      <div class="room-card__image-wrap">
        <div class="room-card__image room-card__painting" style="
          background: linear-gradient(
            135deg,
            ${hexToRGBA(room.colorAccent, 0.15)} 0%,
            var(--bg-brownstone-deep) 40%,
            var(--bg-pitch-black) 100%
          );
        ">
          <div class="room-card__numeral-large">${room.numeral}</div>
        </div>
      </div>
      <div class="room-card__content">
        <span class="room-card__numeral">${room.numeral}</span>
        <h3 class="room-card__title">${room.name}</h3>
        <p class="room-card__desc">${room.theme}</p>
      </div>
    </a>
  `).join('');

  // Smooth scroll for room cards
  grid.querySelectorAll('.room-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById(card.dataset.room);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ═══════════════════════════════════════════════════════
   ROOM SECTIONS
   ═══════════════════════════════════════════════════════ */
function renderRoomSections() {
  const container = document.getElementById('room-sections');
  if (!container) return;

  container.innerHTML = ROOMS.map(room => `
    <div class="room-divider"></div>
    <section id="${room.id}" class="room ${room.cssClass}">
      <div class="room__bg-layer parallax-bg">
        ${room.image ? `
          <img src="${room.image}" alt="" class="room__painting-img" />
        ` : ''}
        <div class="room__painting" style="
          background: radial-gradient(
            ellipse at 40% 40%,
            ${hexToRGBA(room.colorAccent, 0.12)} 0%,
            transparent 50%
          ),
          radial-gradient(
            ellipse at 70% 70%,
            ${hexToRGBA(room.colorAccent, 0.06)} 0%,
            transparent 50%
          ),
          var(--bg-pitch-black);
        "></div>
      </div>

      <div class="room__content">
        <span class="room__numeral font-mono ls-ultra text-gold reveal">${room.numeral}</span>
        <h2 class="room__title reveal">${room.name}</h2>
        <p class="room__subtitle reveal reveal-delay-1">${room.tagline}</p>
        <p class="room__description reveal reveal-delay-2">${room.description}</p>

        <div class="room__cards">
          ${room.sampleContent.map((item, i) => renderContentCard(item, i)).join('')}
        </div>

        <div class="room__footer reveal reveal-delay-3" style="margin-top: var(--space-2xl);">
          <a href="#" class="btn" style="border-color: ${room.colorAccent}; color: ${room.colorAccent};">
            Explore ${room.name} →
          </a>
        </div>
      </div>
    </section>
  `).join('');
}

function renderContentCard(item, index) {
  const delayClass = `reveal-delay-${Math.min(index + 1, 4)}`;
  const badgeClass = getBadgeClass(item.tag);

  if (item.type === 'product') {
    return `
      <div class="product-card reveal ${delayClass}">
        <div class="product-card__image-wrap">
          <div class="product-card__image" style="
            background: radial-gradient(
              ellipse at center,
              rgba(200, 149, 108, 0.08) 0%,
              var(--bg-pitch-black) 100%
            );
            display: flex;
            align-items: center;
            justify-content: center;
          ">
            <span style="font-size: 48px; opacity: 0.3;">✦</span>
          </div>
        </div>
        <div class="product-card__body">
          <span class="badge ${badgeClass}">${item.tag}</span>
          <h4 class="product-card__name">${item.title}</h4>
          <p class="product-card__brand">${item.brand}</p>
        </div>
      </div>
    `;
  }

  return `
    <div class="content-card reveal ${delayClass}">
      <span class="content-card__tag">${item.tag}</span>
      <h4 class="content-card__title">${item.title}</h4>
      ${item.excerpt ? `<p class="content-card__excerpt">${item.excerpt}</p>` : ''}
    </div>
  `;
}

function getBadgeClass(tag) {
  const map = {
    'HOS APPROVED': 'badge--hos-approved',
    'ORGANIC': 'badge--organic',
    'CHEMICAL-FREE': 'badge--chemical-free',
    'BIODEGRADABLE': 'badge--organic',
    'BABY SAFE': 'badge--baby-safe',
    'MOM SAFE': 'badge--baby-safe',
  };
  return map[tag] || 'badge--hos-approved';
}

/* ═══════════════════════════════════════════════════════
   SCROLL-TRIGGERED ANIMATIONS
   ═══════════════════════════════════════════════════════ */
function setupScrollReveals() {
  // Reveal elements on scroll
  ScrollTrigger.batch('.reveal', {
    onEnter: (elements) => {
      gsap.to(elements, {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        overwrite: true,
      });
    },
    onLeaveBack: (elements) => {
      gsap.to(elements, {
        opacity: 0,
        y: 30,
        stagger: 0.05,
        duration: 0.4,
        overwrite: true,
      });
    },
    start: 'top 85%',
  });

  // Parallax on room backgrounds
  document.querySelectorAll('.room').forEach(room => {
    const bg = room.querySelector('.room__painting');
    if (bg) {
      gsap.to(bg, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: room,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        }
      });
    }
  });

  // Rooms overview header animation
  gsap.from('.rooms-overview__header', {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.rooms-overview',
      start: 'top 70%',
    }
  });

  // Room titles - dramatic entrance
  document.querySelectorAll('.room__title').forEach(title => {
    gsap.from(title, {
      opacity: 0,
      x: -60,
      duration: 1.2,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: title,
        start: 'top 80%',
      }
    });
  });

  // Pull quote
  gsap.from('.pull-quote', {
    opacity: 0,
    y: 40,
    duration: 1.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.pull-quote',
      start: 'top 80%',
    }
  });
}

/* ═══════════════════════════════════════════════════════
   UTILITIES
   ═══════════════════════════════════════════════════════ */
function hexToRGBA(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
