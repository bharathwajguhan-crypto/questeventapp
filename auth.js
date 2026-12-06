
/* ==========================================
   QUEST 2026 - AUTHENTICATION SYSTEM
   SEPARATE JUDGE & ADMIN LOGIN
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. HTML ELEMENTS
    // ======================================

    const loginForm = document.getElementById("loginForm");

    const username = document.getElementById("username");

    const password = document.getElementById("password");

    const togglePassword =
        document.getElementById("togglePassword");

    const loginMessage =
        document.getElementById("loginMessage");

    const roleButtons =
        document.querySelectorAll(".role-option");

    const forgotPassword =
        document.getElementById("forgotPassword");

    const loginButton =
        loginForm.querySelector(".login-button");


    // ======================================
    // 2. LOGIN ACCOUNTS
    // ======================================

    const accounts = {

        judge: {
            username: "judge",
            password: "judge1234",
            role: "judge",
            dashboard: "dashboard.html"
        },

        admin: {
            username: "admin",
            password: "admin1234",
            role: "admin",
            dashboard: "admin.html"
        }

    };


    // ======================================
    // 3. SELECTED ROLE
    // ======================================

    let selectedRole = "judge";


    // ======================================
    // 4. ROLE SELECTION
    // ======================================

    roleButtons.forEach(button => {

        button.addEventListener("click", () => {

            roleButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            selectedRole =
                button.dataset.role.toLowerCase();

            username.value = "";
            password.value = "";

            loginMessage.textContent = "";

            loginButton.disabled = false;

            loginButton.style.opacity = "1";

        });

    });


    // ======================================
    // 5. SHOW / HIDE PASSWORD
    // ======================================

    if (togglePassword) {

        togglePassword.addEventListener("click", () => {

            const isPassword =
                password.type === "password";

            password.type = isPassword
                ? "text"
                : "password";

            togglePassword.textContent =
                isPassword ? "◎" : "◉";

            togglePassword.setAttribute(
                "aria-label",
                isPassword
                    ? "Hide password"
                    : "Show password"
            );

        });

    }


    // ======================================
    // 6. LOGIN AUTHENTICATION
    // ======================================

    loginForm.addEventListener("submit", event => {

        event.preventDefault();

        const enteredUsername =
            username.value.trim();

        const enteredPassword =
            password.value;

        loginMessage.style.color = "#ff9292";

        // EMPTY VALIDATION

        if (!enteredUsername || !enteredPassword) {

            loginMessage.textContent =
                "Please enter your username and password.";

            return;

        }


        // GET SELECTED ACCOUNT

        const account = accounts[selectedRole];

        if (!account) {

            loginMessage.textContent =
                "Please select a valid portal.";

            return;

        }


        // VERIFY CREDENTIALS

        if (
            enteredUsername !== account.username ||
            enteredPassword !== account.password
        ) {

            loginMessage.textContent =
                `Invalid ${selectedRole} username or password.`;

            return;

        }


        // ==================================
        // 7. SUCCESSFUL LOGIN
        // ==================================

        loginMessage.style.color = "#79dcb9";

        loginMessage.textContent =
            selectedRole === "judge"
                ? "Judge login successful! Opening Judge Portal..."
                : "Admin login successful! Opening Admin Portal...";


        // CLEAR PREVIOUS SESSION

        sessionStorage.clear();


        // SAVE AUTHENTICATION DETAILS

        sessionStorage.setItem(
            "questAuthenticated",
            "true"
        );

        sessionStorage.setItem(
            "questUserRole",
            account.role
        );

        sessionStorage.setItem(
            "questUsername",
            account.username
        );


        // RESET LOGIN BUTTON

        loginButton.disabled = true;

        loginButton.style.opacity = "0.7";


        // ==================================
        // 8. ROLE-BASED REDIRECTION
        // ==================================

        setTimeout(() => {

            window.location.replace(
                account.dashboard
            );

        }, 800);

    });


    // ======================================
    // 9. FORGOT PASSWORD
    // ======================================

    if (forgotPassword) {

        forgotPassword.addEventListener("click", event => {

            event.preventDefault();

            loginMessage.style.color = "#a99aff";

            loginMessage.textContent =
                "Please contact the QUEST 2026 administrator for password assistance.";

        });

    }


    // ======================================
    // 10. INITIALIZE LOGIN PAGE
    // ======================================

    console.log(
        "QUEST 2026 Authentication System Loaded"
    );

});
