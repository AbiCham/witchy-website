
// CREATE THE STARS

const starContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.classList.add("star");
    star.innerHTML = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize = (Math.random() * 8 + 4) + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    starContainer.appendChild(star);
}


// RANDOM WISDOM

const quotes = [
    "As above, so below.",
    "Trust the timing of your life.",
    "The moon reminds us that change is beautiful.",
    "Knowledge is its own kind of magic.",
    "Even the darkest night gives way to dawn.",
    "Your journey is yours alone. ✧"
];

const quoteButton = document.getElementById("quoteButton");
const quoteDisplay = document.getElementById("quote");

quoteButton.addEventListener("click", function() {
    const randomIndex = Math.floor(Math.random() * quotes.length);

    quoteDisplay.textContent = quotes[randomIndex];
});
