
/* ==========================================
   QUEST 2027 - ADMIN JAVASCRIPT
   ADMIN ACCESS ONLY
   EVENT + SUB-EVENT ORGANIZATION
   HIGHEST MARKS FIRST
   NO DUPLICATE GROUP HEADING ROWS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ======================================
       1. ADMIN AUTHENTICATION
    ====================================== */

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


    /* ======================================
       2. ADMIN INFORMATION
    ====================================== */

    const adminName =
        document.getElementById("adminName");

    if (adminName) {
        adminName.textContent = username || "Admin";
    }


    /* ======================================
       3. EVENT STATISTICS
    ====================================== */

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

    const totalEvents =
        document.getElementById("totalEvents");

    if (totalEvents) {
        totalEvents.textContent =
            String(events.length).padStart(2, "0");
    }


    /* ======================================
       4. GET ALL SAVED MARK RECORDS
    ====================================== */

    function getMarkRecords() {

        try {

            const savedRecords = JSON.parse(
                localStorage.getItem("questMarks") || "[]"
            );

            return Array.isArray(savedRecords)
                ? savedRecords
                : [];

        } catch (error) {

            console.error("Error reading records:", error);
            return [];

        }
    }


    /* ======================================
       5. SAFE TABLE CELL CREATION
    ====================================== */

    function createCell(value, className = "") {

        const cell = document.createElement("td");

        cell.textContent =
            value === undefined ||
            value === null ||
            value === ""
                ? "-"
                : String(value);

        if (className) {
            cell.className = className;
        }

        return cell;
    }


    /* ======================================
       6. DELETE BUTTON
    ====================================== */

    function createDeleteButton(record, originalIndex) {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "delete-record-btn";
        button.title = "Delete this record";

        button.setAttribute(
            "aria-label",
            "Delete this mark record"
        );

        button.innerHTML = `
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
            >
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14H6L5 6"></path>
                <path d="M10 11v6"></path>
                <path d="M14 11v6"></path>
                <path d="M9 6V4h6v2"></path>
            </svg>
        `;

        button.addEventListener("click", () => {

            const confirmDelete = confirm(
                `Delete this mark record?\n\n` +
                `Student: ${record.participantName || "-"}\n` +
                `School: ${record.schoolName || "-"}\n` +
                `Event: ${record.eventName || "-"}\n` +
                `Sub-event: ${record.subEventName || "-"}`
            );

            if (!confirmDelete) return;

            const latestRecords = getMarkRecords();

            let deleteIndex = -1;

            // Find the record using its unique ID.
            if (record.id !== undefined && record.id !== null) {

                deleteIndex = latestRecords.findIndex(item =>
                    String(item.id) === String(record.id)
                );

            } else {

                // Fallback for older records without an ID.
                const candidate = latestRecords[originalIndex];

                if (
                    candidate &&
                    candidate.participantName === record.participantName &&
                    candidate.schoolName === record.schoolName &&
                    candidate.eventName === record.eventName &&
                    candidate.subEventName === record.subEventName &&
                    candidate.finalScore === record.finalScore
                ) {
                    deleteIndex = originalIndex;
                }
            }

            if (deleteIndex === -1) {

                alert("Record not found. Please refresh the page.");

                loadMarkRecords();
                return;
            }

            // Delete only the selected student's record.
            latestRecords.splice(deleteIndex, 1);

            try {

                localStorage.setItem(
                    "questMarks",
                    JSON.stringify(latestRecords)
                );

                loadMarkRecords();

                alert("Mark record deleted successfully.");

            } catch (error) {

                console.error("Delete error:", error);
                alert("Unable to delete this record.");

            }

        });

        const cell = document.createElement("td");

        cell.className = "record-action-cell";
        cell.appendChild(button);

        return cell;
    }


    /* ======================================
       7. CREATE STUDENT RECORD ROW
    ====================================== */

    function createStudentRow(record, originalIndex) {

        const row = document.createElement("tr");

        // Student name
        row.appendChild(
            createCell(record.participantName)
        );

        // School name
        row.appendChild(
            createCell(record.schoolName)
        );

        // Event name
        row.appendChild(
            createCell(record.eventName)
        );

        // Sub-event name
        row.appendChild(
            createCell(record.subEventName)
        );

        // Marks
        const score = Number(record.finalScore);

        const maximumMarks =
            record.scoringMethod === "top-three-ranking"
                ? 30
                : 100;

        const marksText = Number.isFinite(score)
            ? `${score} / ${maximumMarks}`
            : "-";

        row.appendChild(
            createCell(marksText, "marks-cell")
        );

        // Delete button
        row.appendChild(
            createDeleteButton(record, originalIndex)
        );

        return row;
    }


    /* ======================================
       8. SORT RECORDS
       EVENT → SUB-EVENT → HIGHEST MARKS
    ====================================== */

    function sortMarkRecords(records) {

        return records
            .map((record, originalIndex) => ({
                record,
                originalIndex
            }))
            .sort((a, b) => {

                const recordA = a.record;
                const recordB = b.record;

                // First: sort by event name.
                const eventComparison =
                    String(recordA.eventName || "")
                        .localeCompare(
                            String(recordB.eventName || ""),
                            undefined,
                            { sensitivity: "base" }
                        );

                if (eventComparison !== 0) {
                    return eventComparison;
                }

                // Second: sort by sub-event name.
                const subEventComparison =
                    String(recordA.subEventName || "")
                        .localeCompare(
                            String(recordB.subEventName || ""),
                            undefined,
                            { sensitivity: "base" }
                        );

                if (subEventComparison !== 0) {
                    return subEventComparison;
                }

                // Third: highest marks first.
                const marksA =
                    Number(recordA.finalScore) || 0;

                const marksB =
                    Number(recordB.finalScore) || 0;

                return marksB - marksA;

            });
    }


    /* ======================================
       9. DISPLAY ALL MARK RECORDS
       NO EXTRA EVENT / SUB-EVENT HEADINGS
    ====================================== */

    function loadMarkRecords() {

        const records = getMarkRecords();

        const totalMarks =
            document.getElementById("totalMarks");

        const tableBody =
            document.getElementById("marksTableBody");


        // Update total student records.
        if (totalMarks) {

            totalMarks.textContent =
                String(records.length).padStart(2, "0");

        }

        if (!tableBody) return;

        // Clear old table rows.
        tableBody.replaceChildren();


        // Empty table message.
        if (records.length === 0) {

            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.className = "empty";

            cell.textContent =
                "No marks have been submitted yet.";

            row.appendChild(cell);
            tableBody.appendChild(row);

            return;
        }


        // Sort by event, sub-event and marks.
        const sortedRecords =
            sortMarkRecords(records);


        // Display all records directly.
        sortedRecords.forEach(({ record, originalIndex }) => {

            tableBody.appendChild(
                createStudentRow(record, originalIndex)
            );

        });

    }


    /* ======================================
       10. JUDGE STATISTICS
    ====================================== */

    function updateJudgeStatistics() {

        const totalJudges =
            document.getElementById("totalJudges");

        if (totalJudges) {
            totalJudges.textContent = "01";
        }

    }


    /* ======================================
       11. LOGOUT
    ====================================== */

    const logoutButton =
        document.getElementById("logoutButton");

    if (logoutButton) {

        logoutButton.addEventListener("click", () => {

            const confirmLogout =
                confirm("Are you sure you want to logout?");

            if (confirmLogout) {

                sessionStorage.clear();

                window.location.replace("login.html");

            }

        });

    }


    /* ======================================
       12. LIVE UPDATE FROM OTHER TABS
    ====================================== */

    window.addEventListener("storage", event => {

        if (event.key === "questMarks") {
            loadMarkRecords();
        }

    });


    /* ======================================
       13. FLOATING PETAL ANIMATION
    ====================================== */

    function initializeFloatingPetals() {

        if (document.querySelector(".petal-layer")) {
            return;
        }

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        if (reducedMotion.matches) return;

        const petalLayer =
            document.createElement("div");

        petalLayer.className = "petal-layer";

        petalLayer.setAttribute("aria-hidden", "true");

        const petalColors = [
            "#ffc4dc",
            "#d9c5ff",
            "#ffd5b8",
            "#ffffff",
            "#bdefff"
        ];

        const petalCount =
            window.innerWidth <= 600 ? 22 : 40;

        const fragment =
            document.createDocumentFragment();

        for (let i = 0; i < petalCount; i++) {

            const petal =
                document.createElement("span");

            petal.className = "floating-petal";

            const size = Math.random() * 12 + 9;
            const duration = Math.random() * 16 + 15;
            const left = Math.random() * 100;
            const rotation = Math.random() * 360;
            const drift = Math.random() * 200 - 100;
            const opacity = Math.random() * 0.35 + 0.35;

            const color = petalColors[
                Math.floor(Math.random() * petalColors.length)
            ];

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

        document.body.prepend(petalLayer);

    }


    /* ======================================
       14. INITIALIZE ADMIN PORTAL
    ====================================== */

    initializeFloatingPetals();

    loadMarkRecords();

    updateJudgeStatistics();

    console.log(
        "QUEST 2027 Admin Portal Loaded Successfully"
    );

});
