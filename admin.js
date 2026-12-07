
/* ==========================================
   QUEST 2026 - ADMIN JAVASCRIPT
   ADMIN ACCESS ONLY
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. ADMIN AUTHENTICATION
    // ======================================

    const authenticated =
        sessionStorage.getItem("questAuthenticated");

    const role =
        sessionStorage.getItem("questUserRole");

    const username =
        sessionStorage.getItem("questUsername");

    if (authenticated !== "true" || role !== "admin") {

        if (authenticated === "true" && role === "judge") {
            window.location.replace("dashboard.html");
        } else {
            window.location.replace("login.html");
        }

        return;
    }

    // ======================================
    // 2. ADMIN INFORMATION
    // ======================================

    const adminName = document.getElementById("adminName");

    if (adminName) {
        adminName.textContent = username || "Admin";
    }

    // ======================================
    // 3. EVENT STATISTICS
    // ======================================

    const events = [
        "English Literature",
        "Tamil Mandram",
        "Visual Arts",
        "Dance Club",
        "Drama",
        "Varna – Fine Arts",
        "Music Club",
        "Quizzards",
        "Photons"
    ];

    const totalEvents = document.getElementById("totalEvents");

    if (totalEvents) {
        totalEvents.textContent =
            String(events.length).padStart(2, "0");
    }

    // ======================================
    // 4. GET SAVED MARK RECORDS
    // ======================================

    function getMarkRecords() {

        try {

            const savedRecords =
                JSON.parse(localStorage.getItem("questMarks") || "[]");

            return Array.isArray(savedRecords) ? savedRecords : [];

        } catch (error) {

            console.error("Error reading mark records:", error);
            return [];

        }
    }

    // ======================================
    // 5. SAFE TABLE CELL CREATION
    // ======================================

    function createCell(value) {

        const cell = document.createElement("td");

        cell.textContent =
            value === undefined || value === null || value === ""
                ? "-"
                : String(value);

        return cell;
    }

  
// ======================================
// 6. DISPLAY AND DELETE MARK RECORDS
// ======================================

function loadMarkRecords() {

    const records = getMarkRecords();

    const totalMarks =
        document.getElementById("totalMarks");

    const tableBody =
        document.getElementById("marksTableBody");

    if (totalMarks) {
        totalMarks.textContent =
            String(records.length).padStart(2, "0");
    }

    if (!tableBody) return;

    tableBody.replaceChildren();

    if (records.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.className = "empty";
        cell.textContent = "No marks have been submitted yet.";

        row.appendChild(cell);
        tableBody.appendChild(row);

        return;
    }

    // Latest submitted record first
    records.slice().reverse().forEach((record, displayIndex) => {

        const row = document.createElement("tr");

        const participant =
            record.participantName || "-";

        const school =
            record.schoolName || "-";

        const event =
            record.eventName || "-";

        const judge =
            record.judgeName || "-";

        const score =
            Number(record.finalScore);

        const marks =
            Number.isFinite(score)
                ? `${score.toFixed(1)} / 100`
                : "-";

        // Existing record columns
        row.appendChild(createCell(participant));
        row.appendChild(createCell(school));
        row.appendChild(createCell(event));
        row.appendChild(createCell(judge));
        row.appendChild(createCell(marks));

        // ACTION COLUMN
        const actionCell = document.createElement("td");
        actionCell.className = "record-action-cell";

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.className = "delete-record-btn";
        deleteButton.innerHTML = `
            <svg viewBox="0 0 24 24"
                 width="16"
                 height="16"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="2"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">
                <path d="M3 6h18"></path>
                <path d="M8 6V4h8v2"></path>
                <path d="M19 6l-1 14H6L5 6"></path>
                <path d="M10 11v5"></path>
                <path d="M14 11v5"></path>
            </svg>
        `;

        deleteButton.title = "Delete this mark record";
        deleteButton.setAttribute(
            "aria-label",
            `Delete mark record for ${participant}`
        );

        // Preserve the original index because records
        // are displayed in reverse order.
        const originalIndex =
            records.length - 1 - displayIndex;

        deleteButton.addEventListener("click", () => {

            const confirmDelete = confirm(
                `Are you sure you want to delete the mark record for ${participant}?`
            );

            if (!confirmDelete) return;

            // Retrieve the latest saved records
            const latestRecords = getMarkRecords();

            if (originalIndex >= latestRecords.length) {
                loadMarkRecords();
                return;
            }

            // Remove only the selected record
            latestRecords.splice(originalIndex, 1);

            // Save updated records
            localStorage.setItem(
                "questMarks",
                JSON.stringify(latestRecords)
            );

            // Refresh table and total marks
            loadMarkRecords();

            console.log(
                `Deleted mark record for ${participant}`
            );

        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tableBody.appendChild(row);

    });
}


    // ======================================
    // 7. JUDGE STATISTICS
    // ======================================

    function updateJudgeStatistics() {

        // Current prototype has one configured judge account.
        const totalJudges =
            document.getElementById("totalJudges");

        if (totalJudges) {
            totalJudges.textContent = "01";
        }
    }

    // ======================================
    // 8. LOGOUT
    // ======================================

    const logoutButton =
        document.getElementById("logoutButton");

    if (logoutButton) {

        logoutButton.addEventListener("click", () => {

            const confirmLogout =
                confirm("Are you sure you want to logout?");

            if (confirmLogout) {

                // Clear login session only.
                // Do not clear localStorage because marks are stored there.
                sessionStorage.clear();

                window.location.replace("login.html");
            }

        });
    }

    // ======================================
    // 9. LIVE UPDATE FROM OTHER TABS
    // ======================================

    window.addEventListener("storage", event => {

        if (event.key === "questMarks") {
            loadMarkRecords();
        }

    });


    // ======================================
    // PREMIUM FLOATING PETAL ANIMATION
    // QUEST 2027 ADMIN PORTAL
    // ======================================

    function initializeFloatingPetals() {

        // Prevent duplicate petal layers
        if (document.querySelector(".petal-layer")) {
            return;
        }

        // Respect reduced-motion preference
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (reducedMotion.matches) {
            return;
        }

        // Create background petal layer
        const petalLayer = document.createElement("div");

        petalLayer.className = "petal-layer";
        petalLayer.setAttribute("aria-hidden", "true");

        // Soft pastel petal colors
        const petalColors = [
            "#ffc4dc",  // Soft pink
            "#d9c5ff",  // Lavender
            "#ffd5b8",  // Peach
            "#ffffff",  // White
            "#bdefff"   // Light cyan
        ];

        // Responsive petal quantity
        const isMobile = window.innerWidth <= 600;

        const petalCount = isMobile ? 22 : 40;

        const fragment = document.createDocumentFragment();

        // Generate petals
        for (let i = 0; i < petalCount; i++) {

            const petal = document.createElement("span");

            petal.className = "floating-petal";

            // Random size
            const size = Math.random() * 12 + 9;

            // Random animation speed
            const duration = Math.random() * 16 + 15;

            // Random horizontal position
            const left = Math.random() * 100;

            // Random starting rotation
            const rotation = Math.random() * 360;

            // Random horizontal movement
            const drift = Math.random() * 200 - 100;

            // Random transparency
            const opacity = Math.random() * 0.35 + 0.35;

            // Random pastel color
            const color =
                petalColors[
                    Math.floor(Math.random() * petalColors.length)
                ];

            // Different starting animation times
            const delay = -(Math.random() * duration);

            petal.style.left = `${left}%`;

            petal.style.setProperty(
                "--petal-size",
                `${size}px`
            );

            petal.style.setProperty(
                "--fall-duration",
                `${duration}s`
            );

            petal.style.setProperty(
                "--fall-delay",
                `${delay}s`
            );

            petal.style.setProperty(
                "--start-rotation",
                `${rotation}deg`
            );

            petal.style.setProperty(
                "--drift",
                `${drift}px`
            );

            petal.style.setProperty(
                "--petal-opacity",
                opacity
            );

            petal.style.setProperty(
                "--petal-color",
                color
            );

            fragment.appendChild(petal);
        }

        petalLayer.appendChild(fragment);

        // Place behind dashboard content
        document.body.prepend(petalLayer);

        console.log("QUEST 2027 Premium Petals Initialized");
    }


 
    // ======================================
    // 10. INITIALIZE ADMIN PORTAL
    // ======================================

    // Start premium floating petal animation
    initializeFloatingPetals();

    // Load admin data
    loadMarkRecords();
    updateJudgeStatistics();

    console.log("QUEST 2027 Admin Portal Loaded Successfully");

}); // CLOSE DOMContentLoaded EVENT LISTENER
