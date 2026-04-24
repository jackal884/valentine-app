const noBtn = document.getElementById("noBtn");
const card = document.getElementById("card");

// SAFE movement inside card ONLY
function moveButton() {
    const cardRect = card.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    const padding = 10;

    const maxX = cardRect.width - btnRect.width - padding * 2;
    const maxY = cardRect.height - btnRect.height - padding * 2;

    const x = Math.random() * maxX + padding;
    const y = Math.random() * maxY + padding;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.style.position = "absolute";
}

// desktop + mobile triggers
noBtn.addEventListener("mouseenter", moveButton);

noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault();
    moveButton();
});

// YES action
function yesClick() {
    card.innerHTML = `
        <h2>YAYYY 😭❤️</h2>
        <p>You just made my day 💖</p>
    `;

    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
}

// background controls
function setBG(c1, c2) {
    document.body.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
}

function setCustomColor(color) {
    document.body.style.background = color;
}