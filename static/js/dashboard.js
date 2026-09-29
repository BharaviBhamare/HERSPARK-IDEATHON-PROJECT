/* =========================================================
   REFLECTRA — DASHBOARD LOGIC & INTERACTIVITY
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    initUserProfileAndGreeting();
    initDateDisplay();
    initCheckinState();
    initEnergySlider();
    initEmotionTagToggles();
    initCheckinForm();
    initChartInteractions();
    initPromptShuffle();
    initQuickPromptForm();
});

// Toast notification helper
function showToast(message, type = "success") {
    const container = document.getElementById("reflectra-toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `reflectra-toast toast-${type}`;
    toast.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${message}</span>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 3800);
}

// ─────────────────────────────────────────
// 1. User Profile & Dynamic Greeting
// ─────────────────────────────────────────
function initUserProfileAndGreeting() {
    const storedUser = localStorage.getItem("reflectra_user");
    const user = storedUser ? JSON.parse(storedUser) : { name: "Maya Lin", streak: 7 };

    const userNameEl = document.getElementById("userName");
    const userAvatarEl = document.getElementById("userAvatar");
    const greetingEl = document.getElementById("dynamicGreeting");
    const streakEl = document.getElementById("streakCount");

    const firstName = user.name ? user.name.split(" ")[0] : "Maya";
    if (userNameEl) userNameEl.textContent = user.name || "Maya Lin";
    
    // Initials for avatar
    if (userAvatarEl && user.name) {
        const parts = user.name.trim().split(" ");
        const initials = parts.length > 1 ? (parts[0][0] + parts[1][0]).toUpperCase() : parts[0].substring(0, 2).toUpperCase();
        userAvatarEl.textContent = initials;
    }

    if (streakEl) {
        streakEl.textContent = `${user.streak || 7}-Day Streak`;
    }

    // Time-based greeting
    if (greetingEl) {
        const hour = new Date().getHours();
        let greeting = "Good morning";
        if (hour >= 12 && hour < 17) greeting = "Good afternoon";
        else if (hour >= 17) greeting = "Good evening";
        greetingEl.textContent = `${greeting}, ${firstName}`;
    }
}

// ─────────────────────────────────────────
// 2. Date String
// ─────────────────────────────────────────
function initDateDisplay() {
    const dateEl = document.getElementById("currentDateStr");
    if (!dateEl) return;

    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateFormatted = now.toLocaleDateString('en-US', options);
    dateEl.textContent = `${dateFormatted} · Continuous Traceability`;
}

// ─────────────────────────────────────────
// 3. Check-in State & Status
// ─────────────────────────────────────────
function initCheckinState() {
    const todayKey = "reflectra_checkin_" + new Date().toISOString().split("T")[0];
    const existing = localStorage.getItem(todayKey);

    const statusBadge = document.getElementById("reflectionStatusBadge");
    const statusDot = document.getElementById("statusDot");
    const statusLabel = document.getElementById("statusLabel");
    const cardStatusHeading = document.getElementById("cardStatusHeading");
    const cardStatusDesc = document.getElementById("cardStatusDesc");

    if (existing) {
        const data = JSON.parse(existing);
        if (statusDot) {
            statusDot.className = "status-pulse-dot success";
        }
        if (statusLabel) {
            statusLabel.textContent = `Completed Today (${data.mood.split('&')[0].trim()})`;
        }
        if (cardStatusHeading) cardStatusHeading.textContent = "Check-in Logged";
        if (cardStatusDesc) cardStatusDesc.textContent = `Captured at ${data.time}. Baseline: ${data.mood}.`;
    }
}

// ─────────────────────────────────────────
// 4. Energy Level Slider
// ─────────────────────────────────────────
function initEnergySlider() {
    const slider = document.getElementById("energySlider");
    const label = document.getElementById("energyLabel");

    const labels = {
        "1": "Level 1: Depleted (Needs Rest)",
        "2": "Level 2: Gentle / Low Alertness",
        "3": "Level 3: Moderate / Balanced",
        "4": "Level 4: Sustained & Focused",
        "5": "Level 5: Peak Surge & Energy"
    };

    if (slider && label) {
        slider.addEventListener("input", (e) => {
            const val = e.target.value;
            label.textContent = labels[val] || `Level ${val}`;
        });
    }
}

// ─────────────────────────────────────────
// 5. Emotion Nuance Tag Toggles
// ─────────────────────────────────────────
function initEmotionTagToggles() {
    const container = document.getElementById("emotionTagsList");
    if (!container) return;

    container.addEventListener("click", (e) => {
        if (e.target.classList.contains("tag-btn")) {
            e.target.classList.toggle("active");
        }
    });
}

// ─────────────────────────────────────────
// 6. Check-in Form Submission
// ─────────────────────────────────────────
function initCheckinForm() {
    const form = document.getElementById("dashboardCheckinForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const selectedMood = form.querySelector("input[name='mood']:checked")?.value || "Centered";
        const energyVal = document.getElementById("energySlider")?.value || "4";
        const activeTags = Array.from(document.querySelectorAll("#emotionTagsList .tag-btn.active"))
                                .map(btn => btn.dataset.tag);

        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const checkinData = {
            mood: selectedMood,
            energy: energyVal,
            tags: activeTags,
            time: timeStr,
            date: now.toISOString()
        };

        const todayKey = "reflectra_checkin_" + now.toISOString().split("T")[0];
        localStorage.setItem(todayKey, JSON.stringify(checkinData));

        // Update UI states
        const statusDot = document.getElementById("statusDot");
        const statusLabel = document.getElementById("statusLabel");
        const cardStatusHeading = document.getElementById("cardStatusHeading");
        const cardStatusDesc = document.getElementById("cardStatusDesc");

        if (statusDot) statusDot.className = "status-pulse-dot success";
        if (statusLabel) statusLabel.textContent = `Completed Today (${selectedMood.split('&')[0].trim()})`;
        if (cardStatusHeading) cardStatusHeading.textContent = "Check-in Logged";
        if (cardStatusDesc) cardStatusDesc.textContent = `Captured at ${timeStr}. State: ${selectedMood}.`;

        showToast(`Reflection logged: ${selectedMood} · Energy ${energyVal}/5`);
    });
}

// ─────────────────────────────────────────
// 7. Chart Tooltip & Interactive Nodes
// ─────────────────────────────────────────
function initChartInteractions() {
    const nodes = document.querySelectorAll(".chart-node");
    const tooltip = document.getElementById("chartTooltip");
    if (!tooltip) return;

    nodes.forEach(node => {
        node.addEventListener("mouseenter", (e) => {
            const day = node.getAttribute("data-day");
            const emotion = node.getAttribute("data-emotion");
            const energy = node.getAttribute("data-energy");

            tooltip.querySelector(".tooltip-day").textContent = day;
            tooltip.querySelector(".tooltip-emotion").textContent = emotion;
            tooltip.querySelector(".tooltip-energy").textContent = energy;

            tooltip.style.display = "flex";
            const rect = node.getBoundingClientRect();
            const parentRect = tooltip.parentElement.getBoundingClientRect();
            tooltip.style.left = `${rect.left - parentRect.left + 15}px`;
            tooltip.style.top = `${rect.top - parentRect.top - 45}px`;
        });

        node.addEventListener("mouseleave", () => {
            tooltip.style.display = "none";
        });
    });
}

// ─────────────────────────────────────────
// 8. Guided Prompt Shuffle
// ─────────────────────────────────────────
const PROMPTS_BANK = [
    "What is one expectation you placed on yourself today that you can consciously choose to release before tomorrow?",
    "When did you feel most grounded and steady during the past 24 hours?",
    "What friction or irritation arose today that was actually a signal of tiredness?",
    "Name one boundary that protected your emotional energy this week.",
    "If your body could talk to you without words right now, what would it ask for?",
    "What was one small, uncelebrated win in how you handled a challenge today?"
];

function initPromptShuffle() {
    const btn = document.getElementById("btnShufflePrompt");
    const promptTextEl = document.getElementById("activePromptText");
    if (!btn || !promptTextEl) return;

    let currentIndex = 0;
    btn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % PROMPTS_BANK.length;
        promptTextEl.textContent = PROMPTS_BANK[currentIndex];
        showToast("New guided reflection prompt loaded.", "info");
    });
}

// ─────────────────────────────────────────
// 9. Quick Prompt Form to Journal
// ─────────────────────────────────────────
function initQuickPromptForm() {
    const form = document.getElementById("quickPromptForm");
    const textarea = document.getElementById("quickPromptResponse");
    const previewSnippet = document.getElementById("previewSnippet");
    const previewTitle = document.getElementById("previewTitle");
    const previewDate = document.getElementById("previewDate");

    if (!form || !textarea) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = textarea.value.trim();

        if (!text) {
            showToast("Please write a few thoughts before saving.", "error");
            return;
        }

        const now = new Date();
        const entry = {
            title: "Quick Reflection Response",
            text: text,
            date: "Today at " + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            tag: "Prompt Response"
        };

        localStorage.setItem("reflectra_latest_entry", JSON.stringify(entry));

        // Update preview in DOM
        if (previewTitle) previewTitle.textContent = entry.title;
        if (previewSnippet) previewSnippet.textContent = text;
        if (previewDate) previewDate.textContent = entry.date;

        textarea.value = "";
        showToast("Saved to your reflection journal!");
    });
}
