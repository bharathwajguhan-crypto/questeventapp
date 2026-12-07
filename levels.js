
/* =========================================
   QUEST 2026 - LEVEL SELECTION
   File: levels.js
========================================= */

// ---------- AUTHENTICATION CHECK ----------
const isAuthenticated =
    sessionStorage.getItem("questAuthenticated") === "true";

const userRole = sessionStorage.getItem("questUserRole");

if (!isAuthenticated || userRole !== "judge") {
    if (userRole === "admin" && isAuthenticated) {
        window.location.replace("admin.html");
    } else {
        window.location.replace("login.html");
    }
}


// ---------- RETRIEVE SELECTED EVENT ----------
let selectedEvent = null;

try {
    selectedEvent = JSON.parse(
        sessionStorage.getItem("questSelectedEvent")
    );
} catch (error) {
    selectedEvent = null;
}

if (!selectedEvent || !selectedEvent.id) {
    window.location.replace("dashboard.html");
}


// ---------- LEVEL DATA ----------
const eventLevels = {
    1: ["A", "B", "C", "D"],
    2: ["A", "B", "C", "D"],
    3: ["C", "D"],
    4: ["A", "B", "C", "D"],
    5: ["A", "B", "C", "D"],
    6: ["A", "B", "C", "D"],
    7: ["A", "B", "C", "D"],
    8: ["A", "B", "C", "D"],
    9: ["C", "D"]
};


// ---------- LEVEL DESCRIPTIONS ----------
const levelDescriptions = {
    A: "5th & 6th Standards",
    B: "7th & 8th Standards",
    C: "9th & 10th Standards",
    D: "11th & 12th Standards"
};


// ---------- DOM ELEMENTS ----------
const eventName = document.getElementById("eventName");
const eventIcon = document.getElementById("eventIcon");
const eventDescription =
    document.getElementById("eventDescription");

const eventNumber = document.getElementById("eventNumber");
const levelGrid = document.getElementById("levelGrid");
const levelCount = document.getElementById("levelCount");
const emptyState = document.getElementById("emptyState");
const backButton = document.getElementById("backButton");


// ---------- DISPLAY EVENT DETAILS ----------
if (eventName) {
    eventName.textContent = selectedEvent.name;
}

if (eventIcon) {
    eventIcon.textContent = selectedEvent.icon || "🎯";
}

if (eventDescription) {
    eventDescription.textContent =
        selectedEvent.description || "Choose a competition level.";
}

if (eventNumber) {
    eventNumber.textContent =
        `EVENT ${String(selectedEvent.id).padStart(2, "0")}`;
}


// ---------- GET AVAILABLE LEVELS ----------
const availableLevels =
    eventLevels[selectedEvent.id] || [];



// ---------- COLOUR THEMES ----------

const levelThemes = {
    A: {
        className: "level-a",
        color: "#F5A45D",
        icon: "🌱",
        tag: "PRIMARY CATEGORY"
    },

    B: {
        className: "level-b",
        color: "#78C99D",
        icon: "🌿",
        tag: "UPPER PRIMARY"
    },

    C: {
        className: "level-c",
        color: "#A78BFA",
        icon: "🎓",
        tag: "SECONDARY CATEGORY"
    },

    D: {
        className: "level-d",
        color: "#D9AD86",
        icon: "🏆",
        tag: "SENIOR SECONDARY"
    }
};


// ---------- DISPLAY LEVEL CARDS ----------

function displayLevels() {

    if (!levelGrid) return;

    levelGrid.innerHTML = "";

    if (levelCount) {
        levelCount.textContent =
            String(availableLevels.length).padStart(2, "0");
    }

    if (availableLevels.length === 0) {
        if (emptyState) emptyState.style.display = "block";
        return;
    }

    if (emptyState) {
        emptyState.style.display = "none";
    }

    availableLevels.forEach((level, index) => {

        const theme = levelThemes[level];

        if (!theme) return;

        const card = document.createElement("article");

        card.className = `level-card ${theme.className}`;

        card.style.animationDelay = `${index * 0.12}s`;

        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute(
            "aria-label",
            `Select Level ${level}, ${levelDescriptions[level]}`
        );

        card.innerHTML = `
            <div class="level-card-glow"></div>

            <div class="level-top">

                <div class="level-letter">
                    ${level}
                </div>

                <span class="level-status">
                    AVAILABLE
                </span>

            </div>

            <div class="level-content">

                <span class="level-category">
                    ${theme.tag}
                </span>

                <h3>Level ${level}</h3>

                <p>${levelDescriptions[level]}</p>

            </div>

            <div class="level-bottom">

                <span>SELECT LEVEL</span>

                <span class="level-arrow">↗</span>

            </div>

            <span class="level-ripple"></span>
        `;


        // Pointer-following glow

        card.addEventListener("pointermove", (event) => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            card.style.setProperty("--pointer-x", `${x}px`);
            card.style.setProperty("--pointer-y", `${y}px`);

        });


        // Click ripple effect

        card.addEventListener("click", (event) => {

            createLevelRipple(card, event);

            selectLevel(level);

        });


        // Keyboard accessibility

        card.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                selectLevel(level);

            }

        });


        levelGrid.appendChild(card);

    });

}


// ---------- RIPPLE EFFECT ----------

function createLevelRipple(card, event) {

    const ripple = document.createElement("span");

    ripple.className = "level-click-ripple";

    const rect = card.getBoundingClientRect();

    const x = event.clientX
        ? event.clientX - rect.left
        : rect.width / 2;

    const y = event.clientY
        ? event.clientY - rect.top
        : rect.height / 2;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    card.appendChild(ripple);

    ripple.addEventListener("animationend", () => {
        ripple.remove();
    });

}


// ---------- SELECT LEVEL ----------

function selectLevel(level) {

    // Recheck authentication and role

    if (
        sessionStorage.getItem("questAuthenticated") !== "true" ||
        sessionStorage.getItem("questUserRole") !== "judge"
    ) {
        window.location.replace("login.html");
        return;
    }

    if (!availableLevels.includes(level)) {

        alert("This level is not available for the selected event.");

        return;
    }

    // Save selected level and event ID

    sessionStorage.setItem("questSelectedLevel", level);

    sessionStorage.setItem(
        "questSelectedEventId",
        String(selectedEvent.id)
    );

    // Clear previous sub-event selection

    sessionStorage.removeItem("questSelectedSubEvent");

    // Open sub-event selection page

    window.location.href = "subevents.html";

}


// ---------- BACK BUTTON ----------

if (backButton) {

    backButton.addEventListener("click", () => {

        if (
            sessionStorage.getItem("questAuthenticated") !== "true" ||
            sessionStorage.getItem("questUserRole") !== "judge"
        ) {
            window.location.replace("login.html");
            return;
        }

        window.location.href = "dashboard.html";

    });

}


// ---------- INITIALIZE ----------

displayLevels();



/* ==========================================
   QUEST 2026 - FLOATING PETAL BACKGROUND
   Additional effect - does not modify level cards
========================================== */

(function createFloatingPetals() {

    const background = document.querySelector(".background-effects");

    if (!background) return;

    // Avoid creating duplicate petals
    if (background.querySelector(".floating-petal")) return;

    // Do not animate if the user prefers reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const petalColours = [
        "#f5a8d3",
        "#d8b5ff",
        "#c5a7f5",
        "#ffc4df",
        "#e9c4ff",
        "#f6c8e7"
    ];

    const petalCount = window.innerWidth < 600 ? 12 : 20;

    for (let i = 0; i < petalCount; i++) {

        const petal = document.createElement("span");

        petal.className = "floating-petal";

        const size = Math.random() * 10 + 8;
        const colour = petalColours[
            Math.floor(Math.random() * petalColours.length)
        ];

        petal.style.setProperty(
            "--petal-left",
            `${Math.random() * 100}%`
        );

        petal.style.setProperty(
            "--petal-size",
            `${size}px`
        );

        petal.style.setProperty(
            "--petal-color",
            colour
        );

        petal.style.setProperty(
            "--petal-duration",
            `${Math.random() * 9 + 12}s`
        );

        petal.style.setProperty(
            "--petal-delay",
            `${Math.random() * -20}s`
        );

        petal.style.setProperty(
            "--petal-opacity",
            `${Math.random() * 0.35 + 0.25}`
        );

        petal.style.setProperty(
            "--petal-rotation",
            `${Math.random() * 360}deg`
        );

        background.appendChild(petal);
    }

})();


/* ==========================================
   SOFT PAGE ENTRANCE EFFECT
   Does not change card animations
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const page = document.querySelector(".levels-container");

    if (!page) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    page.animate(
        [
            {
                opacity: 0,
                transform: "translateY(12px)"
            },
            {
                opacity: 1,
                transform: "translateY(0)"
            }
        ],
        {
            duration: 650,
            easing: "cubic-bezier(.2,.8,.2,1)",
            fill: "both"
        }
    );

});
