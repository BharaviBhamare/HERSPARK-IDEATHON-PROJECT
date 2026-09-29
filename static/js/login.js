/* =========================================================
   REFLECTRA — AUTHENTICATION & LOGIN LOGIC
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const loginButton = document.getElementById("loginButton");
    const btnSpinner = document.getElementById("btnSpinner");
    const loginMessage = document.getElementById("loginMessage");
    const togglePassword = document.getElementById("togglePassword");
    const demoButton = document.getElementById("demoButton");
    const forgotPassword = document.getElementById("forgotPassword");
    const rememberMe = document.getElementById("rememberMe");

    // Initialize Default Demo Profile if none exists
    if (!localStorage.getItem("reflectra_user")) {
        localStorage.setItem("reflectra_user", JSON.stringify({
            name: "Maya Lin",
            email: "maya.lin@reflectra.org",
            cohort: "Behavioral Track · 2026",
            streak: 7,
            lastCheckin: "Yesterday, 9:15 PM"
        }));
    }

    // ─────────────────────────────────────────
    // TOGGLE PASSWORD VISIBILITY
    // ─────────────────────────────────────────
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", () => {
            const isPassword = passwordInput.type === "password";
            passwordInput.type = isPassword ? "text" : "password";

            const eyeOpen = togglePassword.querySelector(".eye-open");
            const eyeClosed = togglePassword.querySelector(".eye-closed");

            if (eyeOpen && eyeClosed) {
                eyeOpen.style.display = isPassword ? "none" : "block";
                eyeClosed.style.display = isPassword ? "block" : "none";
            }
        });
    }

    // ─────────────────────────────────────────
    // SHOW FEEDBACK MESSAGE
    // ─────────────────────────────────────────
    function showMessage(text, type = "error") {
        if (!loginMessage) return;
        loginMessage.textContent = text;
        loginMessage.className = `feedback-banner show-${type}`;
    }

    function clearMessage() {
        if (!loginMessage) return;
        loginMessage.textContent = "";
        loginMessage.className = "feedback-banner";
    }

    // ─────────────────────────────────────────
    // FORM SUBMIT HANDLER
    // ─────────────────────────────────────────
    if (loginForm) {
        loginForm.addEventListener("submit", async (event) => {
            event.preventDefault();
            clearMessage();

            const email = emailInput.value.trim();
            const password = passwordInput.value.trim();

            if (!email || !password) {
                showMessage("Please enter your email and password to proceed.", "error");
                return;
            }

            // UI Loading state
            loginButton.disabled = true;
            if (btnSpinner) btnSpinner.style.display = "inline-block";
            const btnText = loginButton.querySelector(".button-text");
            if (btnText) btnText.textContent = "Verifying credentials…";

            try {
                const response = await fetch("/api/login", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ email, password })
                });

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Invalid credentials provided.");
                }

                // Successful login
                showMessage("Success! Loading your reflection dashboard…", "success");
                
                // Save user identity for dashboard greeting
                const userDisplayName = email.split("@")[0].replace(".", " ").replace(/\b\w/g, l => l.toUpperCase());
                localStorage.setItem("reflectra_user", JSON.stringify({
                    name: userDisplayName || "Maya Lin",
                    email: email,
                    cohort: "Behavioral Track · 2026",
                    streak: 7,
                    lastCheckin: "Yesterday, 9:15 PM"
                }));

                setTimeout(() => {
                    window.location.href = data.redirect || "/dashboard";
                }, 600);

            } catch (error) {
                showMessage(error.message || "An error occurred while signing in.", "error");
                loginButton.disabled = false;
                if (btnSpinner) btnSpinner.style.display = "none";
                if (btnText) btnText.textContent = "Enter Reflectra Dashboard";
            }
        });
    }

    // ─────────────────────────────────────────
    // ONE-CLICK DEMO SHORTCUT
    // ─────────────────────────────────────────
    if (demoButton) {
        demoButton.addEventListener("click", () => {
            showMessage("Accessing prototype workspace as Maya Lin…", "info");
            localStorage.setItem("reflectra_user", JSON.stringify({
                name: "Maya Lin",
                email: "maya.lin@reflectra.org",
                cohort: "Behavioral Track · 2026",
                streak: 7,
                lastCheckin: "Yesterday, 9:15 PM"
            }));

            setTimeout(() => {
                window.location.href = "/dashboard";
            }, 350);
        });
    }

    // ─────────────────────────────────────────
    // FORGOT PASSWORD
    // ─────────────────────────────────────────
    if (forgotPassword) {
        forgotPassword.addEventListener("click", () => {
            showMessage("Prototype Mode: Password reset link simulated. You can use any test credentials or launch the Demo.", "info");
        });
    }
});