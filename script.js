/**
 * Wrap God PPF - Optimized Performance & Premium Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Header Logic
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }
    });

    // 2. Navigation & Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                if (navLinks) navLinks.classList.remove('active');
                if (hamburger) hamburger.classList.remove('toggle');

                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. GSAP Repeated Animations
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Stagger (On load)
        const heroTl = gsap.timeline();
        heroTl.from(".hero h1", { opacity: 0, y: 50, duration: 1, ease: "power3.out" })
              .from(".hero p", { opacity: 0, y: 30, duration: 1, ease: "power3.out" }, "-=0.6")
              .from(".hero-btns", { opacity: 0, y: 20, duration: 1, ease: "power3.out" }, "-=0.6");

        // Universal Scroll Reveal (Repeatable)
        const revealElements = document.querySelectorAll(".fade-in, .slide-in-left, .slide-in-right");
        revealElements.forEach(el => {
            gsap.to(el, {
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play reverse play reverse",
                },
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.8,
                ease: "power2.out"
            });
        });
    }

    // 4. Modal Logic (Product Series)
    const seriesData = {
        aura: { title: "AURA Series", vibe: "The foundational energy...", desc: "Step into premium protection without compromise. 6.5 MIL TPU barrier...", specs: "6.5 MIL", warranty: "5-Year", finish: "High-Gloss/Matte", adhesive: "Ashland Glue" },
        centurion: { title: "CENTURION Series", vibe: "The armored defender...", desc: "7.5 MIL TPU construction for the daily driver who demands more.", specs: "7.5 MIL", warranty: "8-Year", finish: "High-Gloss/Matte", adhesive: "Ashland Glue" },
        demigod: { title: "DEMIGOD Series", vibe: "The elite layer of strength...", desc: "8.5 MIL thickness built to dominate the elements for a decade.", specs: "8.5 MIL", warranty: "10-Year", finish: "High-Gloss/Matte", adhesive: "Ashland Glue" },
        immortal: { title: "IMMORTAL Series", vibe: "The ultimate everlasting armor...", desc: "Flagship 9.5 MIL ultra-thick TPU. The pinnacle of technology.", specs: "9.5 MIL", warranty: "Lifetime", finish: "High-Gloss/Matte", adhesive: "Ashland Glue" }
    };

    const modal = document.getElementById('series-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');

    document.querySelectorAll('.learn-more').forEach(btn => {
        btn.addEventListener('click', () => {
            const seriesKey = btn.closest('.service-card').getAttribute('data-series');
            const data = seriesData[seriesKey];
            if (data && modalBody) {
                modalBody.innerHTML = `
                    <span class="modal-vibe">${data.vibe}</span>
                    <h2 class="section-title">${data.title}</h2>
                    <p class="modal-description">${data.desc}</p>
                    <div class="modal-highlights">
                        <div class="highlight-item"><i class="fas fa-layer-group"></i><strong>Thickness</strong><p>${data.specs}</p></div>
                        <div class="highlight-item"><i class="fas fa-shield-alt"></i><strong>Warranty</strong><p>${data.warranty}</p></div>
                        <div class="highlight-item"><i class="fas fa-palette"></i><strong>Finishes</strong><p>${data.finish}</p></div>
                        <div class="highlight-item"><i class="fas fa-tint"></i><strong>Adhesive</strong><p>${data.adhesive}</p></div>
                    </div>
                    <div class="modal-footer"><a href="contact.html" class="btn btn-primary">Book Now</a></div>
                `;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // 5. Contact Form Logic
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerText;
            
            submitBtn.innerText = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Sent! Our experts will contact you shortly.');
                contactForm.reset();
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
            }, 1000);
        });
    }

    // 6. 3D Tilt Micro-interaction
    const tiltCards = document.querySelectorAll('[data-tilt]');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = card.getBoundingClientRect();
            const x = (e.clientX - left) / width;
            const y = (e.clientY - top) / height;
            
            const rotateX = (y - 0.5) * 15; // 15 degrees max tilt
            const rotateY = (x - 0.5) * -15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            card.style.transition = 'none'; // Instant response on move
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease-out'; // Smooth return
        });
    });
});
