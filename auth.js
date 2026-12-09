
/* =====================================================
   QUEST 2027 - AUTHENTICATION + LOGIN ANIMATIONS
   Judge Login + Direct Admin Access
===================================================== */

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
        loginForm?.querySelector(".login-button");

    const loginCard =
        document.querySelector(".login-card");

    const background =
        document.querySelector(".background-effects");


    // ======================================
    // 2. JUDGE ACCOUNT
    // ======================================

    const judgeAccount = {
        username: "judge",
        password: "judge1234",
        role: "judge",
        dashboard: "dashboard.html"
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

            selectedRole =
                button.dataset.role.toLowerCase();

            // Update active selection.
            roleButtons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");


            // ==================================
            // DIRECT ADMIN ACCESS
            // ==================================

            if (selectedRole === "admin") {

                // Clear any previous session.
                sessionStorage.clear();

                // Create admin session.
                sessionStorage.setItem(
                    "questAuthenticated",
                    "true"
                );

                sessionStorage.setItem(
                    "questUserRole",
                    "admin"
                );

                sessionStorage.setItem(
                    "questUsername",
                    "admin"
                );

                // Show optional success message.
                if (loginMessage) {
                    loginMessage.style.color = "#438b68";
                    loginMessage.textContent =
                        "Opening Admin Portal...";
                }

                // Open Admin Portal directly.
                window.location.replace("admin.html");

                return;
            }


            // ==================================
            // JUDGE ROLE SELECTION
            // ==================================

            if (selectedRole === "judge") {

                // Clear previous login fields.
                username.value = "";
                password.value = "";

                if (loginMessage) {
                    loginMessage.textContent = "";
                }

                if (loginButton) {
                    loginButton.disabled = false;
                    loginButton.style.opacity = "1";
                }

            }


            // Selection animation.
            button.animate(
                [
                    { transform: "scale(0.96)" },
                    { transform: "scale(1.04)" },
                    { transform: "scale(1)" }
                ],
                {
                    duration: 300,
                    easing: "ease-out"
                }
            );

        });

    });


    // ======================================
    // 5. SHOW / HIDE PASSWORD
    // ======================================

    if (togglePassword && password) {

        togglePassword.addEventListener("click", () => {

            const isPassword =
                password.type === "password";

            password.type = isPassword ? "text" : "password";

            togglePassword.textContent =
                isPassword ? "◎" : "◉";

            togglePassword.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password"
            );

        });

    }


    // ======================================
    // 6. INPUT FOCUS EFFECTS
    // ======================================

    document.querySelectorAll(".input-wrapper input")
        .forEach(input => {

            input.addEventListener("focus", () => {
                input.closest(".input-wrapper")
                    ?.classList.add("input-focused");
            });

            input.addEventListener("blur", () => {
                input.closest(".input-wrapper")
                    ?.classList.remove("input-focused");
            });

        });


    // ======================================
    // 7. BUTTON RIPPLE EFFECT
    // ======================================

    document.querySelectorAll(
        ".login-button, .back-home"
    ).forEach(button => {

        button.addEventListener("click", event => {

            if (
                button.classList.contains("login-button") &&
                button.disabled
            ) {
                return;
            }

            const rect = button.getBoundingClientRect();

            const ripple = document.createElement("span");

            ripple.className = "button-ripple";

            ripple.style.left =
                `${event.clientX - rect.left - 5}px`;

            ripple.style.top =
                `${event.clientY - rect.top - 5}px`;

            button.appendChild(ripple);

            setTimeout(() => ripple.remove(), 700);

        });

    });


    // ======================================
    // 8. FLOATING LIGHT PARTICLES
    // ======================================

    if (
        background &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        for (let i = 0; i < 22; i++) {

            const particle = document.createElement("span");

            particle.className = "login-particle";

            const size = Math.random() * 5 + 3;
            const duration = Math.random() * 8 + 7;
            const delay = Math.random() * 10;
            const drift = Math.random() * 100 - 50;

            particle.style.left =
                `${Math.random() * 100}%`;

            particle.style.bottom =
                `${Math.random() * 30 - 10}%`;

            particle.style.setProperty(
                "--particle-size", `${size}px`
            );

            particle.style.setProperty(
                "--particle-duration", `${duration}s`
            );

            particle.style.setProperty(
                "--particle-drift", `${drift}px`
            );

            particle.style.animationDelay = `${-delay}s`;

            background.appendChild(particle);

        }

    }


    // ======================================
    // 9. SUBTLE 3D CARD EFFECT
    // ======================================

    if (
        loginCard &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        loginCard.addEventListener("pointermove", event => {

            const rect = loginCard.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            loginCard.style.setProperty(
                "--card-rotate-x",
                `${(0.5 - y) * 3}deg`
            );

            loginCard.style.setProperty(
                "--card-rotate-y",
                `${(x - 0.5) * 3}deg`
            );

        });

        loginCard.addEventListener("pointerleave", () => {

            loginCard.style.setProperty("--card-rotate-x", "0deg");
            loginCard.style.setProperty("--card-rotate-y", "0deg");

        });

    }


    // ======================================
    // 10. LOGIN ERROR
    // ======================================

    function showLoginError(message) {

        if (loginMessage) {
            loginMessage.style.color = "#c34e75";
            loginMessage.textContent = message;
        }

        loginCard?.animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-5px)" },
                { transform: "translateX(5px)" },
                { transform: "translateX(-4px)" },
                { transform: "translateX(0)" }
            ],
            {
                duration: 350,
                easing: "ease-in-out"
            }
        );

    }


    // ======================================
    // 11. JUDGE LOGIN AUTHENTICATION
    // ======================================

    if (loginForm) {

        loginForm.addEventListener("submit", event => {

            event.preventDefault();

            // Only judge login is handled here.
            if (selectedRole !== "judge") {
                return;
            }

            const enteredUsername = username.value.trim();
            const enteredPassword = password.value;


            // Empty validation.
            if (!enteredUsername || !enteredPassword) {

                showLoginError(
                    "Please enter your username and password."
                );

                return;

            }


            // Verify judge credentials.
            if (
                enteredUsername !== judgeAccount.username ||
                enteredPassword !== judgeAccount.password
            ) {

                showLoginError(
                    "Invalid judge username or password."
                );

                return;

            }


            // ==================================
            // SUCCESSFUL JUDGE LOGIN
            // ==================================

            if (loginMessage) {

                loginMessage.style.color = "#438b68";

                loginMessage.textContent =
                    "Judge login successful! Opening Judge Portal...";

            }


            // Clear previous session.
            sessionStorage.clear();


            // Create judge session.
            sessionStorage.setItem(
                "questAuthenticated",
                "true"
            );

            sessionStorage.setItem(
                "questUserRole",
                "judge"
            );

            sessionStorage.setItem(
                "questUsername",
                judgeAccount.username
            );


            // Disable login button.
            if (loginButton) {
                loginButton.disabled = true;
                loginButton.style.opacity = "0.7";
            }


            // Success animation.
            loginCard?.animate(
                [
                    { transform: "scale(1)" },
                    { transform: "scale(1.015)" },
                    { transform: "scale(1)" }
                ],
                {
                    duration: 450,
                    easing: "ease-out"
                }
            );


            // Redirect to Judge Dashboard.
            setTimeout(() => {

                window.location.replace(
                    judgeAccount.dashboard
                );

            }, 800);

        });

    }


    // ======================================
    // 12. FORGOT PASSWORD
    // ======================================

    if (forgotPassword) {

        forgotPassword.addEventListener("click", event => {

            event.preventDefault();

            if (loginMessage) {

                loginMessage.style.color = "#9860b4";

                loginMessage.textContent =
                    "Please contact the QUEST 2027 administrator for password assistance.";

            }

        });

    }


    // ======================================
    // 13. INITIALIZE LOGIN PAGE
    // ======================================

    console.log(
        "QUEST 2027 Authentication System Loaded Successfully"
    );

});
