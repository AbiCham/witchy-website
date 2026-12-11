alert("JavaScript is connected!");
/* =========================
   1. ANIMATED STARS
========================= */

const starContainer = document.getElementById("stars");

for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.classList.add("star");
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize = (Math.random() * 8 + 4) + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    starContainer.appendChild(star);
}


/* =========================
   2. RANDOM WISDOM
========================= */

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

if (quoteButton && quoteDisplay) {

    quoteButton.addEventListener("click", function() {

        const randomIndex = Math.floor(Math.random() * quotes.length);

        quoteDisplay.textContent = quotes[randomIndex];

    });

}


/* =========================
   3. GRIMOIRE CONTENT
========================= */

const grimoireData = {

    herbs: {
        title: "🌿 Herbs & Plants",
        description: "Discover plants, their history and folklore.",
        entries: [
            ["Lavender", "Traditionally associated with calm and relaxation."],
            ["Rosemary", "Traditionally associated with remembrance."],
            ["Chamomile", "Traditionally associated with peace."],
            ["Rose", "Often associated with love and beauty."]
        ]
    },

    tarot: {
        title: "🔮 Tarot",
        description: "Explore tarot cards and their symbolism.",
        entries: [
            ["The Fool", "New beginnings and possibilities."],
            ["The Magician", "Creativity and resourcefulness."],
            ["The High Priestess", "Intuition and mystery."],
            ["The Empress", "Nurturing, abundance and creativity."]
        ]
    },

    moon: {
        title: "🌙 Moon Magic",
        description: "Explore the different phases of the moon.",
        entries: [
            ["New Moon", "Reflection and setting intentions."],
            ["Waxing Moon", "Growth and development."],
            ["Full Moon", "Reflection and completion."],
            ["Waning Moon", "Release and letting go."]
        ]
    },

    spells: {
        title: "🕯️ Spells & Rituals",
        description: "A personal space for documenting your rituals and intentions.",
        entries: [
            ["Intentions", "Write down what you hope to focus on."],
            ["Cleansing", "Explore different symbolic cleansing practices."],
            ["Protection", "Document your personal protection rituals."],
            ["Reflection", "Record your experiences and thoughts."]
        ]
    }

};


/* =========================
   4. MAKE GRIMOIRE BUTTONS WORK
========================= */

const tabs = document.querySelectorAll(".grimoire-tab");

const content = document.getElementById("grimoire-content");


tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        // Find the selected category
        const category = tab.dataset.category;

        const selected = grimoireData[category];

        // Remove active styling from all buttons
        tabs.forEach(function(button) {
            button.classList.remove("active");
        });

        // Highlight the clicked button
        tab.classList.add("active");

        // Create the content
        content.innerHTML = `
            <h3>${selected.title}</h3>

            <p>${selected.description}</p>

            <ul class="grimoire-list">

                ${selected.entries.map(function(entry) {
                    return `
                        <li>
                            <strong>${entry[0]}</strong>
                            <p>${entry[1]}</p>
                        </li>
                    `;
                }).join("")}

            </ul>
        `;

    });

});
