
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

// INTERACTIVE GRIMOIRE

const grimoireData = {
    herbs: {
        title: "🌿 Herbs & Plants",
        description: "Explore the fascinating world of herbs, their history, traditional uses and folklore.",
        entries: [
            "Lavender – traditionally associated with calm and relaxation.",
            "Rosemary – traditionally associated with remembrance.",
            "Chamomile – traditionally associated with peace."
        ]
    },

    tarot: {
        title: "🔮 Tarot",
        description: "A place to explore tarot cards and their symbolism.",
        entries: [
            "The Fool – new beginnings and possibilities.",
            "The Magician – creativity and resourcefulness.",
            "The High Priestess – intuition and mystery."
        ]
    },

    moon: {
        title: "🌙 Moon Magic",
        description: "Explore the different phases of the moon.",
        entries: [
            "New Moon – reflection and new intentions.",
            "Full Moon – reflection and completion.",
            "Waxing Moon – growth and development."
        ]
    },

    spells: {
        title: "🕯️ Spells & Rituals",
        description: "Your personal space for documenting rituals and intentions.",
        entries: [
            "Write down your intentions.",
            "Record your experiences.",
            "Reflect on what you have learned."
        ]
    }
};

const tabs = document.querySelectorAll(".grimoire-tab");
const content = document.getElementById("grimoire-content");

tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        const category = tab.dataset.category;
        const selected = grimoireData[category];

        tabs.forEach(function(button) {
            button.classList.remove("active");
        });

        tab.classList.add("active");

        content.innerHTML = `
            <h3>${selected.title}</h3>
            <p>${selected.description}</p>
            <ul>
                ${selected.entries.map(entry => `<li>${entry}</li>`).join("")}
            </ul>
        `;

    });

});
