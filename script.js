// Typing Effect
const roles = ["Data Scientist", "Organizational Leader", "Athlete & Coach"];
let i = 0, j = 0, isDeleting = false;
const typingEl = document.getElementById("typing-text");

function typeEffect() {
    const current = roles[i];
    if (isDeleting) {
        typingEl.textContent = current.substring(0, j-1);
        j--;
    } else {
        typingEl.textContent = current.substring(0, j+1);
        j++;
    }
    if (!isDeleting && j === current.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
    } else if (isDeleting && j === 0) {
        isDeleting = false;
        i = (i+1) % roles.length;
        setTimeout(typeEffect, 500);
    } else {
        setTimeout(typeEffect, isDeleting ? 80 : 120);
    }
}
typeEffect();

console.log("CV Pramudita Al Hibrizi siap! 🚀");