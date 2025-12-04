/* -------------------------------
   IMAGE SLIDER
-------------------------------- */
const images = [
    "https://via.placeholder.com/800x300?text=Slide+1",
    "https://via.placeholder.com/800x300?text=Slide+2",
    "https://via.placeholder.com/800x300?text=Slide+3"
];

let index = 0;

const slide = document.getElementById("slide");
const nextBtn = document.getElementById("nextBtn");

if (nextBtn) {
    nextBtn.addEventListener("click", function () {
        index = (index + 1) % images.length;
        slide.src = images[index];
    });
}

/* -------------------------------
   CUSTOM FORM VALIDATION
-------------------------------- */
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const output = document.getElementById("formOutput");

        if (name.length < 3) {
            output.textContent = "Name must be at least 3 characters.";
            output.style.color = "red";
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            output.textContent = "Enter a valid email address.";
            output.style.color = "red";
            return;
        }

        if (message.length < 10) {
            output.textContent = "Message must be at least 10 characters.";
            output.style.color = "red";
            return;
        }

        output.textContent = "Message sent successfully!";
        output.style.color = "green";
        form.reset();
    });
}
