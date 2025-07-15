document.addEventListener("DOMContentLoaded", function () {
    const questions = document.querySelectorAll(".faq-question");

    questions.forEach(question => {
        question.addEventListener("click", function () {
            this.classList.toggle("active");

            const answer = this.nextElementSibling;
            const arrow = this.querySelector(".arrow");

            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
                answer.style.padding = "0 15px";
                arrow.style.transform = "rotate(0deg)";
            } else {
                answer.style.maxHeight = answer.scrollHeight + "px";
                answer.style.padding = "15px";
                arrow.style.transform = "rotate(90deg)";
            }
        });
    });
});
function searchFAQ() {
    let input = document.getElementById("faqSearch");
    let clearBtn = document.getElementById("clearSearch");
    let questions = document.querySelectorAll(".faq-item");

    // Show/hide clear button based on input
    clearBtn.style.display = input.value ? "block" : "none";

    let query = input.value.toLowerCase();
    questions.forEach(item => {
        let questionText = item.querySelector(".faq-question span").innerText.toLowerCase();
        item.style.display = questionText.includes(query) ? "block" : "none";
    });
}

// Clears the search input
function clearSearch() {
    let input = document.getElementById("faqSearch");
    input.value = "";
    searchFAQ(); // Refresh the list to show all items
}
function toggleMenu() {
    let menu = document.querySelector(".mobile-menu");
    let overlay = document.querySelector(".overlay");
    let nav = document.querySelector(".nav-links");

    menu.classList.add("active");  // Show sidebar
    overlay.classList.add("active"); // Show overlay
    nav.style.display = "none";  // Hide regular navbar
}

function closeMenu() {
    let menu = document.querySelector(".mobile-menu");
    let overlay = document.querySelector(".overlay");
    let nav = document.querySelector(".nav-links");

    menu.classList.remove("active");  // Hide sidebar
    overlay.classList.remove("active"); // Hide overlay
    nav.style.display = "flex";  // Show regular navbar
}

