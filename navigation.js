
/* =====================================================
   QUEST 2026 — ADVANCED INTERACTIVE JAVASCRIPT
   Replace the complete contents of navigation.js
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ================================================
    // 1. SELECT ELEMENTS
    // ================================================

    const header = document.getElementById("siteHeader");
    const progressBar = document.getElementById("scrollProgress");
    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("desktopNav");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const finePointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;


    // ================================================
    // 2. SCROLL PROGRESS + HEADER
    // ================================================

    let ticking = false;

    function updateScrollUI() {

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage = scrollHeight > 0
            ? (window.scrollY / scrollHeight) * 100
            : 0;

        if (progressBar) {
            progressBar.style.width = `${percentage}%`;
        }

        if (header) {
            header.classList.toggle(
                "scrolled",
                window.scrollY > 35
            );
        }

        ticking = false;
    }

    window.addEventListener("scroll", () => {

        if (!ticking) {
            window.requestAnimationFrame(updateScrollUI);
            ticking = true;
        }

    }, { passive: true });

    updateScrollUI();


    // ================================================
    // 3. MOBILE NAVIGATION
    // ================================================

    function closeMobileMenu() {

        if (!header || !nav || !menuToggle) return;

        header.classList.remove("menu-open");
        nav.classList.remove("mobile-visible");

        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && header && nav) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const isOpen = header.classList.toggle("menu-open");

            nav.classList.toggle("mobile-visible", isOpen);

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMobileMenu);

        });

        document.addEventListener("click", event => {

            if (
                header.classList.contains("menu-open") &&
                !header.contains(event.target)
            ) {
                closeMobileMenu();
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMobileMenu();
            }

        });

    }


    // ================================================
    // 4. ADVANCED SCROLL REVEAL
    // ================================================

    const revealItems = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealItems.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealItems.forEach(element => {
            element.classList.add("is-visible");
        });

    }


    // ================================================
    // 5. STAGGERED JOURNEY AND EVENT CARDS
    // ================================================

    const cardGroups = [
        document.querySelectorAll(".journey-card"),
        document.querySelectorAll(".showcase-card")
    ];

    cardGroups.forEach(group => {

        group.forEach((card, index) => {

            card.style.setProperty(
                "--reveal-delay",
                `${(index % 5) * 90}ms`
            );

        });

    });


    // ================================================
    // 6. 3D DASHBOARD TILT
    // ================================================

    const preview = document.querySelector(".dashboard-preview");
    const heroVisual = document.querySelector(".hero-visual");

    if (
        preview &&
        heroVisual &&
        finePointer &&
        !reducedMotion
    ) {

        heroVisual.addEventListener("pointermove", event => {

            const rect = heroVisual.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            const rotateY = -8 + x * 12;
            const rotateX = 3 - y * 9;

            preview.style.animation = "none";

            preview.style.transform = `
                translate3d(${x * 12}px, ${y * 10}px, 0)
                rotateY(${rotateY}deg)
                rotateX(${rotateX}deg)
            `;

        });

        heroVisual.addEventListener("pointerleave", () => {

            preview.style.transform = "";
            preview.style.animation = "";

        });

    }


    // ================================================
    // 7. 3D INTERACTIVE CARDS
    // ================================================

    const interactiveCards = document.querySelectorAll(
        ".journey-card, .showcase-card"
    );

    if (finePointer && !reducedMotion) {

        interactiveCards.forEach(card => {

            card.addEventListener("pointermove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((centerY - y) / centerY) * 4;
                const rotateY = ((x - centerX) / centerX) * 5;

                card.style.setProperty(
                    "--pointer-x",
                    `${x}px`
                );

                card.style.setProperty(
                    "--pointer-y",
                    `${y}px`
                );

                card.style.transform = `
                    perspective(800px)
                    translateY(-5px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                `;

            });

            card.addEventListener("pointerleave", () => {

                card.style.transform = "";

                card.style.setProperty("--pointer-x", "50%");
                card.style.setProperty("--pointer-y", "50%");

            });

        });

    }


    // ================================================
    // 8. MAGNETIC BUTTON EFFECT
    // ================================================

    const magneticButtons = document.querySelectorAll(
        ".button-primary, .header-action"
    );

    if (finePointer && !reducedMotion) {

        magneticButtons.forEach(button => {

            button.addEventListener("pointermove", event => {

                const rect = button.getBoundingClientRect();

                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;

                button.style.transform = `
                    translate(${x * 0.07}px, ${y * 0.12}px)
                `;

            });

            button.addEventListener("pointerleave", () => {
                button.style.transform = "";
            });

        });

    }


    // ================================================
    // 9. BUTTON RIPPLE EFFECT
    // ================================================

    const rippleButtons = document.querySelectorAll(
        ".button, .header-action"
    );

    rippleButtons.forEach(button => {

        button.addEventListener("click", event => {

            if (reducedMotion) return;

            const rect = button.getBoundingClientRect();

            const ripple = document.createElement("span");

            ripple.className = "button-ripple";

            ripple.style.left =
                `${event.clientX - rect.left}px`;

            ripple.style.top =
                `${event.clientY - rect.top}px`;

            button.appendChild(ripple);

            ripple.addEventListener("animationend", () => {
                ripple.remove();
            }, { once: true });

        });

    });


    // ================================================
    // 10. ANIMATED STATISTICS COUNTERS
    // ================================================

    const counters = document.querySelectorAll("[data-counter]");

    function animateCounter(element) {

        const target = Number(element.dataset.counter);

        if (!Number.isFinite(target)) return;

        const duration = 1300;
        const startTime = performance.now();

        function updateCounter(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            const eased = 1 - Math.pow(1 - progress, 4);

            const current = Math.round(target * eased);

            element.textContent = String(current).padStart(2, "0");

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }

        }

        requestAnimationFrame(updateCounter);

    }

    if ("IntersectionObserver" in window && !reducedMotion) {

        const counterObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },
            { threshold: 0.7 }
        );

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });

    } else {

        counters.forEach(counter => {
            const target = Number(counter.dataset.counter);

            if (Number.isFinite(target)) {
                counter.textContent = String(target).padStart(2, "0");
            }
        });

    }


    // ================================================
    // 11. ACTIVE NAVIGATION SECTION HIGHLIGHT
    // ================================================

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = nav
        ? nav.querySelectorAll('a[href^="#"]')
        : [];

    if ("IntersectionObserver" in window && sections.length) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;

                        navLinks.forEach(link => {

                            const isActive =
                                link.getAttribute("href") === `#${currentId}`;

                            link.classList.toggle("active", isActive);

                        });

                    }

                });

            },
            {
                rootMargin: "-30% 0px -55% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    // ================================================
    // 12. AMBIENT BACKGROUND PARALLAX
    // ================================================

    const ambientLights = document.querySelectorAll(".ambient");

    if (finePointer && !reducedMotion) {

        let pointerFrame = false;

        window.addEventListener("pointermove", event => {

            if (pointerFrame) return;

            pointerFrame = true;

            requestAnimationFrame(() => {

                const x = event.clientX / window.innerWidth - 0.5;
                const y = event.clientY / window.innerHeight - 0.5;

                ambientLights.forEach((light, index) => {

                    const strength = (index + 1) * 9;

                    light.style.marginLeft = `${x * strength}px`;
                    light.style.marginTop = `${y * strength}px`;

                });

                pointerFrame = false;

            });

        }, { passive: true });

    }


    // ================================================
    // 13. KEYBOARD SHORTCUT — HOME
    // ================================================

    document.addEventListener("keydown", event => {

        const activeTag = document.activeElement?.tagName;

        const isTyping =
            activeTag === "INPUT" ||
            activeTag === "TEXTAREA" ||
            document.activeElement?.isContentEditable;

        if (
            event.altKey &&
            event.key.toLowerCase() === "h" &&
            !isTyping
        ) {

            window.scrollTo({
                top: 0,
                behavior: reducedMotion ? "auto" : "smooth"
            });

        }

    });


    // ================================================
    // 14. IMAGE / CARD LOAD FEEDBACK
    // ================================================

    document.querySelectorAll(
        ".journey-card, .showcase-card"
    ).forEach((card, index) => {

        card.style.setProperty(
            "--card-index",
            index
        );

    });


    // ================================================
    // 15. INITIALIZE
    // ================================================

    console.log(
        "%c QUEST 2026 ",
        "background:linear-gradient(90deg,#927cff,#55d5e5);color:#0b1020;font-weight:900;padding:8px 14px;border-radius:6px;"
    );

    console.log(
        "Premium interactive landing page initialized successfully."
    );

});
