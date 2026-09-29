/* =========================================================
   REFLECTRA — Smart Journal
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeJournal();
    initializePromptButtons();

});


/* ---------------------------------------------------------
   Journal
   --------------------------------------------------------- */

function initializeJournal() {

    const form =
        document.querySelector("#journalForm");

    const textarea =
        document.querySelector("#journalText");

    const characterCount =
        document.querySelector("#characterCount");

    if (textarea && characterCount) {

        textarea.addEventListener("input", () => {

            characterCount.textContent =
                `${textarea.value.length} characters`;

        });

    }


    if (!form) return;

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        const text =
            textarea?.value.trim();

        if (!text) {

            if (window.Reflectra) {
                Reflectra.showToast(
                    "Write a few words before continuing."
                );
            }

            return;
        }

        localStorage.setItem(
            "reflectra_journal",
            text
        );

        window.location.href = "/explore";
    });
}


/* ---------------------------------------------------------
   Reflection Prompts
   --------------------------------------------------------- */

function initializePromptButtons() {

    const prompts =
        document.querySelectorAll("[data-prompt]");

    const textarea =
        document.querySelector("#journalText");

    if (!textarea) return;

    prompts.forEach((prompt) => {

        prompt.addEventListener("click", () => {

            textarea.value =
                prompt.dataset.prompt;

            textarea.focus();

            textarea.dispatchEvent(
                new Event("input")
            );

        });

    });
}