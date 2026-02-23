/* ═══════════════════════════════════════════════════════
   HOUSE OF SASHAY — Room Navigation
   Left-side persistent navigation with Roman numerals
   ═══════════════════════════════════════════════════════ */

import { ROOMS } from './rooms.js';

export class RoomNav {
    constructor() {
        this.nav = document.getElementById('room-nav');
        this.navList = document.getElementById('room-nav-list');
        this.toggle = document.getElementById('nav-toggle');
        this.footerLinks = document.getElementById('footer-room-links');
        this.activeRoom = null;
        this.observers = [];

        this.init();
    }

    init() {
        this.renderNavItems();
        this.renderFooterLinks();
        this.setupToggle();
        this.setupScrollTracking();
        this.setupHoverExpand();
    }

    renderNavItems() {
        this.navList.innerHTML = ROOMS.map(room => `
      <li class="room-nav__item">
        <a href="#${room.id}" 
           class="room-nav__link" 
           data-room="${room.id}"
           title="${room.name}">
          <span class="room-nav__numeral">${room.numeral}</span>
          <span class="room-nav__name">${room.name}</span>
        </a>
      </li>
    `).join('');

        // Add click handlers with smooth scroll
        this.navList.querySelectorAll('.room-nav__link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').slice(1);
                const target = document.getElementById(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    }

    renderFooterLinks() {
        if (!this.footerLinks) return;
        this.footerLinks.innerHTML = ROOMS.map(room => `
      <li><a href="#${room.id}">${room.name}</a></li>
    `).join('');
    }

    setupToggle() {
        if (!this.toggle) return;
        this.toggle.addEventListener('click', () => {
            this.nav.classList.toggle('is-expanded');
        });
    }

    setupHoverExpand() {
        this.nav.addEventListener('mouseenter', () => {
            this.nav.classList.add('is-expanded');
        });

        this.nav.addEventListener('mouseleave', () => {
            this.nav.classList.remove('is-expanded');
        });
    }

    setupScrollTracking() {
        const options = {
            root: null,
            rootMargin: '-30% 0px -30% 0px',
            threshold: 0,
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.setActiveRoom(entry.target.id);
                }
            });
        }, options);

        // Observe rooms as they appear in the DOM
        // We need to re-observe after rooms are rendered
        this.observer = observer;
    }

    observeRooms() {
        ROOMS.forEach(room => {
            const el = document.getElementById(room.id);
            if (el) {
                this.observer.observe(el);
            }
        });
    }

    setActiveRoom(roomId) {
        if (this.activeRoom === roomId) return;
        this.activeRoom = roomId;

        this.navList.querySelectorAll('.room-nav__link').forEach(link => {
            link.classList.toggle('is-active', link.dataset.room === roomId);
        });
    }
}
