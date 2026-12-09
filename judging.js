
/* ==========================================
   QUEST 2027 - JUDGING SYSTEM
   TOP THREE STUDENT RANKING
========================================== */


/* ==========================================
   1. AUTHENTICATION AND ROLE PROTECTION
========================================== */

const isAuthenticated =
    sessionStorage.getItem("questAuthenticated") === "true";

const userRole =
    sessionStorage.getItem("questUserRole");

if (!isAuthenticated || userRole !== "judge") {

    if (isAuthenticated && userRole === "admin") {
        window.location.replace("admin.html");
    } else {
        window.location.replace("login.html");
    }

}


/* ==========================================
   2. RETRIEVE SELECTED COMPETITION
========================================== */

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


/* ==========================================
   3. DOM ELEMENTS
========================================== */

const competitionName =
    document.getElementById("competitionName");

const competitionIcon =
    document.getElementById("competitionIcon");

const eventName =
    document.getElementById("eventName");

const levelName =
    document.getElementById("levelName");

const remarks =
    document.getElementById("remarks");

const submitMarks =
    document.getElementById("submitMarks");

const backButton =
    document.getElementById("backButton");


/* ==========================================
   4. TOP THREE STUDENT CONFIGURATION
========================================== */

const rankingDetails = [

    {
        rank: 1,
        rankName: "First Place",
        marks: 30,
        studentInput: "student1Name",
        schoolInput: "school1Name"
    },

    {
        rank: 2,
        rankName: "Second Place",
        marks: 20,
        studentInput: "student2Name",
        schoolInput: "school2Name"
    },

    {
        rank: 3,
        rankName: "Third Place",
        marks: 10,
        studentInput: "student3Name",
        schoolInput: "school3Name"
    }

];


/* ==========================================
   5. DISPLAY COMPETITION DETAILS
========================================== */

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
        selectedSubEvent.eventName || "Event";

}

if (levelName) {

    levelName.textContent =
        `Level ${selectedSubEvent.level}`;

}


/* ==========================================
   6. GET STUDENT AND SCHOOL DETAILS
========================================== */

function getStudentEntries() {

    return rankingDetails.map(item => {

        const studentInput =
            document.getElementById(item.studentInput);

        const schoolInput =
            document.getElementById(item.schoolInput);

        return {

            rank: item.rank,

            rankName: item.rankName,

            marks: item.marks,

            participantName:
                studentInput?.value.trim() || "",

            schoolName:
                schoolInput?.value.trim() || ""

        };

    });

}


/* ==========================================
   7. VALIDATE TOP THREE STUDENTS
========================================== */

function validateStudentEntries() {

    const students = getStudentEntries();

    for (let i = 0; i < students.length; i++) {

        const student = students[i];

        const studentInput =
            document.getElementById(
                rankingDetails[i].studentInput
            );

        const schoolInput =
            document.getElementById(
                rankingDetails[i].schoolInput
            );

        if (!student.participantName) {

            alert(
                `Please enter the student name for ${student.rankName}.`
            );

            studentInput?.focus();

            return false;

        }

        if (!student.schoolName) {

            alert(
                `Please enter the school name for ${student.rankName}.`
            );

            schoolInput?.focus();

            return false;

        }

    }


    // Prevent the same student from appearing more than once.

    const uniqueStudents = new Set();

    for (const student of students) {

        const uniqueKey =
            `${student.participantName.toLowerCase()}|${student.schoolName.toLowerCase()}`;

        if (uniqueStudents.has(uniqueKey)) {

            alert(
                "The same student from the same school cannot be entered more than once."
            );

            return false;

        }

        uniqueStudents.add(uniqueKey);

    }

    return true;

}


/* ==========================================
   8. LOAD EXISTING MARK RECORDS
========================================== */

function getSavedMarks() {

    try {

        const savedData =
            JSON.parse(localStorage.getItem("questMarks") || "[]");

        return Array.isArray(savedData) ? savedData : [];

    } catch (error) {

        console.error(
            "Unable to load saved marks:",
            error
        );

        return [];

    }

}


/* ==========================================
   CLEAR PREVIOUS RESULTS FOR THIS SUB-EVENT
========================================== */

function clearCurrentSubEventResults() {

    const allMarks = getSavedMarks();

    // Keep records belonging to other sub-events.
    const remainingMarks = allMarks.filter(mark => {

        return !(
            String(mark.eventId) ===
                String(selectedSubEvent.eventId) &&

            String(mark.level) ===
                String(selectedSubEvent.level) &&

            String(mark.subEventName) ===
                String(selectedSubEvent.subEventName)
        );

    });

    // Save remaining records.
    localStorage.setItem(
        "questMarks",
        JSON.stringify(remainingMarks)
    );

}



/* ==========================================
   9. CHECK DUPLICATE SUBMISSIONS
========================================== */

function checkDuplicateStudents(students, existingMarks) {

    for (const student of students) {

        const duplicate = existingMarks.some(mark => {

            return (

                String(mark.participantName || "").toLowerCase() ===
                    student.participantName.toLowerCase() &&

                String(mark.schoolName || "").toLowerCase() ===
                    student.schoolName.toLowerCase() &&

                String(mark.eventId) ===
                    String(selectedSubEvent.eventId) &&

                String(mark.level) ===
                    String(selectedSubEvent.level) &&

                mark.subEventName ===
                    selectedSubEvent.subEventName

            );

        });

        if (duplicate) {

            alert(
                `${student.participantName} from ${student.schoolName} already has a mark record for this sub-event.`
            );

            return false;

        }

    }

    return true;

}


/* ==========================================
   10. DISPLAY SUBMITTED STUDENT RESULTS
   HIGHEST MARKS FIRST
========================================== */

function renderSubmittedResults() {

    const resultsBody =
        document.getElementById("submittedResultsBody");

    const resultsCount =
        document.getElementById("resultsCount");

    if (!resultsBody || !resultsCount) return;


    // Get all saved records.

    const allMarks = getSavedMarks();


    // Filter records for the currently selected sub-event.

    const currentResults = allMarks.filter(mark => {

        return (

            String(mark.eventId) ===
                String(selectedSubEvent.eventId) &&

            String(mark.level) ===
                String(selectedSubEvent.level) &&

            mark.subEventName ===
                selectedSubEvent.subEventName

        );

    });


    // Sort by highest marks first.

    currentResults.sort((a, b) => {

        const marksA = Number(a.finalScore) || 0;

        const marksB = Number(b.finalScore) || 0;

        if (marksB !== marksA) {

            return marksB - marksA;

        }

        return (
            (Number(a.rank) || 999) -
            (Number(b.rank) || 999)
        );

    });


    // Update total student count.

    resultsCount.textContent =
        currentResults.length;


    // Clear existing table rows.

    resultsBody.innerHTML = "";


    // Display empty message if there are no records.

    if (currentResults.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 4;

        cell.className = "empty-results";

        cell.textContent =
            "No student results submitted yet.";

        row.appendChild(cell);

        resultsBody.appendChild(row);

        return;

    }


    // Display sorted student records.

    currentResults.forEach((student, index) => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");

        const schoolCell = document.createElement("td");

        const subEventCell = document.createElement("td");

        const marksCell = document.createElement("td");


        nameCell.textContent =
            `${index + 1}. ${student.participantName || "N/A"}`;

        schoolCell.textContent =
            student.schoolName || "N/A";

        subEventCell.textContent =
            student.subEventName || "N/A";

        marksCell.textContent =
            `${Number(student.finalScore) || 0} / 30`;

        marksCell.className = "marks-scored";


        row.appendChild(nameCell);

        row.appendChild(schoolCell);

        row.appendChild(subEventCell);

        row.appendChild(marksCell);


        resultsBody.appendChild(row);

    });

}


/* ==========================================
   11. SUBMIT TOP THREE MARKS
========================================== */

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


    // Validate student entries only.
    // Judge name and ID are no longer required.

    if (!validateStudentEntries()) {

        return;

    }


    // Collect student entries.

    const students = getStudentEntries();


    // Load previous records.

    const existingMarks = getSavedMarks();


    // Prevent duplicate records.

    if (!checkDuplicateStudents(students, existingMarks)) {

        return;

    }


    // Create one submission ID for all three records.

    const submissionId =
        `QUEST-${Date.now()}`;

    const submittedAt =
        new Date().toISOString();


    // Create three separate student records.

    const newRecords = students.map(student => {

        return {

            id: `${submissionId}-${student.rank}`,

            submissionId: submissionId,

            eventId: selectedSubEvent.eventId,

            eventName:
                selectedSubEvent.eventName || "Event",

            level: selectedSubEvent.level,

            subEventName:
                selectedSubEvent.subEventName,

            subEventIcon:
                selectedSubEvent.subEventIcon || "🏆",


            // Judge details are not collected.

            judgeName: "",

            judgeId: "",


            // Student details.

            participantName:
                student.participantName,

            participantId: "",

            schoolName:
                student.schoolName,


            // Ranking details.

            rank:
                student.rank,

            rankName:
                student.rankName,

            scoringMethod:
                "top-three-ranking",


            // Fixed marks according to position.

            finalScore:
                student.marks,

            manualMarks:
                student.marks,

            criterionMarks: {

                rank: student.rankName,

                position: student.rank,

                awardedMarks: student.marks

            },


            remarks:
                remarks?.value.trim() || "",

            submittedAt:
                submittedAt

        };

    });


    // Save all three records together.

    const updatedMarks = [

        ...existingMarks,

        ...newRecords

    ];


    try {

        localStorage.setItem(

            "questMarks",

            JSON.stringify(updatedMarks)

        );

    } catch (error) {

        console.error(
            "Unable to save mark records:",
            error
        );

        alert(
            "Unable to save the marks. Please check your browser storage."
        );

        return;

    }


    // Refresh results immediately after successful submission.

    renderSubmittedResults();


    // Show success message.

    alert(

        "Top three students submitted successfully!\n\n" +

        "1st Place: 30 Marks\n" +

        "2nd Place: 20 Marks\n" +

        "3rd Place: 10 Marks\n\n" +

        "All three records have been saved."

    );


    // Clear student inputs for another submission.

    rankingDetails.forEach(item => {

        const studentInput =
            document.getElementById(item.studentInput);

        const schoolInput =
            document.getElementById(item.schoolInput);


        if (studentInput) {

            studentInput.value = "";

        }

        if (schoolInput) {

            schoolInput.value = "";

        }

    });


    // Clear remarks if available.

    if (remarks) {

        remarks.value = "";

    }

}


/* ==========================================
   12. SUBMIT BUTTON
========================================== */

if (submitMarks) {

    submitMarks.addEventListener(
        "click",
        saveMarks
    );

}


/* ==========================================
   13. BACK BUTTON
========================================== */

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



/* ==========================================
   15. RESET RESULTS WHEN PAGE OPENS
========================================== */

// Delete previous records for the selected sub-event.
clearCurrentSubEventResults();

// Display an empty results table.
renderSubmittedResults();
