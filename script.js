/* ═══════════════════════════════════════════
   v4 — STICKY CARD • NAME TRANSITION • LIGHT MODE
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    // ───────────────────────────
    // MOSAIC GLASS BACKGROUND
    // ───────────────────────────
    const mc = document.getElementById('mosaicCanvas');
    if (mc) {
        const ctx = mc.getContext('2d');
        let shapes = [];
        function resizeCanvas() { mc.width = window.innerWidth; mc.height = window.innerHeight; }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        for (let i = 0; i < 18; i++) {
            shapes.push({
                x: Math.random() * mc.width,
                y: Math.random() * mc.height,
                w: 100 + Math.random() * 200,
                h: 100 + Math.random() * 200,
                r: Math.random() * Math.PI * 2,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                vr: (Math.random() - 0.5) * 0.002,
                alpha: 0.03 + Math.random() * 0.06,
                hue: 120 + Math.random() * 40
            });
        }

        function drawMosaic() {
            ctx.clearRect(0, 0, mc.width, mc.height);
            shapes.forEach(s => {
                s.x += s.vx; s.y += s.vy; s.r += s.vr;
                if (s.x < -300) s.x = mc.width + 300;
                if (s.x > mc.width + 300) s.x = -300;
                if (s.y < -300) s.y = mc.height + 300;
                if (s.y > mc.height + 300) s.y = -300;

                ctx.save();
                ctx.translate(s.x, s.y);
                ctx.rotate(s.r);
                ctx.beginPath();
                const rad = 20;
                ctx.roundRect(-s.w / 2, -s.h / 2, s.w, s.h, rad);
                ctx.fillStyle = `hsla(${s.hue}, 80%, 50%, ${s.alpha})`;
                ctx.fill();
                ctx.restore();
            });
            requestAnimationFrame(drawMosaic);
        }
        drawMosaic();
    }

    // ───────────────────────────
    // 10/10 SINGULAR HERO TEXT LOADER
    // ───────────────────────────
    const loader = document.getElementById('loader');
    const heroName = document.getElementById('heroName');
    const loaderText = document.getElementById('loaderText');
    const line1 = document.getElementById('nameLine1');
    const line2 = document.getElementById('nameLine2');

    if (loader && heroName && loaderText) {
        gsap.set(heroName, { autoAlpha: 0 });
        
        const nameToSolve = "AMRUTHA";
        loaderText.innerHTML = "";
        
        // Create span for each character
        const charSpans = nameToSolve.split("").map(char => {
            const span = document.createElement("span");
            span.textContent = "0";
            span.className = "loader-char solving";
            loaderText.appendChild(span);
            return span;
        });

        // Individually scramble and solve each character
        charSpans.forEach((span, index) => {
            let iterations = 0;
            const maxIterations = 15 + (index * 5); // Staggered solving
            
            const interval = setInterval(() => {
                span.textContent = Math.random() > 0.5 ? "1" : "0";
                iterations++;
                
                if (iterations >= maxIterations) {
                    clearInterval(interval);
                    span.textContent = nameToSolve[index];
                    span.classList.remove("solving");
                    
                    // If last character resolved, start the morph
                    if (index === charSpans.length - 1) {
                        startMorph();
                    }
                }
            }, 50);
        });

        function startMorph() {
            setTimeout(() => {
                loaderText.classList.add('resolved');

                // Measure targets
                gsap.set(heroName, { autoAlpha: 1 });
                gsap.set(line1, { autoAlpha: 0 }); // Hidden during glide
                gsap.set(line2, { autoAlpha: 0 }); // Hidden during glide
                
                const targetRect = line1.getBoundingClientRect();
                const startRect = loaderText.getBoundingClientRect();
                
                // Preparation for fixed-pos glide
                document.body.appendChild(loaderText);
                gsap.set(loaderText, {
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    x: startRect.left,
                    y: startRect.top,
                    margin: 0,
                    transformOrigin: 'top left',
                    zIndex: 99999
                });

                const scaleRatio = targetRect.width / startRect.width;

                const tl = gsap.timeline({
                    onComplete: () => {
                        loader.remove();
                        loaderText.remove();
                        gsap.set(line1, { autoAlpha: 1 }); // Snap to real layout
                        gsap.fromTo(line2, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" }); // Reveal MANEPALLI
                        runHeroAnim();
                    }
                });

                // Cinematic curtain lift
                tl.to(loader, { yPercent: -100, duration: 1.2, ease: "expo.inOut" }, 0.1);
                
                // The morph: "Sit" at home page location
                tl.to(loaderText, {
                    x: targetRect.left,
                    y: targetRect.top,
                    scale: scaleRatio,
                    duration: 1.2,
                    ease: "expo.inOut"
                }, 0);
            }, 600);
        }
    }

    // ───────────────────────────
    // THEME TOGGLE
    // ───────────────────────────
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // Check saved preference
        const saved = localStorage.getItem('theme');
        if (saved) document.documentElement.setAttribute('data-theme', saved);

        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
        });
    }

    // ───────────────────────────
    // CLOCK
    // ───────────────────────────
    function updateClock() {
        const now = new Date();
        const t = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
        document.querySelectorAll('#localTime, #menuTime').forEach(el => { if (el) el.textContent = t; });
    }
    updateClock();
    setInterval(updateClock, 30000);

    // ───────────────────────────
    // HEADER SCROLL STATE
    // ───────────────────────────
    const topHeader = document.getElementById('topHeader');
    window.addEventListener('scroll', () => {
        if (topHeader) topHeader.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    // ───────────────────────────
    // MENU
    // ───────────────────────────
    const menuToggle = document.getElementById('menuToggle');
    const menuOverlay = document.getElementById('menuOverlay');
    const menuIcon = document.querySelector('.menu-icon');
    const menuLabel = document.getElementById('menuLabel');

    function toggleMenu() {
        if (menuOverlay.classList.contains('active')) {
            menuOverlay.classList.remove('active');
            menuIcon.classList.remove('active');
            menuLabel.textContent = 'Menu';
            document.body.style.overflow = '';
        } else {
            menuOverlay.classList.add('active');
            menuIcon.classList.add('active');
            menuLabel.textContent = 'Close';
            document.body.style.overflow = 'hidden';
            gsap.fromTo('.menu-link', { opacity: 0, x: -30 }, {
                opacity: function (i, el) { return el.classList.contains('menu-link-cta') ? 1 : 0.25; },
                x: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out'
            });
        }
    }
    if (menuToggle) menuToggle.addEventListener('click', toggleMenu);
    document.querySelectorAll('.menu-link').forEach(link => {
        link.addEventListener('click', () => { if (menuOverlay.classList.contains('active')) toggleMenu(); });
    });

    // ───────────────────────────
    // HERO ANIMATION
    // ───────────────────────────
    function runHeroAnim() {
        // Animate hero name — the AMRUTHA from loader becomes the hero AMRUTHA
        if (heroName) {
            gsap.fromTo(heroName, { opacity: 0, scale: 0.85, y: 30 }, {
                opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power4.out'
            });
        }
        gsap.to('.anim-hero', {
            opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: 'power4.out', delay: 0.3
        });
    }

    // ───────────────────────────
    // FLOATING CARD TRAVEL (Hero -> About)
    // ───────────────────────────
    const floatingCard = document.getElementById('floatingCard');
    const heroSlot = document.getElementById('heroPhotoSlot');
    const aboutSlot = document.getElementById('aboutPhotoSlot');
    const wrapper = document.getElementById('cardTravelWrapper');

    if (floatingCard && heroSlot && aboutSlot && wrapper) {
        let travelSt;
        
        function initCardTravel() {
            if (travelSt) travelSt.kill();
            
            // clear inline styles to measure natural dimensions
            gsap.set(floatingCard, { clearProps: "all" });
            gsap.set(floatingCard.querySelector('.flip-card-inner'), { clearProps: "all" });

            const wRect = wrapper.getBoundingClientRect();
            const hRect = heroSlot.getBoundingClientRect();
            const aRect = aboutSlot.getBoundingClientRect();

            // Calculate relative offset within the relative wrapper
            const hTop = hRect.top - wRect.top;
            const hLeft = hRect.left - wRect.left;
            
            const aTop = aRect.top - wRect.top;
            const aLeft = aRect.left - wRect.left;

            // Set initial position specifically at the hero slot
            gsap.set(floatingCard, {
                top: hTop,
                left: hLeft,
                width: hRect.width,
                height: hRect.height
            });

            // Make the travel timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top top", // start when hero is at top of viewport
                    endTrigger: "#about",
                    end: "center center", // end when about is at center of viewport
                    scrub: 0.2 // Reduced from 1 to 0.2 for near-instant 120fps 1:1 scroll tracking
                }
            });

            // Animate x, y, and scale to reach the about slot
            // Optimization: Using scaleX/Y instead of width/height totally eliminates layout thrashing
            gsap.set(floatingCard, { transformOrigin: "top left" });
            
            tl.to(floatingCard, {
                x: aLeft - hLeft,
                y: aTop - hTop,
                scaleX: aRect.width / hRect.width,
                scaleY: aRect.height / hRect.height,
                ease: "power2.inOut"
            }, 0);

            // Animate rotateY 180 simultaneously
            // Optimization: Removed heavy boxShadow animation that was causing scroll frame drops
            tl.to(floatingCard.querySelector('.flip-card-inner'), {
                rotateY: 180,
                ease: "power2.inOut"
            }, 0);
            
            travelSt = tl.scrollTrigger;
        }

        // Intialize once ready
        setTimeout(initCardTravel, 100);

        // Re-initialize on resize for responsive robustness
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(initCardTravel, 250);
        });

        // Click to flip manually
        floatingCard.addEventListener('click', () => {
            const inner = floatingCard.querySelector('.flip-card-inner');
            const currentRot = gsap.getProperty(inner, "rotateY");
            gsap.to(inner, { rotateY: currentRot === 180 ? 0 : 180, duration: 0.6, ease: "power2.inOut" });
        });

        // 120fps Mouse Parallax Tracking
        const heroSection = document.getElementById('home');
        if (heroSection) {
            // Using GSAP quickTo for highly optimized 120fps updates
            const xTo = gsap.quickTo(floatingCard, "rotationY", {duration: 0.4, ease: "power3.out"});
            const yTo = gsap.quickTo(floatingCard, "rotationX", {duration: 0.4, ease: "power3.out"});
            
            heroSection.addEventListener("mousemove", (e) => {
                // Ignore if we scrolled past the hero section (improves performance)
                if (window.scrollY > window.innerHeight * 0.8) {
                    xTo(0); yTo(0);
                    return;
                }
                
                const rect = heroSection.getBoundingClientRect();
                // Get mouse position relative to the center of the hero section
                const relX = e.clientX - (rect.left + rect.width / 2);
                const relY = e.clientY - (rect.top + rect.height / 2);
                
                // Map position to a subtle -15deg to 15deg rotation
                // Width maps to rotationY (tilting left/right), Height maps to rotationX (tilting up/down inversed)
                const rotateY = (relX / (rect.width / 2)) * 18;
                const rotateX = -(relY / (rect.height / 2)) * 18;
                
                xTo(rotateY);
                yTo(rotateX);
            });

            heroSection.addEventListener("mouseleave", () => {
                xTo(0);
                yTo(0);
            });
        }
    }

    // ───────────────────────────
    // SCROLL REVEALS with data-anim (Emerging from bottom blur)
    // ───────────────────────────
    document.querySelectorAll('.gsap-r').forEach(el => {
        const anim = el.dataset.anim || 'fade-up';
        let from = { opacity: 0, y: 80, scale: 0.85 }; // Default now includes scale for text popups
        if (anim === 'slide-right') from = { opacity: 0, x: -60, scale: 0.95 };
        else if (anim === 'slide-left') from = { opacity: 0, x: 60, scale: 0.95 };
        else if (anim === 'scale-up') from = { opacity: 0, scale: 0.75, y: 40 };

        gsap.fromTo(el, from, {
            opacity: 1, x: 0, y: 0, scale: 1,
            duration: 0.8,
            ease: 'back.out(1.4)',
            scrollTrigger: {
                trigger: el,
                start: 'top 95%', // Starts deep inside the viewport-bottom-blur layer
                toggleActions: 'play reverse play reverse'
            }
        });
    });

    // GPA bars
    document.querySelectorAll('.gpa-fill').forEach(bar => {
        const w = bar.dataset.width;
        bar.style.setProperty('--w', w);
        ScrollTrigger.create({
            trigger: bar,
            start: 'top 90%',
            toggleActions: 'play reverse play reverse',
            onEnter: () => bar.classList.add('animate'),
            onLeaveBack: () => bar.classList.remove('animate')
        });
    });

    // ───────────────────────────
    // CERT SLIDER
    // ───────────────────────────
    // COVER FLOW CERTIFICATIONS
    // ───────────────────────────
    const certStack = document.getElementById('certStack');
    if (certStack) {
        const pages = Array.from(certStack.querySelectorAll('.cert-page'));
        const counter = document.getElementById('certCounter');
        const prev = document.getElementById('certPrev');
        const next = document.getElementById('certNext');
        let cur = 0;
        
        function updateCerts() {
            pages.forEach((p, idx) => {
                const diff = idx - cur;
                p.style.transition = 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
                p.style.pointerEvents = diff === 0 ? 'all' : 'none';
                
                if (diff === 0) {
                    p.style.transform = 'translateX(0) scale(1)';
                    p.style.zIndex = 10;
                    p.style.opacity = 1;
                    p.style.filter = 'blur(0px)';
                } else if (diff === 1 || diff === -1) {
                    p.style.transform = `translateX(${diff * 360}px) scale(0.85)`;
                    p.style.zIndex = 5;
                    p.style.opacity = 0.5;
                    p.style.filter = 'blur(4px)';
                } else {
                    p.style.transform = `translateX(${diff > 0 ? 800 : -800}px) scale(0.6)`;
                    p.style.zIndex = 1;
                    p.style.opacity = 0;
                    p.style.filter = 'blur(8px)';
                }
            });
            if (counter) counter.textContent = `${cur + 1} / ${pages.length}`;
            
            // disable buttons visually if at ends
            if(prev) prev.style.opacity = cur === 0 ? '0.3' : '1';
            if(next) next.style.opacity = cur === pages.length - 1 ? '0.3' : '1';
        }
        
        if (prev) prev.addEventListener('click', () => { if (cur > 0) { cur--; updateCerts(); } });
        if (next) next.addEventListener('click', () => { if (cur < pages.length - 1) { cur++; updateCerts(); } });
        
        updateCerts();
    }

    // ───────────────────────────
    // BOTTOM NAV ACTIVE STATE
    // ───────────────────────────
    const sections = ['home', 'about', 'education', 'skills', 'training', 'certifications', 'projects', 'contact'];
    const navLinks = document.querySelectorAll('.bn-link');
    sections.forEach(id => {
        const sec = document.getElementById(id);
        if (!sec) return;
        ScrollTrigger.create({
            trigger: sec,
            start: 'top 50%',
            end: 'bottom 50%',
            onToggle: self => {
                if (self.isActive) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    const active = document.querySelector(`.bn-link[data-section="${id}"]`);
                    if (active) active.classList.add('active');
                }
            }
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(a.getAttribute('href'));
            if (target) gsap.to(window, { duration: 1, scrollTo: { y: target, offsetY: 50 }, ease: 'power3.inOut' });
        });
    });
});
