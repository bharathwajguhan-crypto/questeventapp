
/* =========================================
   QUEST 2026 - SUB EVENT SELECTION
   File: subevents.js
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


// ---------- RETRIEVE SELECTED DATA ----------
let selectedEvent = null;

try {
    selectedEvent = JSON.parse(
        sessionStorage.getItem("questSelectedEvent")
    );
} catch (error) {
    selectedEvent = null;
}

const selectedLevel =
    sessionStorage.getItem("questSelectedLevel");

const selectedEventId = Number(
    sessionStorage.getItem("questSelectedEventId")
);


// ---------- VALIDATE SELECTION ----------
if (
    !selectedEvent ||
    !selectedEvent.id ||
    !selectedLevel ||
    selectedEvent.id !== selectedEventId
) {
    window.location.replace("dashboard.html");
}


// ---------- COMPETITION DATA ----------
const competitionData = {

    1: {
        A: [
            {
                name: "KUTTY STORY",
                icon: "📖",
                description: "Showcase storytelling skills and imagination."
            },
            {
                name: "PERSONA PLAY",
                icon: "🎭",
                description: "Express a character through creative performance."
            }
        ],

        B: [
            {
                name: "PERSONA PLAY",
                icon: "🎭",
                description: "Express a character through creative performance."
            },
            {
                name: "CLUE QUEST",
                icon: "🔍",
                description: "Solve clues using logic and creativity."
            }
           
        ],

        C: [
            {
                name: "CLUE QUEST",
                icon: "🔍",
                description: "Solve clues using logic and creativity."
            },
            {
                name: "SELLING CIRCUS",
                icon: "🎪",
                description: "Promote a product through creative presentation."
            }
        ],

        D: [
            {
                name: "EBATTLE",
                icon: "🎤",
                description: "Demonstrate debating and argumentation skills."
            }
        ]
    },


    2: {
        A: [
            {
                name: "கதைச்சாரல்",
                icon: "📚",
                description: "தமிழில் கதை சொல்லும் திறனை வெளிப்படுத்துதல்."
            }
        ],

        B: [
            {
                name: "பேச்சுப் போட்டி",
                icon: "🎤",
                description: "தமிழில் பேச்சாற்றலை வெளிப்படுத்துதல்."
            },
            {
                name: "குறளோடு விளையாடு",
                icon: "📜",
                description: "திருக்குறள் அறிவையும் திறனையும் வெளிப்படுத்துதல்."
            }
        ],

        C: [
            {
                name: "பேச்சுப் போட்டி",
                icon: "🎤",
                description: "தமிழில் பேச்சாற்றலை வெளிப்படுத்துதல்."
            },
            {
                name: "தமிழோடு விளையாடு",
                icon: "📝",
                description: "தமிழ் மொழி அறிவை வெளிப்படுத்துதல்."
            }
        ],

        D: [
            {
                name: "பேச்சுப் போட்டி",
                icon: "🎤",
                description: "தமிழில் பேச்சாற்றலை வெளிப்படுத்துதல்."
            },
            {
                name: "கவிதை",
                icon: "✍️",
                description: "கவிதை படைப்பாற்றலை வெளிப்படுத்துதல்."
            }
        ]
    },


    3: {
        C: [
            {
                name: "FRAME BY FRAME",
                icon: "🎬",
                description: "Create visual stories through frames."
            },
            {
                name: "MOVIE VERSE",
                icon: "🎞️",
                description: "Explore creativity through cinematic expression."
            }
        ],

        D: [
            {
                name: "FRAME BY FRAME",
                icon: "🎬",
                description: "Create visual stories through frames."
            },
            {
                name: "MOVIE VERSE",
                icon: "🎞️",
                description: "Explore creativity through cinematic expression."
            }
        ]
    },


    4: {
        A: [
            {
                name: "CHOREO KIDS (SOLO)",
                icon: "💃",
                description: "Showcase individual dance talent."
            },
            {
                name: "RETRO REWIND (GROUP)",
                icon: "🕺",
                description: "Celebrate retro music through group dance."
            }
        ],

        B: [
            {
                name: "CHOREO KIDS (SOLO)",
                icon: "💃",
                description: "Showcase individual dance talent."
            },
            {
                name: "RETRO REWIND (GROUP)",
                icon: "🕺",
                description: "Celebrate retro music through group dance."
            }
        ],

        C: [
            {
                name: "GROOVE BATTLE (SOLO)",
                icon: "🔥",
                description: "Showcase individual dance skills."
            },
            {
                name: "CELEBRATION BEATS (GROUP)",
                icon: "🎉",
                description: "Present an energetic group performance."
            }
        ],

        D: [
            {
                name: "GROOVE BATTLE (SOLO)",
                icon: "🔥",
                description: "Showcase individual dance skills."
            },
            {
                name: "CELEBRATION BEATS (GROUP)",
                icon: "🎉",
                description: "Present an energetic group performance."
            }
        ]
    },


    5: {
        A: [
            {
                name: "ADZAP",
                icon: "📢",
                description: "Present creative advertising performances."
            },
            {
                name: "FANCY DRESS",
                icon: "👗",
                description: "Showcase creativity through costumes and characters."
            }
        ],

        B: [
            {
                name: "ADZAP",
                icon: "📢",
                description: "Present creative advertising performances."
            },
            {
                name: "FANCY DRESS",
                icon: "👗",
                description: "Showcase creativity through costumes and characters."
            }
        ],

        C: [
            {
                name: "ADZAP",
                icon: "📢",
                description: "Present creative advertising performances."
            },
            {
                name: "DRAMA",
                icon: "🎭",
                description: "Perform a dramatic stage presentation."
            }
        ],

        D: [
            {
                name: "ADZAP",
                icon: "📢",
                description: "Present creative advertising performances."
            },
            {
                name: "DRAMA",
                icon: "🎭",
                description: "Perform a dramatic stage presentation."
            }
        ]
    },


    6: {
        A: [
            {
                name: "DOODLE ART",
                icon: "✏️",
                description: "Create imaginative doodle artwork."
            },
            {
                name: "PUPPET CREATION",
                icon: "🧸",
                description: "Design and create artistic puppets."
            }
        ],

        B: [
            {
                name: "DOODLE ART",
                icon: "✏️",
                description: "Create imaginative doodle artwork."
            },
            {
                name: "PUPPET CREATION",
                icon: "🧸",
                description: "Design and create artistic puppets."
            }
        ],

        C: [
            {
                name: "COMIC ART",
                icon: "💥",
                description: "Create an imaginative comic illustration."
            },
            {
                name: "VEGETABLE / FRUIT CARVING",
                icon: "🍉",
                description: "Create artistic designs through carving."
            }
        ],

        D: [
            {
                name: "COMIC ART",
                icon: "💥",
                description: "Create an imaginative comic illustration."
            },
            {
                name: "VEGETABLE / FRUIT CARVING",
                icon: "🍉",
                description: "Create artistic designs through carving."
            }
        ]
    },


    7: {
        A: [
            {
                name: "SOLO SINGING",
                icon: "🎤",
                description: "Showcase individual singing talent."
            },
            {
                name: "GROUP SINGING (WITH / WITHOUT INSTRUMENTS)",
                icon: "🎶",
                description: "Perform music as a group."
            }
        ],

        B: [
            {
                name: "SOLO SINGING",
                icon: "🎤",
                description: "Showcase individual singing talent."
            },
            {
                name: "GROUP SINGING (WITH / WITHOUT INSTRUMENTS)",
                icon: "🎶",
                description: "Perform music as a group."
            }
        ],

        C: [
            {
                name: "SOLO SINGING",
                icon: "🎤",
                description: "Showcase individual singing talent."
            },
            {
                name: "GROUP SINGING (WITH / WITHOUT INSTRUMENTS)",
                icon: "🎶",
                description: "Perform music as a group."
            }
        ],

        D: [
            {
                name: "SOLO SINGING",
                icon: "🎤",
                description: "Showcase individual singing talent."
            },
            {
                name: "GROUP SINGING (WITH / WITHOUT INSTRUMENTS)",
                icon: "🎶",
                description: "Perform music as a group."
            }
        ]
    },


    8: {
        A: [
            {
                name: "QUIZ – ABOUT INDIA & TAMIL NADU",
                icon: "🇮🇳",
                description: "Test knowledge about India and Tamil Nadu."
            }
        ],

        B: [
            {
                name: "QUIZ – INVENTIONS & INVENTORS",
                icon: "💡",
                description: "Explore inventions and their inventors."
            }
        ],

        C: [
            {
                name: "QUIZ – GENERAL",
                icon: "🧠",
                description: "Test general knowledge and awareness."
            },
            {
                name: "TREASURE HUNT",
                icon: "🗺️",
                description: "Solve clues and discover hidden treasures."
            }
        ],

        D: [
            {
                name: "QUIZ – GENERAL",
                icon: "🧠",
                description: "Test general knowledge and awareness."
            },
            {
                name: "TREASURE HUNT",
                icon: "🗺️",
                description: "Solve clues and discover hidden treasures."
            }
        ]
    },


    9: {
        C: [
            {
                name: "COLOR HUNT (ON-SPOT PHOTOGRAPHY)",
                icon: "🌈",
                description: "Capture creative photographs based on colour."
            }
        ],

        D: [
            {
                name: "REFLECTIONS (ONLINE PHOTOGRAPHY)",
                icon: "📸",
                description: "Showcase creativity through online photography."
            }
        ]
    }
};


// ---------- DOM ELEMENTS ----------
const eventIcon = document.getElementById("eventIcon");
const eventName = document.getElementById("eventName");
const eventNumber = document.getElementById("eventNumber");

const levelSymbol = document.getElementById("levelSymbol");
const levelName = document.getElementById("levelName");

const eventCount = document.getElementById("eventCount");
const subeventGrid = document.getElementById("subeventGrid");
const emptyState = document.getElementById("emptyState");

const backButton = document.getElementById("backButton");


// ---------- DISPLAY HEADER ----------
if (eventIcon) {
    eventIcon.textContent = selectedEvent.icon || "🎯";
}

if (eventName) {
    eventName.textContent = selectedEvent.name;
}

if (eventNumber) {
    eventNumber.textContent =
        `EVENT ${String(selectedEvent.id).padStart(2, "0")}`;
}

if (levelSymbol) {
    levelSymbol.textContent = selectedLevel;
}

if (levelName) {
    levelName.textContent =
        `Level ${selectedLevel}`;
}


// ---------- GET SUB-EVENTS ----------
const subEvents =
    competitionData[selectedEventId]?.[selectedLevel] || [];


// ---------- DISPLAY SUB-EVENT CARDS ----------
function displaySubEvents() {

    if (!subeventGrid) return;

    subeventGrid.innerHTML = "";

    if (eventCount) {
        eventCount.textContent =
            `${subEvents.length} Sub-Events Available`;
    }

    if (subEvents.length === 0) {
        if (emptyState) emptyState.style.display = "block";
        return;
    }

    if (emptyState) emptyState.style.display = "none";

    subEvents.forEach((subEvent, index) => {

        const card = document.createElement("article");

        card.className = "subevent-card";
        card.style.animationDelay = `${index * 0.08}s`;

        card.innerHTML = `
            <div class="subevent-icon">${subEvent.icon}</div>

            <div class="subevent-content">
                <span class="subevent-number">
                    SUB-EVENT ${String(index + 1).padStart(2, "0")}
                </span>

                <h3>${subEvent.name}</h3>

                <p>${subEvent.description}</p>
            </div>

            <div class="subevent-arrow" aria-hidden="true">→</div>
        `;

        card.addEventListener("click", () => {
            selectSubEvent(subEvent, index);
        });

        subeventGrid.appendChild(card);
    });
}


// ---------- SELECT SUB-EVENT ----------
function selectSubEvent(subEvent, index) {

    // Recheck Judge authorization
    if (
        sessionStorage.getItem("questAuthenticated") !== "true" ||
        sessionStorage.getItem("questUserRole") !== "judge"
    ) {
        window.location.replace("login.html");
        return;
    }

    // Save selected sub-event
    const selectedSubEvent = {
        eventId: selectedEventId,
        eventName: selectedEvent.name,
        level: selectedLevel,
        subEventName: subEvent.name,
        subEventIcon: subEvent.icon,
        subEventDescription: subEvent.description,
        subEventIndex: index
    };

    sessionStorage.setItem(
        "questSelectedSubEvent",
        JSON.stringify(selectedSubEvent)
    );

    // Open judging page
    window.location.href = "judging.html";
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

        window.location.href = "levels.html";
    });
}


// ---------- INITIALIZE ----------
displaySubEvents();



/* ==========================================
   QUEST 2027 - PREMIUM PETAL ANIMATION
   Reliable Floating Background Generator
========================================== */

(function questFloatingPetals() {

    // Prevent duplicate execution
    if (window.questPetalsInitialized) return;

    window.questPetalsInitialized = true;

    // ======================================
    // 1. CREATE PETAL LAYER
    // ======================================

    const petalLayer = document.createElement("div");

    petalLayer.className = "petal-layer";
    petalLayer.setAttribute("aria-hidden", "true");

    document.body.appendChild(petalLayer);

    // ======================================
    // 2. PETAL COLOURS
    // ======================================

    const colors = [
        "petal-pink",
        "petal-lavender",
        "petal-peach",
        "petal-white",
        "petal-cyan"
    ];

    // ======================================
    // 3. RANDOM GENERATOR
    // ======================================

    const random = (min, max) =>
        Math.random() * (max - min) + min;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    // ======================================
    // 4. RESPONSIVE PETAL COUNT
    // ======================================

    function getPetalCount() {

        if (reducedMotion.matches) return 8;

        return window.innerWidth <= 600 ? 22 : 40;
    }

    // ======================================
    // 5. CREATE INDIVIDUAL PETAL
    // ======================================

    function createPetal() {

        const petal = document.createElement("div");

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        petal.className = `floating-petal ${color}`;

        // Random dimensions
        const width = random(9, 21);
        const height = width * random(1.3, 1.8);

        // Random position
        const startX = random(0, 100);

        // Random animation settings
        const duration = random(12, 25);
        const delay = random(-25, 0);

        // Random floating direction
        const drift = random(-180, 180);

        // Random rotation
        const rotation = random(-180, 180);

        // Random transparency
        const opacity = random(0.35, 0.8);

        // Apply properties
        petal.style.setProperty(
            "--petal-width", `${width}px`
        );

        petal.style.setProperty(
            "--petal-height", `${height}px`
        );

        petal.style.setProperty(
            "--start-x", `${startX}%`
        );

        petal.style.setProperty(
            "--fall-duration", `${duration}s`
        );

        petal.style.setProperty(
            "--fall-delay", `${delay}s`
        );

        petal.style.setProperty(
            "--drift-x", `${drift}px`
        );

        petal.style.setProperty(
            "--petal-opacity", opacity
        );

        // Reduced motion: static decorative petals
        if (reducedMotion.matches) {

            petal.style.top = `${random(5, 95)}%`;
            petal.style.left = `${startX}%`;

            petal.style.animation = "none";

            petal.style.transform =
                `rotate(${rotation}deg)`;

            petal.style.opacity = "0.2";
        }

        return petal;
    }

    // ======================================
    // 6. GENERATE PETALS
    // ======================================

    function generatePetals() {

        const fragment = document.createDocumentFragment();

        petalLayer.innerHTML = "";

        const total = getPetalCount();

        for (let i = 0; i < total; i++) {

            fragment.appendChild(createPetal());

        }

        petalLayer.appendChild(fragment);

        console.log(
            `QUEST 2027: ${total} petals generated 🌸`
        );
    }

    // ======================================
    // 7. INITIALIZE
    // ======================================

    generatePetals();

    // ======================================
    // 8. RESPONSIVE SCREEN SUPPORT
    // ======================================

    let resizeTimer;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {
            generatePetals();
        }, 200);

    }, { passive: true });

    // ======================================
    // 9. REDUCED MOTION SUPPORT
    // ======================================

    if (reducedMotion.addEventListener) {

        reducedMotion.addEventListener(
            "change",
            generatePetals
        );

    } else {

        reducedMotion.addListener(generatePetals);

    }

    console.log(
        "🌸 QUEST 2027 Floating Petals Activated!"
    );

})();
