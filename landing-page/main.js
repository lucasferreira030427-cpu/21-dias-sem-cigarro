document.addEventListener("DOMContentLoaded", () => {
    // Definir ano no footer
    document.getElementById("year").textContent = new Date().getFullYear();

    // GSAP & ScrollTrigger Setup
    gsap.registerPlugin(ScrollTrigger);

    // 1. Progress Bar
    gsap.to(".progress-bar", {
        width: "100%",
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3
        }
    });

    // 2. Header Sticky (hide on scroll down, show on scroll up)
    let lastScrollY = window.scrollY;
    const header = document.querySelector(".header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
            header.classList.add("hidden");
        } else {
            header.classList.remove("hidden");
        }
        lastScrollY = window.scrollY;
    });

    // 3. Mobile Sticky CTA (Show after 50% scroll)
    const mobileCta = document.querySelector(".mobile-sticky-cta");
    if (mobileCta) {
        ScrollTrigger.create({
            trigger: "body",
            start: "50% top",
            end: "bottom bottom",
            onEnter: () => mobileCta.classList.add("visible"),
            onLeaveBack: () => mobileCta.classList.remove("visible")
        });
    }

    // 4. Hero Animations
    const heroTl = gsap.timeline();
    heroTl.from(".hero .headline", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" })
          .from(".hero .subheadline", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.4")
          .from(".mockup-container", { scale: 0.9, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.2")
          .from(".hero .cta-btn", { y: 20, opacity: 0, duration: 0.5 }, "-=0.4")
          .from(".social-proof-counter", { opacity: 0, duration: 0.5 }, "-=0.2");

    // 5. Contador Dinâmico (Social Proof)
    const counterElement = document.getElementById("counter");
    let currentCount = 1000;
    const targetCount = 1247;
    
    const updateCounter = setInterval(() => {
        if (currentCount < targetCount) {
            currentCount += Math.floor(Math.random() * 5) + 1;
            if (currentCount > targetCount) currentCount = targetCount;
            counterElement.textContent = currentCount;
        } else {
            clearInterval(updateCounter);
        }
    }, 50);

    // 6. Seção de Dor (Pattern Interrupt)
    gsap.utils.toArray(".pain-item").forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
            },
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            delay: i * 0.15
        });
    });

    gsap.to(".separator-line", {
        scrollTrigger: {
            trigger: ".separator-line",
            start: "top 80%",
        },
        width: "100%",
        duration: 1,
        ease: "power3.inOut"
    });

    gsap.to(".transition-text", {
        scrollTrigger: {
            trigger: ".transition-text",
            start: "top 85%",
        },
        opacity: 1,
        duration: 1,
        delay: 0.3
    });

    // 7. Seção do Método (Timeline)
    gsap.to(".timeline-progress-fill", {
        scrollTrigger: {
            trigger: ".timeline",
            start: "top center",
            end: "bottom center",
            scrub: true
        },
        height: "100%",
        ease: "none"
    });

    gsap.utils.toArray(".timeline-item").forEach((item, i) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 75%",
            },
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.5)"
        });
    });

    // 8. Seção de Benefícios (Stagger)
    gsap.to(".benefit-card", {
        scrollTrigger: {
            trigger: ".benefits-grid",
            start: "top 80%",
        },
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out"
    });

    // 9. Seção de Preços
    gsap.from(".pricing-card", {
        scrollTrigger: {
            trigger: ".pricing-cards",
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // 10. Prova Social (WhatsApp messages)
    gsap.utils.toArray(".wa-message").forEach((msg, i) => {
        gsap.to(msg, {
            scrollTrigger: {
                trigger: ".whatsapp-chat",
                start: "top 75%",
            },
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: i * 0.8, // Delay simulando digitação
            ease: "back.out(1.2)"
        });
    });

    // 11. FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const isActive = header.classList.contains('active');
            
            // Fechar todos
            document.querySelectorAll('.accordion-header').forEach(h => {
                h.classList.remove('active');
                h.nextElementSibling.style.maxHeight = null;
            });
            
            // Abrir atual se não estava ativo
            if (!isActive) {
                header.classList.add('active');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // 12. Countdown Timer com LocalStorage
    const countDownDateKey = "countdown_expiry";
    let countDownDate = localStorage.getItem(countDownDateKey);

    if (!countDownDate) {
        // Define 24h a partir de agora
        countDownDate = new Date().getTime() + (24 * 60 * 60 * 1000);
        localStorage.setItem(countDownDateKey, countDownDate);
    } else {
        countDownDate = parseInt(countDownDate);
    }

    const timerInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance < 0) {
            // Se expirou, reseta para mais 24h (evergreen funnel behavior)
            countDownDate = new Date().getTime() + (24 * 60 * 60 * 1000);
            localStorage.setItem(countDownDateKey, countDownDate);
        }

        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("hours").textContent = hours.toString().padStart(2, '0');
        document.getElementById("minutes").textContent = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").textContent = seconds.toString().padStart(2, '0');
    }, 1000);

    // 13. Cursor Customizado (Desktop)
    if (window.matchMedia("(min-width: 769px)").matches) {
        const cursor = document.querySelector('.cursor');
        
        document.addEventListener('mousemove', e => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Efeito de hover nos links e botões
        const interactives = document.querySelectorAll('a, button');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '40px';
                cursor.style.height = '40px';
                cursor.style.backgroundColor = 'rgba(192, 57, 43, 0.2)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.width = '20px';
                cursor.style.height = '20px';
                cursor.style.backgroundColor = 'transparent';
            });
        });
    }
});
