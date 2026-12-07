
/* =====================================================
   QUEST 2026 - AUTHENTICATION + LOGIN ANIMATIONS
   Judge & Admin Login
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
        loginForm.querySelector(".login-button");

    const loginCard =
        document.querySelector(".login-card");

    const background =
        document.querySelector(".background-effects");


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
    // 4. ROLE SELECTION ANIMATION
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
            loginMessage.style.color = "#8d55a8";

            loginButton.disabled = false;
            loginButton.style.opacity = "1";

            // Small selection animation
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
    // 6. INPUT FOCUS EFFECTS
    // ======================================

    document.querySelectorAll(".input-wrapper input")
        .forEach(input => {

            input.addEventListener("focus", () => {
                input.closest(".input-wrapper")
                    .classList.add("input-focused");
            });

            input.addEventListener("blur", () => {
                input.closest(".input-wrapper")
                    .classList.remove("input-focused");
            });

        });


    // ======================================
    // 7. BUTTON RIPPLE EFFECT
    // ======================================

    document.querySelectorAll(
        ".login-button, .back-home"
    ).forEach(button => {

        button.addEventListener("click", event => {

            if (button.classList.contains("login-button") &&
                button.disabled) {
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

            setTimeout(() => {
                ripple.remove();
            }, 700);

        });

    });


    // ======================================
    // 8. FLOATING LIGHT PARTICLES
    // ======================================

    if (background &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        for (let i = 0; i < 22; i++) {

            const particle =
                document.createElement("span");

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
                "--particle-size",
                `${size}px`
            );

            particle.style.setProperty(
                "--particle-duration",
                `${duration}s`
            );

            particle.style.setProperty(
                "--particle-drift",
                `${drift}px`
            );

            particle.style.animationDelay =
                `${-delay}s`;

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

            const x =
                (event.clientX - rect.left) / rect.width;

            const y =
                (event.clientY - rect.top) / rect.height;

            const rotateY = (x - 0.5) * 3;
            const rotateX = (0.5 - y) * 3;

            loginCard.style.setProperty(
                "--card-rotate-x",
                `${rotateX}deg`
            );

            loginCard.style.setProperty(
                "--card-rotate-y",
                `${rotateY}deg`
            );

        });

        loginCard.addEventListener("pointerleave", () => {

            loginCard.style.setProperty(
                "--card-rotate-x",
                "0deg"
            );

            loginCard.style.setProperty(
                "--card-rotate-y",
                "0deg"
            );

        });

    }


    // ======================================
    // 10. INPUT ERROR SHAKE
    // ======================================

    function showLoginError(message) {

        loginMessage.style.color = "#c34e75";
        loginMessage.textContent = message;

        loginCard.animate(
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
    // 11. LOGIN AUTHENTICATION
    // ======================================

    loginForm.addEventListener("submit", event => {

        event.preventDefault();

        const enteredUsername =
            username.value.trim();

        const enteredPassword =
            password.value;

        // EMPTY VALIDATION

        if (!enteredUsername || !enteredPassword) {

            showLoginError(
                "Please enter your username and password."
            );

            return;

        }


        // GET SELECTED ACCOUNT

        const account = accounts[selectedRole];

        if (!account) {

            showLoginError(
                "Please select a valid portal."
            );

            return;

        }


        // VERIFY CREDENTIALS

        if (
            enteredUsername !== account.username ||
            enteredPassword !== account.password
        ) {

            showLoginError(
                `Invalid ${selectedRole} username or password.`
            );

            return;

        }


        // ==================================
        // 12. SUCCESSFUL LOGIN
        // ==================================

        loginMessage.style.color = "#438b68";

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


        // SUCCESS ANIMATION

        loginCard.animate(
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


        // ==================================
        // 13. ROLE-BASED REDIRECTION
        // ==================================

        setTimeout(() => {

            window.location.replace(
                account.dashboard
            );

        }, 800);

    });


    // ======================================
    // 14. FORGOT PASSWORD
    // ======================================

    if (forgotPassword) {

        forgotPassword.addEventListener("click", event => {

            event.preventDefault();

            loginMessage.style.color = "#9860b4";

            loginMessage.textContent =
                "Please contact the QUEST 2026 administrator for password assistance.";

        });

    }


    // ======================================
    // 15. INITIALIZE LOGIN PAGE
    // ======================================

    console.log(
        "QUEST 2026 Pastel Authentication System Loaded"
    );

});
