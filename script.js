document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. ODMIERZANIE CZASU (27 LISTOPADA 2026, 23:59:59)
    // ==========================================================================
    const deadline = new Date('November 27, 2026 23:59:59').getTime();

    const updateTimer = () => {
        const now = new Date().getTime();
        const gap = deadline - now;

        const dEl = document.getElementById('days');
        const hEl = document.getElementById('hours');
        const mEl = document.getElementById('minutes');
        const sEl = document.getElementById('seconds');

        if (!dEl) return;

        if (gap < 0) {
            dEl.innerText = '00';
            hEl.innerText = '00';
            mEl.innerText = '00';
            sEl.innerText = '00';
            return;
        }

        const second = 1000;
        const minute = second * 60;
        const hour = minute * 60;
        const day = hour * 24;

        const d = Math.floor(gap / day);
        const h = Math.floor((gap % day) / hour);
        const m = Math.floor((gap % hour) / minute);
        const s = Math.floor((gap % minute) / second);

        dEl.innerText = d < 10 ? '0' + d : d;
        hEl.innerText = h < 10 ? '0' + h : h;
        mEl.innerText = m < 10 ? '0' + m : m;
        sEl.innerText = s < 10 ? '0' + s : s;
    };

    setInterval(updateTimer, 1000);
    updateTimer();

    // ==========================================================================
    // 2. PŁYNNE PRZEWIJANIE DO KOTWIC
    // ==========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ==========================================================================
    // 3. AKORDEON (FAQ)
    // ==========================================================================
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        if (questionBtn) {
            questionBtn.addEventListener('click', () => {
                const isOpen = item.classList.contains('is-active') || item.classList.contains('active');
                faqItems.forEach(i => {
                    i.classList.remove('is-active', 'active');
                });
                if (!isOpen) {
                    item.classList.add('is-active');
                }
            });
        }
    });

    // ==========================================================================
    // 4. ZWIJANIE PAKIETÓW (PROGRAM SZKOLENIA)
    // ==========================================================================
    const programBoxes = document.querySelectorAll('.program-box');
    programBoxes.forEach(box => {
        const header = box.querySelector('.program-header');
        if (header) {
            header.addEventListener('click', () => {
                box.classList.toggle('is-active');
                box.classList.remove('active');
            });
        }
    });
    // --- 5. OBSŁUGA KROPEK SLIDERA NA MOBILE (3 PRZYPADKI) ---
    const casesTrack = document.getElementById('cases-track');
    const caseDots = document.querySelectorAll('#cases-dots .case-dot');

    if (casesTrack && caseDots.length > 0) {
        // Kliknięcie w kropkę na smartfonie
        caseDots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'), 10);
                const cards = casesTrack.querySelectorAll('.case-card');
                if (cards[index]) {
                    cards[index].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
                }
            });
        });

        // Dynamiczne podświetlenie kropki podczas machnięcia palcem
        casesTrack.addEventListener('scroll', () => {
            if (window.innerWidth >= 992) return; // Wyłączone na desktopie
            
            const cards = casesTrack.querySelectorAll('.case-card');
            const scrollLeft = casesTrack.scrollLeft;

            cards.forEach((card, index) => {
                const cardLeft = card.offsetLeft - casesTrack.offsetLeft;
                if (Math.abs(scrollLeft - cardLeft) < card.offsetWidth / 2) {
                    caseDots.forEach(d => d.classList.remove('is-active', 'active'));
                    if (caseDots[index]) {
                        caseDots[index].classList.add('is-active');
                    }
                }
            });
        }, { passive: true });
    }

    // --- 6. OBSŁUGA LIGHTBOXA ---
    const lightbox = document.getElementById('nicole-lightbox');
    const lightboxImg = document.getElementById('lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxBadge = document.querySelector('.lightbox-badge');
    const lightboxTitle = document.querySelector('.lightbox-title');
    const lightboxDesc = document.querySelector('.lightbox-desc');

    const zoomableImages = document.querySelectorAll('.case-media img');

    const closeLightbox = () => {
        if (lightbox) {
            lightbox.classList.remove('is-active', 'active');
            lightbox.setAttribute('aria-hidden', 'true');
            document.body.style.overflow = '';
        }
    };

    if (lightbox && lightboxImg) {
        zoomableImages.forEach(img => {
            img.addEventListener('click', () => {
                lightboxImg.src = img.src;

                const card = img.closest('.case-card');
                if (card) {
                    const badge = card.querySelector('.case-badge');
                    const title = card.querySelector('h4');
                    const desc = card.querySelector('p');

                    if (lightboxBadge) lightboxBadge.textContent = badge ? badge.textContent : '';
                    if (lightboxTitle) lightboxTitle.textContent = title ? title.textContent : '';
                    if (lightboxDesc) lightboxDesc.textContent = desc ? desc.textContent : '';
                }

                lightbox.classList.add('is-active');
                lightbox.setAttribute('aria-hidden', 'false');
                document.body.style.overflow = 'hidden';
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && (lightbox.classList.contains('is-active') || lightbox.classList.contains('active'))) {
                closeLightbox();
            }
        });
    }


    // --- 8. PARALAKSA PEREŁ W CENTRUM TABELI ---
    const pearls = document.querySelector('.parallax-pearls');
    const comparisonWrapper = document.querySelector('.comparison-wrapper');

    if (pearls && comparisonWrapper) {
        window.addEventListener('scroll', () => {
            const wrapperRect = comparisonWrapper.getBoundingClientRect();
            
            // Animacja aktywna, gdy tabela jest w polu widzenia
            if (wrapperRect.top < window.innerHeight && wrapperRect.bottom > 0) {
                // Punkt zerowy w momencie, gdy tabela mija środek ekranu
                const relativeY = wrapperRect.top - (window.innerHeight / 2);
                const offset = relativeY * 0.18; 
                
                // Zachowujemy wycentrowanie -50% i dodajemy przesunięcie scrolla
                pearls.style.transform = `translateY(calc(-50% + ${offset}px))`;
            }
        }, { passive: true });
    }

   // --- 10. GENEROWANIE KROPEK NA MOBILE I NAPRAWA STRZAŁEK DLA OPINII ---
   const reviewDotsContainer = document.getElementById('review-dots');
   const reviewTrack = document.querySelector('.nicole-slider-track'); 
   const prevBtn = document.querySelector('.slider-arrow-prev');
   const nextBtn = document.querySelector('.slider-arrow-next');

   if (reviewTrack) {
       // --- 10A. OBSŁUGA STRZAŁEK (DESKTOP) ---
       if (prevBtn && nextBtn) {
           prevBtn.addEventListener('click', () => {
               // Przesuwa slider w lewo o szerokość jednej karty (ok. 350px)
               reviewTrack.scrollBy({ left: -350, behavior: 'smooth' });
           });
           nextBtn.addEventListener('click', () => {
               // Przesuwa slider w prawo o szerokość jednej karty
               reviewTrack.scrollBy({ left: 350, behavior: 'smooth' });
           });
       }

       // --- 10B. OBSŁUGA KROPEK (MOBILE) ---
       if (reviewDotsContainer) {
           const cards = reviewTrack.querySelectorAll('.nicole-slider-item');
           
           cards.forEach((_, index) => {
               const dot = document.createElement('span');
               dot.classList.add('review-dot');
               if (index === 0) dot.classList.add('is-active');
               dot.dataset.index = index;
               reviewDotsContainer.appendChild(dot);
               
               dot.addEventListener('click', () => {
                   cards[index].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
               });
           });

           const dots = reviewDotsContainer.querySelectorAll('.review-dot');
           reviewTrack.addEventListener('scroll', () => {
               const scrollLeft = reviewTrack.scrollLeft;
               cards.forEach((card, index) => {
                   const cardLeft = card.offsetLeft - reviewTrack.offsetLeft;
                   if (Math.abs(scrollLeft - cardLeft) < card.offsetWidth / 2) {
                       dots.forEach(d => d.classList.remove('is-active', 'active'));
                       if (dots[index]) dots[index].classList.add('is-active');
                   }
               });
           }, { passive: true });
       }
   }

});