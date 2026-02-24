// Typing Effect
const text = "Thank you for being my best friend. Life is better with you. ❤️";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 50);
    }
}

window.onload = function() {
    typeEffect();
}

// Heart Animation Generator
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 500);

// Play music once user clicks anywhere
window.addEventListener("click", function firstClick() {
    const music = document.getElementById("bgMusic");
    if (music.paused) {
        music.play();
        console.log("Music started!"); // optional for testing
    }
    // Remove this listener so it only triggers once
    window.removeEventListener("click", firstClick);
});