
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
        title: "🔮 Tarot Library",
        description: "Explore the 22 cards of the Major Arcana."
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
            ["Cleansing", "Explore symbolic cleansing practices."],
            ["Protection", "Document your personal protection rituals."],
            ["Reflection", "Record your experiences and thoughts."]
        ]
    }

};


/* =========================
   4. TAROT CARD DATABASE
========================= */

const tarotCards = [
    
{
    name: "The Fool",
    number: 0,

    upright: {
        general: "New beginnings, adventure, spontaneity and taking a leap of faith.",
        love: "A new romance, exciting possibilities or approaching love with an open heart.",
        career: "A fresh career opportunity, starting a new project or taking a chance on an unfamiliar path.",
        feelings: "Someone feels curious, excited and open to discovering where things might go.",
        advice: "Embrace new experiences. Trust yourself, but remember to look before you leap."
    },

    reversed: {
        general: "Recklessness, hesitation, fear of the unknown and poor planning.",
        love: "Fear of commitment, emotional immaturity or entering a relationship without thinking things through.",
        career: "Poor planning, missed opportunities or taking unnecessary risks at work.",
        feelings: "Someone may feel uncertain, hesitant or afraid of taking the next step.",
        advice: "Slow down and think about the consequences before making a decision."
    }
},

    {
        name: "The Magician",
        number: 1,
        upright: "Manifestation, creativity, confidence and using your abilities.",
        reversed: "Untapped potential, manipulation and lack of focus."
    },
    {
        name: "The High Priestess",
        number: 2,
        upright: "Intuition, inner wisdom, mystery and spiritual awareness.",
        reversed: "Ignoring intuition, secrets and inner confusion."
    },
    {
        name: "The Empress",
        number: 3,
        upright: "Abundance, nurturing, fertility, beauty and creativity.",
        reversed: "Creative blocks, neglecting yourself and dependence."
    },
    {
        name: "The Emperor",
        number: 4,
        upright: "Structure, authority, stability, leadership and discipline.",
        reversed: "Rigidity, control, stubbornness and lack of discipline."
    },
    {
        name: "The Hierophant",
        number: 5,
        upright: "Tradition, spiritual learning, shared beliefs and guidance.",
        reversed: "Questioning tradition, independence and unconventional beliefs."
    },
    {
        name: "The Lovers",
        number: 6,
        upright: "Love, harmony, meaningful choices and connection.",
        reversed: "Disharmony, imbalance and difficult relationship choices."
    },
    {
        name: "The Chariot",
        number: 7,
        upright: "Determination, ambition, control and moving forward.",
        reversed: "Lack of direction, aggression and loss of control."
    },
    {
        name: "Strength",
        number: 8,
        upright: "Courage, patience, compassion and inner strength.",
        reversed: "Self-doubt, insecurity and feeling overwhelmed."
    },
    {
        name: "The Hermit",
        number: 9,
        upright: "Introspection, solitude, reflection and inner guidance.",
        reversed: "Isolation, loneliness and avoiding self-reflection."
    },
    {
        name: "Wheel of Fortune",
        number: 10,
        upright: "Change, cycles, turning points and unexpected opportunities.",
        reversed: "Resistance to change, delays and feeling out of control."
    },
    {
        name: "Justice",
        number: 11,
        upright: "Truth, fairness, accountability and balanced decisions.",
        reversed: "Unfairness, dishonesty and avoiding responsibility."
    },
    {
        name: "The Hanged Man",
        number: 12,
        upright: "Patience, surrender, new perspectives and letting go.",
        reversed: "Stagnation, resistance and unnecessary delays."
    },
    {
        name: "Death",
        number: 13,
        upright: "Transformation, endings, transitions and new beginnings.",
        reversed: "Resistance to change, fear and holding on to the past."
    },
    {
        name: "Temperance",
        number: 14,
        upright: "Balance, moderation, patience and harmony.",
        reversed: "Imbalance, excess and lack of moderation."
    },
    {
        name: "The Devil",
        number: 15,
        upright: "Attachments, temptation, unhealthy patterns and materialism.",
        reversed: "Breaking free, reclaiming power and recognising unhealthy patterns."
    },
    {
        name: "The Tower",
        number: 16,
        upright: "Sudden change, revelation, upheaval and breaking old structures.",
        reversed: "Avoiding change, delayed upheaval and fear of letting go."
    },
    {
        name: "The Star",
        number: 17,
        upright: "Hope, healing, inspiration and renewed faith.",
        reversed: "Discouragement, self-doubt and loss of hope."
    },
    {
        name: "The Moon",
        number: 18,
        upright: "Dreams, intuition, uncertainty and the subconscious.",
        reversed: "Confusion clearing, hidden truths and facing fears."
    },
    {
        name: "The Sun",
        number: 19,
        upright: "Joy, success, positivity, confidence and vitality.",
        reversed: "Temporary setbacks, unrealistic optimism and low energy."
    },
    {
        name: "Judgement",
        number: 20,
        upright: "Awakening, reflection, forgiveness and important realisations.",
        reversed: "Self-doubt, avoiding reflection and refusing to learn."
    },
    {
        name: "The World",
        number: 21,
        upright: "Completion, achievement, fulfilment and new chapters.",
        reversed: "Lack of closure, unfinished goals and delays."
    }
];

/* =========================
   TAROT CARD IMAGES
========================= */

const tarotImageFiles = [
    "00 Fool.png",
    "01 Magician.png",
    "02 High Priestess.png",
    "03 Empress.png",
    "04 Emperor.png",
    "05 Hierophant.png",
    "06 Lovers.png",
    "07 Chariot.png",
    "08 Strength.png",
    "09 Hermit.png",
    "10 Wheel of Fortune.png",
    "11 Justice.png",
    "12 Hanged Man.png",
    "13 Death.png",
    "14 Temperance.png",
    "15 Devil.png",
    "16 The Tower.png",
    "17 Star.png",
    "18 Moon.png",
    "19 Sun.png",
    "20 Judgement.png",
    "21 World.png"
];

tarotCards.forEach(function(card) {
    card.image =
        "https://commons.wikimedia.org/wiki/Special:FilePath/" +
        encodeURIComponent(tarotImageFiles[card.number]);
});

const allTarotCards = [
    ...tarotCards.map(card => ({
        ...card,
        id: "major-" + card.number,
        arcana: "major",
        suit: "Major Arcana"
    })),
    ...minorArcanaCards
];

/* =========================
   5. DISPLAY TAROT LIBRARY
========================= */


const content = document.getElementById("grimoire-content");

let selectedTarotCard = null;
let tarotOrientation = "upright";
let tarotSearchTerm = "";
let tarotFilter = "all";


function showTarotLibrary(searchTerm = "") {

    tarotSearchTerm = searchTerm;

    const filteredCards = allTarotCards.filter(function(card) {

        const matchesSearch = card.name.toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesFilter =
            tarotFilter === "all" ||
            (tarotFilter === "major" && card.arcana === "major") ||
            card.suit === tarotFilter;

        return matchesSearch && matchesFilter;

    });

    content.innerHTML = `
        <h3>🔮 Tarot Library</h3>

        <p>Explore all 78 tarot cards and discover their meanings.</p>

        <input
            type="text"
            id="tarot-search"
            placeholder="Search for a tarot card..."
            value="${searchTerm}"
        >

        <div class="tarot-filters">
            <button data-filter="all">All Cards</button>
            <button data-filter="major">Major Arcana</button>
            <button data-filter="Cups">Cups</button>
            <button data-filter="Wands">Wands</button>
            <button data-filter="Swords">Swords</button>
            <button data-filter="Pentacles">Pentacles</button>
        </div>

        <p>${filteredCards.length} cards found</p>

        <div class="tarot-grid">

            ${filteredCards.map(function(card) {

                const cardNumber = card.number !== undefined
                    ? card.number
                    : card.rank;

                return `
                    <button class="tarot-card"
                        data-card-id="${card.id}">

                        <span class="tarot-number">
                            ${cardNumber}
                        </span>

                        ${card.image ? `
                            <img
                                class="tarot-card-image"
                                src="${card.image}"
                                alt="${card.name}"
                                loading="lazy"
                            >
                        ` : ""}

                        <strong>${card.name}</strong>

                        <small>${card.suit || card.arcana}</small>

                    </button>
                `;

            }).join("")}

        </div>

        <div id="tarot-details"></div>
    `;

    document.getElementById("tarot-search")
        .addEventListener("input", function() {
            showTarotLibrary(this.value);
        });

    document.querySelectorAll(".tarot-filters button")
        .forEach(function(button) {

            button.addEventListener("click", function() {

                tarotFilter = this.dataset.filter;

                showTarotLibrary(tarotSearchTerm);

            });

        });

    document.querySelectorAll(".tarot-card")
        .forEach(function(button) {

            button.addEventListener("click", function() {

                selectedTarotCard = this.dataset.cardId;

                tarotOrientation = "upright";

                showTarotDetails();

            });

        });

}


function showTarotDetails() {

    const card = allTarotCards.find(function(item) {
        return item.id === selectedTarotCard;
    });

    const details = document.getElementById("tarot-details");

    if (!card || !details) return;

    const meaning = tarotOrientation === "upright"
        ? card.upright
        : card.reversed;
    console.log("Selected card:", card);

    const isDetailedMeaning = typeof meaning === "object";

    const cardMeaning = isDetailedMeaning
        ? `
            <h4>General Meaning</h4>
            <p>${meaning.general}</p>

            <h4>❤️ Love</h4>
            <p>${meaning.love}</p>

            <h4>💼 Career</h4>
            <p>${meaning.career}</p>

            <h4>💭 Feelings</h4>
            <p>${meaning.feelings}</p>

            <h4>✨ Advice</h4>
            <p>${meaning.advice}</p>
        `
        : `<p>${meaning}</p>`;

    const cardNumber = card.number !== undefined
        ? card.number
        : card.rank;

    details.innerHTML = `
        <div class="tarot-detail-card">

            <h3>${card.name}</h3>

            ${card.image ? `
                <img
                    class="tarot-detail-image"
                    src="${card.image}"
                    alt="${card.name}"
                >
            ` : ""}

            <p class="tarot-number">
                ${card.arcana === "major"
                    ? "Major Arcana " + cardNumber
                    : card.suit + " · " + cardNumber}
            </p>

            <div class="tarot-switch">

                <button id="upright-button"
                    class="${tarotOrientation === "upright" ? "active" : ""}">
                    Upright
                </button>

                <button id="reversed-button"
                    class="${tarotOrientation === "reversed" ? "active" : ""}">
                    Reversed
                </button>

            </div>

            <h4>
                ${tarotOrientation === "upright"
                    ? "Upright Meaning"
                    : "Reversed Meaning"}
            </h4>

            ${cardMeaning}

        </div>
    `;

    document.getElementById("upright-button")
        .addEventListener("click", function() {
            tarotOrientation = "upright";
            showTarotDetails();
        });

    document.getElementById("reversed-button")
        .addEventListener("click", function() {
            tarotOrientation = "reversed";
            showTarotDetails();
        });

}


/* =========================
   6. MAKE GRIMOIRE BUTTONS WORK
========================= */

const tabs = document.querySelectorAll(".grimoire-tab");


tabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        const category = tab.dataset.category;

        const selected = grimoireData[category];

        tabs.forEach(function(button) {
            button.classList.remove("active");
        });

        tab.classList.add("active");

        if (category === "tarot") {
            showTarotLibrary();
            return;
        }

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
console.log(minorArcanaCards[0].upright);