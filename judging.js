
/* =========================================
   QUEST 2026 - JUDGING SYSTEM
   File: judging.js
========================================= */

// =========================================
// 1. AUTHENTICATION AND ROLE PROTECTION
// =========================================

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


// =========================================
// 2. RETRIEVE SELECTED COMPETITION
// =========================================

let selectedSubEvent = null;

try {
    selectedSubEvent = JSON.parse(
        sessionStorage.getItem("questSelectedSubEvent")
    );
} catch (error) {
    selectedSubEvent = null;
}

if (
    !selectedSubEvent ||
    !selectedSubEvent.eventId ||
    !selectedSubEvent.level ||
    !selectedSubEvent.subEventName
) {
    window.location.replace("dashboard.html");
}


// =========================================
// 3. DOM ELEMENTS
// =========================================

const competitionName =
    document.getElementById("competitionName");

const competitionIcon =
    document.getElementById("competitionIcon");

const eventName =
    document.getElementById("eventName");

const levelName =
    document.getElementById("levelName");

const judgeName =
    document.getElementById("judgeName");

const judgeId =
    document.getElementById("judgeId");

const schoolName =
    document.getElementById("schoolName");

const participantName =
    document.getElementById("participantName");

const participantId =
    document.getElementById("participantId");

const criteriaPanel =
    document.getElementById("criteriaPanel");

const manualPanel =
    document.getElementById("manualPanel");

const criteriaList =
    document.getElementById("criteriaList");

const criteriaTotal =
    document.getElementById("criteriaTotal");

const manualMarks =
    document.getElementById("manualMarks");

const remarks =
    document.getElementById("remarks");

const finalScore =
    document.getElementById("finalScore");

const submitMarks =
    document.getElementById("submitMarks");

const backButton =
    document.getElementById("backButton");

const methodButtons =
    document.querySelectorAll("[data-method]");


// =========================================
// 4. DISPLAY COMPETITION DETAILS
// =========================================

if (competitionName) {
    competitionName.textContent =
        selectedSubEvent.subEventName;
}

if (competitionIcon) {
    competitionIcon.textContent =
        selectedSubEvent.subEventIcon || "🏆";
}

if (eventName) {
    eventName.textContent =
        selectedSubEvent.eventName;
}

if (levelName) {
    levelName.textContent =
        `Level ${selectedSubEvent.level}`;
}


// =========================================
// 5. DISPLAY JUDGE DETAILS
// =========================================

const loggedInJudge =
    sessionStorage.getItem("questUsername") || "Judge";

if (judgeName) {
    judgeName.value = loggedInJudge;
}

// Use the logged-in judge username as a prototype ID.
// Replace this with a real judge ID from your backend later.
if (judgeId) {
    judgeId.value = loggedInJudge.toUpperCase();
}


// =========================================
// 6. SCORING METHOD
// =========================================

let currentMethod = "criteria";

function setScoringMethod(method) {

    if (method !== "criteria" && method !== "manual") {
        return;
    }

    currentMethod = method;

    methodButtons.forEach(button => {

        const isActive =
            button.dataset.method === method;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });

    if (criteriaPanel) {
        criteriaPanel.style.display =
            method === "criteria" ? "block" : "none";
    }

    if (manualPanel) {
        manualPanel.style.display =
            method === "manual" ? "block" : "none";
    }

    calculateScore();
}

methodButtons.forEach(button => {

    button.addEventListener("click", () => {
        setScoringMethod(button.dataset.method);
    });

});


// =========================================
// 7. CRITERIA CONFIGURATION
// =========================================

// Default criteria total = 100.
// You can change the criteria names and maximum
// marks according to the competition rules.

const criteria = [
    {
        name: "Content / Performance",
        maxMarks: 40
    },
    {
        name: "Creativity",
        maxMarks: 20
    },
    {
        name: "Presentation",
        maxMarks: 20
    },
    {
        name: "Overall Impact",
        maxMarks: 20
    }
];


// =========================================
// 8. GENERATE CRITERIA INPUTS
// =========================================

function renderCriteria() {

    if (!criteriaList) return;

    criteriaList.innerHTML = "";

    criteria.forEach((item, index) => {

        const wrapper = document.createElement("div");

        wrapper.className = "criteria-item";

        const label = document.createElement("label");

        label.textContent =
            `${item.name} (Maximum ${item.maxMarks})`;

        label.htmlFor = `criterion-${index}`;

        const input = document.createElement("input");

        input.type = "number";
        input.id = `criterion-${index}`;
        input.className = "criterion-input";
        input.min = "0";
        input.max = String(item.maxMarks);
        input.step = "0.5";
        input.placeholder = `Enter marks out of ${item.maxMarks}`;

        input.addEventListener("input", calculateScore);

        wrapper.appendChild(label);
        wrapper.appendChild(input);

        criteriaList.appendChild(wrapper);
    });

}


// =========================================
// 9. CALCULATE FINAL SCORE
// =========================================

function calculateScore() {

    let total = 0;

    if (currentMethod === "criteria") {

        const inputs = document.querySelectorAll(
            ".criterion-input"
        );

        inputs.forEach(input => {

            const value = Number(input.value);

            if (
                input.value !== "" &&
                Number.isFinite(value) &&
                value >= 0 &&
                value <= Number(input.max)
            ) {
                total += value;
            }

        });

        if (criteriaTotal) {
            criteriaTotal.textContent =
                `${total.toFixed(1)} / 100`;
        }

    } else {

        total = Number(manualMarks?.value || 0);

        if (!Number.isFinite(total)) {
            total = 0;
        }
    }

    if (finalScore) {
        finalScore.value = total.toFixed(1);
    }

    return total;
}


// =========================================
// 10. MANUAL MARK INPUT
// =========================================

if (manualMarks) {

    manualMarks.addEventListener("input", () => {

        const value = Number(manualMarks.value);

        if (
            manualMarks.value !== "" &&
            (!Number.isFinite(value) || value < 0 || value > 100)
        ) {
            manualMarks.setCustomValidity(
                "Marks must be between 0 and 100."
            );
        } else {
            manualMarks.setCustomValidity("");
        }

        calculateScore();
    });

}


// =========================================
// 11. VALIDATE PARTICIPANT DETAILS
// =========================================

function validateParticipant() {

    const name = participantName?.value.trim();
    const id = participantId?.value.trim();
    const school = schoolName?.value;

    if (!judgeName?.value.trim()) {
        alert("Please enter the judge name.");
        judgeName?.focus();
        return false;
    }

    if (!judgeId?.value.trim()) {
        alert("Please enter the judge ID.");
        judgeId?.focus();
        return false;
    }

    if (!school) {
        alert("Please select a school.");
        schoolName?.focus();
        return false;
    }

    if (!name) {
        alert("Please enter the participant name.");
        participantName?.focus();
        return false;
    }

    if (!id) {
        alert("Please enter the participant ID.");
        participantId?.focus();
        return false;
    }

    return true;
}


// =========================================
// 12. VALIDATE MARKS
// =========================================

function validateMarks() {

    if (currentMethod === "criteria") {

        const inputs = document.querySelectorAll(
            ".criterion-input"
        );

        for (const input of inputs) {

            if (input.value.trim() === "") {
                alert("Please enter marks for every criterion.");
                input.focus();
                return false;
            }

            const value = Number(input.value);
            const max = Number(input.max);

            if (
                !Number.isFinite(value) ||
                value < 0 ||
                value > max
            ) {
                alert(`Enter a valid mark between 0 and ${max}.`);
                input.focus();
                return false;
            }
        }

    } else {

        if (!manualMarks || manualMarks.value.trim() === "") {
            alert("Please enter the manual marks.");
            manualMarks?.focus();
            return false;
        }

        const value = Number(manualMarks.value);

        if (
            !Number.isFinite(value) ||
            value < 0 ||
            value > 100
        ) {
            alert("Manual marks must be between 0 and 100.");
            manualMarks?.focus();
            return false;
        }
    }

    return true;
}


// =========================================
// 13. LOAD PREVIOUS SUBMISSIONS
// =========================================

function getSavedMarks() {

    try {
        return JSON.parse(
            localStorage.getItem("questMarks") || "[]"
        );
    } catch (error) {
        return [];
    }

}


// =========================================
// 14. SUBMIT MARKS
// =========================================

function saveMarks() {

    // Check authorization again before saving.
    if (
        sessionStorage.getItem("questAuthenticated") !== "true" ||
        sessionStorage.getItem("questUserRole") !== "judge"
    ) {
        alert("You are not authorized to submit marks.");
        window.location.replace("login.html");
        return;
    }

    if (!validateParticipant()) return;

    if (!validateMarks()) return;

    const total = calculateScore();

    if (!Number.isFinite(total) || total < 0 || total > 100) {
        alert("Please enter valid marks between 0 and 100.");
        return;
    }

    const participant = participantId.value.trim();

    const school = schoolName.value;

    const existingMarks = getSavedMarks();

    // Prevent duplicate submissions for the same
    // participant, school and sub-event.
    const duplicate = existingMarks.some(mark =>
        mark.participantId.toLowerCase() === participant.toLowerCase() &&
        mark.schoolName === school &&
        mark.eventId === selectedSubEvent.eventId &&
        mark.level === selectedSubEvent.level &&
        mark.subEventName === selectedSubEvent.subEventName
    );

    if (duplicate) {
        alert(
            "Marks have already been submitted for this participant and competition."
        );
        return;
    }

    // Collect individual criterion marks.
    const criterionMarks = {};

    if (currentMethod === "criteria") {

        document.querySelectorAll(
            ".criterion-input"
        ).forEach((input, index) => {

            criterionMarks[criteria[index].name] =
                Number(input.value);

        });

    }

    const markRecord = {

        id: Date.now(),

        eventId: selectedSubEvent.eventId,
        eventName: selectedSubEvent.eventName,

        level: selectedSubEvent.level,

        subEventName: selectedSubEvent.subEventName,

        judgeName: judgeName.value.trim(),
        judgeId: judgeId.value.trim(),

        schoolName: school,

        participantName: participantName.value.trim(),
        participantId: participant,

        scoringMethod: currentMethod,

        criterionMarks: criterionMarks,

        manualMarks:
            currentMethod === "manual"
                ? Number(manualMarks.value)
                : null,

        finalScore: total,

        remarks: remarks?.value.trim() || "",

        submittedAt: new Date().toISOString()
    };

    // Save to local browser storage.
    // Replace with backend API for multi-device use.
    existingMarks.push(markRecord);

    localStorage.setItem(
        "questMarks",
        JSON.stringify(existingMarks)
    );

    alert("Marks submitted successfully!");

    // Clear participant-specific inputs.
    if (participantName) participantName.value = "";
    if (participantId) participantId.value = "";
    if (remarks) remarks.value = "";
    if (manualMarks) manualMarks.value = "";

    document.querySelectorAll(
        ".criterion-input"
    ).forEach(input => {
        input.value = "";
    });

    calculateScore();

}


// =========================================
// 15. SUBMIT BUTTON
// =========================================

if (submitMarks) {

    submitMarks.addEventListener("click", saveMarks);

}


// =========================================
// 16. BACK BUTTON
// =========================================

if (backButton) {

    backButton.addEventListener("click", () => {

        if (
            sessionStorage.getItem("questAuthenticated") !== "true" ||
            sessionStorage.getItem("questUserRole") !== "judge"
        ) {
            window.location.replace("login.html");
            return;
        }

        window.location.href = "subevents.html";

    });

}


// =========================================
// 17. INITIALIZE JUDGING PAGE
// =========================================

renderCriteria();

setScoringMethod("criteria");
