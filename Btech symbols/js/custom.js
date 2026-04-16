document.addEventListener('DOMContentLoaded', () => {

    // --- 1. LOADER LOGIC ---
    // Hides the loading spinner once the page is ready
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => { 
                loader.style.display = 'none'; 
            }, 500);
        }, 1000);
    }

    // --- Background slider logic ---
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    if (slides.length > 0) {
        setInterval(() => {
            slides.forEach(slide => slide.classList.remove('active'));
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }

    // --- News sliders logic ---
    const newsSliders = document.querySelectorAll('.news-slider');
    newsSliders.forEach(slider => {
        const slides = slider.querySelectorAll('.news-slide');
        let currentIndex = 0;
        if (slides.length > 1) {
            setInterval(() => {
                slides.forEach(slide => slide.classList.remove('active'));
                currentIndex = (currentIndex + 1) % slides.length;
                slides[currentIndex].classList.add('active');
                // Update dots if present
                const dots = slider.querySelectorAll('.dot');
                if (dots.length > 0) {
                    dots.forEach(dot => dot.classList.remove('active'));
                    dots[currentIndex].classList.add('active');
                }
            }, 4000); // Slightly faster than hero
        }
    });

    // --- Lyric Synchronization ---
    const audio = document.getElementById('anthem-audio');
    const lyricLines = document.querySelectorAll('.lines p');

    if (audio) {
        audio.addEventListener('timeupdate', () => {
            const currentTime = audio.currentTime;
            lyricLines.forEach(line => {
                const start = parseFloat(line.getAttribute('data-start'));
                const end = parseFloat(line.getAttribute('data-end'));
                if (currentTime >= start && currentTime < end) {
                    line.classList.add('active');
                } else {
                    line.classList.remove('active');
                }
            });
        });
    }
    const hotspots = document.querySelectorAll('.hotspot');
    const symbolInfo = document.getElementById('symbol-info');
    const modal = document.getElementById('symbol-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalShortText = document.getElementById('modal-short-text');
    const modalFullText = document.getElementById('modal-full-text');
    const readMoreBtn = document.getElementById('read-more-btn');
    const closeModal = document.querySelector('.close-modal');

    const symbolData = {
        eagle: {
            title: "The Golden Eagles",
            short: "The two golden eagles represent strength, vigilance, and the protective spirit of the nation.",
            full: "The two golden eagles represent strength, vigilance, and the protective spirit of the nation. They symbolize Ghana's readiness to defend its sovereignty and freedom. Positioned as supporters on either side of the shield, these majestic birds embody the watchful guardianship over the nation's values and aspirations."
        },
        star: {
            title: "The Black Star",
            short: "The Black Star of Africa at the crest symbolizes African emancipation and unity.",
            full: "The Black Star of Africa at the crest symbolizes African emancipation and unity. It represents hope for a free and united Africa. This powerful symbol, placed above the shield, signifies the broader Pan-African vision and the struggle for liberation across the continent."
        },
        castle: {
            title: "Osu Castle",
            short: "The castle represents the seat of government and presidential power.",
            full: "The castle represents the seat of government and presidential power. Originally a Danish fort, it signifies the reclamation of Ghana's heritage. Located in the bottom-left quarter of the shield, Osu Castle stands as a testament to Ghana's journey from colonial rule to independent nationhood."
        },
        sword: {
            title: "The Ceremonial Sword",
            short: "The crossed sword and staff represent authority, justice, and traditional leadership.",
            full: "The crossed sword and staff represent authority, justice, and traditional leadership. The sword symbolizes bravery, while the staff represents wisdom. Together, they embody the fusion of traditional African governance with modern state authority in the top-right quarter of the shield."
        },
        cocoa: {
            title: "The Cocoa Tree",
            short: "The cocoa pod represents Ghana's agricultural wealth and economic foundation.",
            full: "The cocoa pod represents Ghana's agricultural wealth and economic foundation. Cocoa remains a key export, symbolizing prosperity and growth. Depicted in the bottom-right quarter, it highlights the vital role of agriculture in Ghana's economy and identity."
        }
    };

    if (hotspots.length > 0 && modal && modalTitle && modalShortText && modalFullText && readMoreBtn) {
        hotspots.forEach(hotspot => {
            hotspot.addEventListener('click', (e) => {
                e.preventDefault();
                const symbol = hotspot.getAttribute('data-symbol');
                const data = symbolData[symbol];
                if (data) {
                    if (symbolInfo) {
                        symbolInfo.innerHTML = `<h4>${data.title}</h4><p>${data.short}</p>`;
                    }
                    modalTitle.textContent = data.title;
                    modalShortText.textContent = data.short;
                    modalFullText.textContent = data.full;
                    modalFullText.style.display = 'none';
                    readMoreBtn.textContent = 'Read More';
                    modal.style.display = 'block';
                }
            });
        });

        readMoreBtn.addEventListener('click', () => {
            if (modalFullText.style.display === 'none') {
                modalFullText.style.display = 'block';
                readMoreBtn.textContent = 'Read Less';
            } else {
                modalFullText.style.display = 'none';
                readMoreBtn.textContent = 'Read More';
            }
        });

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
    const rotaryStage = document.querySelector('.rotary-stage');
    if (rotaryStage) {
        const items = rotaryStage.querySelectorAll('.rotary-item');
        const nextBtn = document.querySelector('.rotary-btn.next');
        const prevBtn = document.querySelector('.rotary-btn.prev');
        let currentIndex = 0;

        function updateRotary() {
            items.forEach((item) => {
                item.classList.remove('active', 'prev-item', 'next-item');
            });

            const total = items.length;
            const prevIndex = (currentIndex - 1 + total) % total;
            const nextIndex = (currentIndex + 1) % total;

            items[currentIndex].classList.add('active');
            items[prevIndex].classList.add('prev-item');
            items[nextIndex].classList.add('next-item');
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % items.length;
                updateRotary();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + items.length) % items.length;
                updateRotary();
            });
        }

        // Automatic sliding
        setInterval(() => {
            currentIndex = (currentIndex + 1) % items.length;
            updateRotary();
        }, 6000);

        // Initialize
        updateRotary();
    }
    // Opens the pop-up boxes when a "Read More" button is clicked
    const modalTriggers = document.querySelectorAll('.read-more-trigger');
    const closeBtns = document.querySelectorAll('.close-modal');

    modalTriggers.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.style.display = "block";
                // Prevent body scrolling when modal is open
                document.body.style.overflow = "hidden";
            }
        });
    });

    // Closes the modal when clicking the 'X'
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            modal.style.display = "none";
            // Restore body scrolling
            document.body.style.overflow = "auto";
        });
    });

    // Closes the modal if user clicks anywhere outside the white box
    window.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });

});


// --- Header Image Flip Logic ---
const rotaryCards = document.querySelectorAll('.rotary-item .card-inner');

rotaryCards.forEach(card => {
    card.addEventListener('click', function(e) {
        // This makes the top images flip
        this.classList.toggle('flipped');
    });
});












document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    
    // Change Navbar style on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('nav-scrolled');
        } else {
            navbar.classList.remove('nav-scrolled');
        }
    });

    // Mobile Menu Toggle logic
    const menu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menu && navLinks) {
        menu.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
            menu.classList.toggle('is-active');
        });
    }
});























document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('anthem-audio');
    const playBtn = document.getElementById('audio-toggle');
    const visualizer = document.querySelector('.audio-visualizer');

    if (playBtn && audio) {
        playBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                playBtn.textContent = "Pause Anthem";
                visualizer.classList.add('playing');
            } else {
                audio.pause();
                playBtn.textContent = "Play Anthem";
                visualizer.classList.remove('playing');
            }
        });
    }

    // Optional: Stop music when user scrolls out of lyric section
    const lyricSection = document.getElementById('lyrics');
    window.addEventListener('scroll', () => {
        const rect = lyricSection.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) {
            audio.pause();
            playBtn.textContent = "Play Anthem";
            visualizer.classList.remove('playing');
        }
    });
});















document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Toggle classes for the menu and the button animation
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-item').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});
