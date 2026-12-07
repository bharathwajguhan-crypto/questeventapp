
/* =========================================
   QUEST 2026 - PREMIUM IMAGE DASHBOARD
   File: dashboard.js
========================================= */

// =========================================
// 1. AUTHENTICATION
// =========================================

const isAuthenticated =
    sessionStorage.getItem("questAuthenticated") === "true";

const userRole = sessionStorage.getItem("questUserRole");
const username = sessionStorage.getItem("questUsername");

if (!isAuthenticated || !userRole) {
    window.location.replace("login.html");
}

if (isAuthenticated && userRole === "admin") {
    window.location.replace("admin.html");
}

if (isAuthenticated && userRole !== "judge") {
    sessionStorage.clear();
    window.location.replace("login.html");
}


// =========================================
// 2. EVENT DATA
// =========================================

const events = [
    {
        id: 1,
        name: "English Literature",
        icon: "📚",
        image: "q11.jpg",
        tags: ["Literature", "Language"],
        color: "#E99A52"
    },
    {
        id: 2,
        name: "Tamil Mandram",
        icon: "📜",
        image: "q2.jpg",
        tags: ["Tamil", "Culture"],
        color: "#9679D7"
    },
    {
        id: 3,
        name: "Visual Arts",
        icon: "🎨",
        image: "q3.jpg",
        tags: ["Art", "Creativity"],
        color: "#8BCFA8"
    },
    {
        id: 4,
        name: "Dance Club",
        icon: "💃",
        image: "q4.jpg",
        tags: ["Dance", "Performance"],
        color: "#E99A52"
    },
    {
        id: 5,
        name: "Drama",
        icon: "🎭",
        image: "q5.jpg",
        tags: ["Acting", "Stage"],
        color: "#9679D7"
    },
    {
        id: 6,
        name: "Varna – Fine Arts",
        icon: "🖌️",
        image: "q6.jpg",
        tags: ["Fine Arts", "Design"],
        color: "#8BCFA8"
    },
    {
        id: 7,
        name: "Music Club",
        icon: "🎵",
        image: "q7.jpg",
        tags: ["Music", "Singing"],
        color: "#E8C9A8"
    },
    {
        id: 8,
        name: "Quizzards",
        icon: "🧠",
        image: "q8.jpg",
        tags: ["Quiz", "Knowledge"],
        color: "#9679D7"
    },
    {
        id: 9,
        name: "Photons",
        icon: "📸",
        image: "q9.jpg",
        tags: ["Photography", "Visual"],
        color: "#E99A52"
    }
];


// =========================================
// 3. DOM ELEMENTS
// =========================================

const welcomeName = document.getElementById("welcomeName");
const roleDisplay = document.getElementById("roleDisplay");
const userAvatar = document.getElementById("userAvatar");

const eventGrid = document.getElementById("eventGrid");
const eventSearch = document.getElementById("eventSearch");
const noResults = document.getElementById("noResults");

const logoutButton = document.getElementById("logoutButton");
const eventsNav = document.getElementById("eventsNav");


// =========================================
// 4. USER DETAILS
// =========================================

if (welcomeName) {
    welcomeName.textContent = username || "Judge";
}

if (roleDisplay) {
    roleDisplay.textContent = "Judge Access";
}

if (userAvatar) {
    userAvatar.textContent =
        (username || "J").charAt(0).toUpperCase();
}


// =========================================
// 5. DISPLAY EVENT CARDS
// =========================================

function displayEvents(eventList) {

    if (!eventGrid) return;

    eventGrid.innerHTML = "";

    if (eventList.length === 0) {
        if (noResults) noResults.style.display = "block";
        return;
    }

    if (noResults) noResults.style.display = "none";

    eventList.forEach((event, index) => {

        const card = document.createElement("article");

        card.className = "event-card";

        card.style.setProperty("--event-color", event.color);
        card.style.animationDelay = `${index * 0.1}s`;

        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");

        card.setAttribute(
            "aria-label",
            `Select ${event.name}`
        );

        card.innerHTML = `

            <div class="event-image-wrapper">

                <img
                    class="event-image"
                    src="${event.image}"
                    alt="${event.name}"
                    loading="lazy"
                >

                <div class="event-image-overlay"></div>

                <span class="event-number">
                    EVENT ${String(event.id).padStart(2, "0")}
                </span>

                <span class="event-image-icon">
                    ${event.icon}
                </span>

                <div class="event-image-bottom">
                    <span class="image-category">
                        QUEST 2026
                    </span>
                    <span class="image-indicator">✦</span>
                </div>

            </div>

            <div class="event-card-content">

                <h3>${event.name}</h3>

                <div class="event-tags">
                    ${event.tags.map(tag => `
                        <span class="event-tag">${tag}</span>
                    `).join("")}
                </div>

                <div class="event-card-action">

                    <span>Explore Event</span>

                    <span class="event-arrow" aria-hidden="true">
                        →
                    </span>

                </div>

            </div>

            <div class="card-glow"></div>

        `;

        // Image fallback
        const eventImage = card.querySelector(".event-image");

        eventImage.addEventListener("error", () => {
            card.classList.add("image-fallback");
            eventImage.style.display = "none";
        }, { once: true });

        // Card click
        card.addEventListener("click", () => {
            selectEvent(event);
        });

        // Keyboard accessibility
        card.addEventListener("keydown", (e) => {

            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                selectEvent(event);
            }

        });

        // Ripple interaction
        card.addEventListener("pointerdown", (e) => {

            const rect = card.getBoundingClientRect();

            const ripple = document.createElement("span");

            ripple.className = "card-ripple";

            ripple.style.left =
                `${e.clientX - rect.left}px`;

            ripple.style.top =
                `${e.clientY - rect.top}px`;

            card.appendChild(ripple);

            setTimeout(() => ripple.remove(), 700);

        });

        eventGrid.appendChild(card);

    });

    initializeCardEffects();
}


// =========================================
// 6. ADVANCED CARD INTERACTIONS
// =========================================

function initializeCardEffects() {

    const cards = document.querySelectorAll(".event-card");

    const supportsHover =
        window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

    if (!supportsHover) return;

    cards.forEach(card => {

        card.addEventListener("pointermove", (e) => {

            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX =
                ((y - centerY) / centerY) * -4;

            const rotateY =
                ((x - centerX) / centerX) * 4;

            card.style.setProperty(
                "--mouse-x",
                `${x}px`
            );

            card.style.setProperty(
                "--mouse-y",
                `${y}px`
            );

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

        });

        card.addEventListener("pointerleave", () => {

            card.style.transform = "";

        });

    });
}


// =========================================
// 7. EVENT SELECTION
// =========================================

function selectEvent(event) {

    if (
        sessionStorage.getItem("questAuthenticated") !== "true" ||
        sessionStorage.getItem("questUserRole") !== "judge"
    ) {
        window.location.replace("login.html");
        return;
    }

    sessionStorage.setItem(
        "questSelectedEvent",
        JSON.stringify(event)
    );

    sessionStorage.removeItem("questSelectedLevel");
    sessionStorage.removeItem("questSelectedEventId");
    sessionStorage.removeItem("questSelectedSubEvent");

    window.location.href = "levels.html";
}


// =========================================
// 8. SEARCH
// =========================================

if (eventSearch) {

    eventSearch.addEventListener("input", (e) => {

        const searchText =
            e.target.value.trim().toLowerCase();

        const filteredEvents = events.filter(event =>

            event.name.toLowerCase().includes(searchText) ||

            event.tags.some(tag =>
                tag.toLowerCase().includes(searchText)
            )

        );

        displayEvents(filteredEvents);

    });

}


// =========================================
// 9. LOGOUT
// =========================================

if (logoutButton) {

    logoutButton.addEventListener("click", () => {

        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        sessionStorage.clear();

        window.location.replace("login.html");

    });

}


// =========================================
// 10. EVENTS NAVIGATION
// =========================================

if (eventsNav) {

    eventsNav.addEventListener("click", (e) => {

        e.preventDefault();

        const eventsSection =
            document.querySelector(".events-section");

        if (eventsSection) {

            eventsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

}


// =========================================
// 11. INITIALIZE
// =========================================

displayEvents(events);



// =========================================
// 11. FLOATING PETAL ANIMATION
// =========================================

function initializeFloatingPetals() {

    // Avoid duplicate containers
    if (document.querySelector(".petal-container")) return;

    // Respect reduced-motion preference
    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const container = document.createElement("div");

    container.className = "petal-container";
    container.setAttribute("aria-hidden", "true");

    document.body.prepend(container);

    // Pastel petal palette
    const petalColors = [
        "#ffb7ce",
        "#e5b8ff",
        "#ffd3ad",
        "#ffffff",
        "#b8e8ff",
        "#f7c6e7",
        "#d5c5ff"
    ];

    // Fewer petals on mobile for better performance
    const isMobile = window.matchMedia(
        "(max-width: 599px)"
    ).matches;

    const petalCount = isMobile ? 14 : 24;

    for (let i = 0; i < petalCount; i++) {

        const petal = document.createElement("span");

        petal.className = "floating-petal";

        const size = Math.random() * 9 + 7;
        const duration = Math.random() * 9 + 10;
        const delay = Math.random() * -20;
        const sway = Math.random() * 100 + 35;
        const left = Math.random() * 100;

        const color = petalColors[
            Math.floor(Math.random() * petalColors.length)
        ];

        const opacity = Math.random() * 0.35 + 0.35;
        const rotation = Math.random() * 360;

        petal.style.setProperty(
            "--petal-size",
            `${size}px`
        );

        petal.style.setProperty(
            "--petal-duration",
            `${duration}s`
        );

        petal.style.setProperty(
            "--petal-delay",
            `${delay}s`
        );

        petal.style.setProperty(
            "--petal-sway",
            `${sway}px`
        );

        petal.style.setProperty(
            "--petal-left",
            `${left}%`
        );

        petal.style.setProperty(
            "--petal-color",
            color
        );

        petal.style.setProperty(
            "--petal-opacity",
            opacity
        );

        petal.style.setProperty(
            "--petal-rotation",
            `${rotation}deg`
        );

        container.appendChild(petal);
    }
}


// =========================================
// 12. INITIALIZE DASHBOARD
// =========================================

initializeFloatingPetals();

displayEvents(events);
