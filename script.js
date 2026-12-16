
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
        title: "🔮 Tarot Library",
        description: "Explore the all 78 Tarot Cards."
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
    upright: {
        general: "Manifestation, confidence, creativity, skill and turning ideas into reality.",
        love: "Strong attraction, exciting communication and creating the relationship you want.",
        career: "New opportunities, ambition and using your talents to succeed.",
        feelings: "Someone feels confident, interested and motivated to pursue a connection.",
        advice: "Recognise your abilities and take action. You have more tools than you think."
    },
    reversed: {
        general: "Manipulation, wasted potential, deception and lack of direction.",
        love: "Someone may be playing games, hiding their intentions or avoiding commitment.",
        career: "Lack of focus, missed opportunities or someone misusing their influence.",
        feelings: "Someone may be attracted but dishonest or unsure how to express themselves.",
        advice: "Be honest with yourself and others. Make sure your actions match your intentions."
    }
},
{
    name: "The High Priestess",
    number: 2,
    upright: {
        general: "Intuition, mystery, inner wisdom and knowledge that has not yet been revealed.",
        love: "A deep emotional connection, unspoken feelings or taking time to understand a relationship.",
        career: "Trusting your instincts, gathering information and observing before making decisions.",
        feelings: "Someone has deep but hidden feelings and may not be ready to express them.",
        advice: "Listen to your intuition. Not everything needs an immediate answer."
    },
    reversed: {
        general: "Ignoring intuition, secrets, confusion and disconnected inner wisdom.",
        love: "Hidden feelings, emotional distance or secrets affecting a relationship.",
        career: "Ignoring warning signs, workplace gossip or missing important information.",
        feelings: "Someone may be suppressing their emotions or struggling to understand them.",
        advice: "Stop ignoring what your instincts are telling you. Seek clarity before acting."
    }
},
{
    name: "The Empress",
    number: 3,
    upright: {
        general: "Abundance, creativity, nurturing, beauty and personal growth.",
        love: "Affection, romance, emotional security and a relationship that can flourish.",
        career: "Creative success, financial growth and projects developing beautifully.",
        feelings: "Someone feels affectionate, attracted and emotionally comfortable with you.",
        advice: "Nurture yourself and what matters to you. Allow good things to grow naturally."
    },
    reversed: {
        general: "Neglect, insecurity, dependence and creative blocks.",
        love: "Feeling unappreciated, becoming overly dependent or neglecting your own needs.",
        career: "Creative frustration, lack of recognition or difficulty developing a project.",
        feelings: "Someone may feel insecure, needy or unable to give affection consistently.",
        advice: "Give yourself the care you give others. Rebuild your confidence and independence."
    }
},
{
    name: "The Emperor",
    number: 4,
    upright: {
        general: "Authority, structure, stability, discipline and leadership.",
        love: "Commitment, loyalty and a relationship built on security and consistency.",
        career: "Leadership, organisation, ambition and building a stable professional future.",
        feelings: "Someone feels protective and serious but may struggle to show vulnerability.",
        advice: "Create structure and take responsibility. Be confident without becoming controlling."
    },
    reversed: {
        general: "Control, rigidity, domination and lack of discipline.",
        love: "Controlling behaviour, emotional unavailability or an imbalance of power.",
        career: "Poor leadership, workplace conflict or excessive need for control.",
        feelings: "Someone may feel guarded, stubborn or afraid of losing control.",
        advice: "Be flexible and question whether your need for control is helping you."
    }
},
{
    name: "The Hierophant",
    number: 5,
    upright: {
        general: "Tradition, spiritual wisdom, shared beliefs and established structures.",
        love: "Traditional commitment, marriage or building a relationship around shared values.",
        career: "Formal education, mentorship, professional guidance and following established systems.",
        feelings: "Someone feels serious about you and may want a traditional, committed connection.",
        advice: "Learn from trusted guidance and consider the values that shape your decisions."
    },
    reversed: {
        general: "Rebellion, questioning traditions and breaking away from expectations.",
        love: "An unconventional relationship, conflicting values or resistance to commitment.",
        career: "Feeling restricted by workplace rules or choosing an unconventional career path.",
        feelings: "Someone may feel conflicted about commitment or worried about others' expectations.",
        advice: "Think independently. Follow your own values instead of blindly following tradition."
    }
},
{
    name: "The Lovers",
    number: 6,
    upright: {
        general: "Love, harmony, meaningful choices and alignment with your values.",
        love: "Mutual attraction, deep connection, romance and an important relationship choice.",
        career: "Partnerships, collaboration and choosing work that reflects your values.",
        feelings: "Someone feels a strong attraction and may see you as an important romantic possibility.",
        advice: "Make choices that align with your heart and your values. Choose honestly."
    },
    reversed: {
        general: "Disharmony, misalignment, indecision and difficult choices.",
        love: "Relationship conflict, unequal feelings or a lack of commitment.",
        career: "Workplace disagreements, poor partnerships or choosing a path that does not suit you.",
        feelings: "Someone may feel uncertain, emotionally disconnected or conflicted about the connection.",
        advice: "Be honest about what you want. Do not sacrifice your values to keep someone."
    }
},
{
    name: "The Chariot",
    number: 7,
    upright: {
        general: "Determination, ambition, control, confidence and forward movement.",
        love: "Taking initiative, overcoming relationship obstacles and moving forward together.",
        career: "Career progress, ambition, achieving goals and overcoming competition.",
        feelings: "Someone feels determined to pursue you or make the connection work.",
        advice: "Stay focused and take control of your direction. Do not let distractions stop you."
    },
    reversed: {
        general: "Lack of direction, aggression, obstacles and loss of control.",
        love: "Relationship struggles, conflicting intentions or trying to force a connection.",
        career: "Delays, lack of motivation or difficulty balancing competing responsibilities.",
        feelings: "Someone may feel frustrated, overwhelmed or unsure how to move forward.",
        advice: "Pause and reconsider your direction. Progress cannot always be forced."
    }
},
{
    name: "Strength",
    number: 8,
    upright: {
        general: "Inner strength, courage, patience, compassion and emotional resilience.",
        love: "A patient and supportive relationship built on trust and understanding.",
        career: "Confidence, perseverance and handling professional challenges calmly.",
        feelings: "Someone feels deeply but is trying to approach their emotions with patience and care.",
        advice: "Be gentle but strong. True strength comes from patience and self-control."
    },
    reversed: {
        general: "Self-doubt, insecurity, emotional weakness and lack of confidence.",
        love: "Jealousy, insecurity or allowing fear to affect a relationship.",
        career: "Feeling incapable, losing motivation or doubting your abilities.",
        feelings: "Someone may feel insecure, vulnerable or afraid of rejection.",
        advice: "Work on your confidence. Do not let fear convince you that you are not enough."
    }
},
{
    name: "The Hermit",
    number: 9,
    upright: {
        general: "Self-reflection, solitude, inner wisdom and spiritual discovery.",
        love: "Taking time alone, understanding your needs or seeking a deeper connection.",
        career: "Independent work, careful planning and discovering your professional purpose.",
        feelings: "Someone may care but need space to understand their emotions.",
        advice: "Take a step back and reconnect with yourself. Your answers may come from within."
    },
    reversed: {
        general: "Isolation, loneliness, avoidance and feeling disconnected.",
        love: "Emotional withdrawal, loneliness or avoiding important relationship conversations.",
        career: "Feeling disconnected at work or refusing helpful advice and collaboration.",
        feelings: "Someone may feel lonely, emotionally unavailable or afraid to open up.",
        advice: "Do not isolate yourself completely. Allow yourself to connect with others."
    }
},
{
    name: "Wheel of Fortune",
    number: 10,
    upright: {
        general: "Change, destiny, cycles, unexpected opportunities and turning points.",
        love: "Unexpected romantic developments, a new chapter or positive changes in a relationship.",
        career: "New opportunities, career changes and circumstances moving in your favour.",
        feelings: "Someone feels that meeting you was meaningful or that the connection is changing.",
        advice: "Accept that life moves in cycles. Stay open to opportunities and unexpected changes."
    },
    reversed: {
        general: "Delays, resistance to change, unexpected setbacks and repeating patterns.",
        love: "Unstable relationship patterns, bad timing or repeated romantic difficulties.",
        career: "Unexpected obstacles, delays or feeling stuck in an unfavourable situation.",
        feelings: "Someone may feel uncertain about the connection or frustrated by circumstances.",
        advice: "Recognise the patterns repeating in your life. Focus on what you can control."
    }
},
{
    name: "Justice",
    number: 11,
    upright: {
        general: "Truth, fairness, accountability, honesty and consequences.",
        love: "Honest communication, balanced relationships and taking responsibility for actions.",
        career: "Fair decisions, contracts, professional accountability and recognition based on merit.",
        feelings: "Someone wants honesty and clarity and may be carefully considering the connection.",
        advice: "Be honest and fair. Accept responsibility for your choices and their consequences."
    },
    reversed: {
        general: "Dishonesty, unfairness, avoidance of responsibility and imbalance.",
        love: "Unfair treatment, dishonesty or refusing to acknowledge relationship problems.",
        career: "Unfair decisions, workplace disputes or avoiding responsibility for mistakes.",
        feelings: "Someone may be hiding the truth or refusing to acknowledge their real emotions.",
        advice: "Look at the situation honestly. Do not avoid accountability or ignore the facts."
    }
},
{
    name: "The Hanged Man",
    number: 12,
    upright: {
        general: "Pause, surrender, patience and seeing situations from a different perspective.",
        love: "Taking a break, reconsidering a relationship or allowing feelings to develop naturally.",
        career: "Waiting for the right opportunity, reconsidering goals or approaching problems differently.",
        feelings: "Someone may have feelings but is waiting, reflecting or unsure what to do next.",
        advice: "Stop forcing an outcome. A change in perspective may reveal what you need."
    },
    reversed: {
        general: "Stagnation, resistance, delays and refusing to let go.",
        love: "Being stuck in an unhealthy situation or waiting for someone who is not making an effort.",
        career: "Feeling trapped, avoiding decisions or wasting time on an unfulfilling path.",
        feelings: "Someone may feel stuck, unwilling to make a decision or unable to move forward.",
        advice: "Recognise when waiting is no longer helping. Take action where you can."
    }
},
{
    name: "Death",
    number: 13,
    upright: {
        general: "Transformation, endings, release and the beginning of a new chapter.",
        love: "The end of an old relationship pattern, major changes or a complete romantic transformation.",
        career: "Leaving an outdated career path, changing jobs or beginning a new professional chapter.",
        feelings: "Someone's feelings may be changing significantly, or they may be letting go of the past.",
        advice: "Allow endings to happen. Releasing what no longer serves you creates room for growth."
    },
    reversed: {
        general: "Resistance to change, fear of endings and holding onto the past.",
        love: "Refusing to move on, repeating unhealthy patterns or resisting necessary relationship changes.",
        career: "Fear of leaving an unsatisfying job or resisting professional change.",
        feelings: "Someone may be holding onto old feelings or afraid of accepting that things have changed.",
        advice: "Stop holding onto what has already reached its end. Give yourself permission to change."
    }
},
{
    name: "Temperance",
    number: 14,
    upright: {
        general: "Balance, patience, moderation, healing and harmony.",
        love: "A peaceful relationship, emotional balance and allowing love to develop at a healthy pace.",
        career: "Cooperation, steady progress and finding a healthy work-life balance.",
        feelings: "Someone feels calm and comfortable with you and wants things to develop naturally.",
        advice: "Find balance and avoid extremes. Give yourself time to heal and grow."
    },
    reversed: {
        general: "Imbalance, impatience, excess and lack of harmony.",
        love: "Relationship tension, emotional extremes or difficulty finding common ground.",
        career: "Poor work-life balance, stress or struggling to cooperate with others.",
        feelings: "Someone may feel emotionally overwhelmed, impatient or conflicted.",
        advice: "Identify where your life feels unbalanced. Slow down and make adjustments."
    }
},
{
    name: "The Devil",
    number: 15,
    upright: {
        general: "Temptation, attachment, unhealthy patterns, materialism and feeling trapped.",
        love: "Intense attraction, obsession, jealousy or a relationship with unhealthy attachments.",
        career: "Being overly focused on money, feeling trapped in a job or dealing with unhealthy workplace dynamics.",
        feelings: "Someone feels strong physical attraction or attachment but may struggle with unhealthy desires.",
        advice: "Recognise what has power over you. Take steps to break patterns that limit your freedom."
    },
    reversed: {
        general: "Breaking free, releasing attachments, reclaiming control and recognising unhealthy patterns.",
        love: "Leaving a toxic relationship, overcoming jealousy or breaking unhealthy emotional attachments.",
        career: "Escaping an unhealthy workplace, setting boundaries or changing limiting beliefs about success.",
        feelings: "Someone may be trying to detach, overcome obsession or free themselves from emotional dependence.",
        advice: "Take back your power. Choose freedom and healthier patterns over temporary comfort."
    }
},
{
    name: "The Tower",
    number: 16,
    upright: {
        general: "Sudden change, revelation, disruption and the collapse of unstable foundations.",
        love: "A major relationship revelation, unexpected changes or the truth coming to light.",
        career: "Unexpected career changes, restructuring or discovering that a professional path is no longer right.",
        feelings: "Someone may feel overwhelmed by sudden realisations or emotions they can no longer ignore.",
        advice: "Do not cling to something built on unstable foundations. Let the truth guide your next steps."
    },
    reversed: {
        general: "Avoiding change, resisting necessary endings and internal upheaval.",
        love: "Avoiding difficult conversations, suppressing relationship problems or fearing a breakup.",
        career: "Resisting workplace changes or delaying a decision that needs to be made.",
        feelings: "Someone may be hiding emotional turmoil or trying to avoid a difficult truth.",
        advice: "Face problems before they grow. Necessary change can prevent greater difficulties later."
    }
},
{
    name: "The Star",
    number: 17,
    upright: {
        general: "Hope, renewal, inspiration, healing and faith in the future.",
        love: "Emotional healing, renewed hope in love and a gentle, supportive connection.",
        career: "Creative inspiration, renewed motivation and confidence in future opportunities.",
        feelings: "Someone feels hopeful, inspired and emotionally drawn to the possibility of a future with you.",
        advice: "Allow yourself to hope again. Trust the healing process and stay true to yourself."
    },
    reversed: {
        general: "Discouragement, insecurity, hopelessness and loss of faith.",
        love: "Difficulty trusting love, emotional disappointment or struggling to open your heart.",
        career: "Low motivation, creative blocks or doubting your professional future.",
        feelings: "Someone may feel discouraged, insecure or uncertain about whether things can work out.",
        advice: "Be patient with yourself. Rebuild your confidence through small, positive steps."
    }
},
{
    name: "The Moon",
    number: 18,
    upright: {
        general: "Illusion, intuition, uncertainty, dreams and hidden emotions.",
        love: "Confusion, mixed signals, unspoken feelings or uncertainty about someone's intentions.",
        career: "Unclear circumstances, hidden information or needing more details before making a decision.",
        feelings: "Someone may feel deeply but be confused, anxious or unable to understand their emotions.",
        advice: "Do not assume everything is as it appears. Give yourself time to find clarity."
    },
    reversed: {
        general: "Revelation, clarity, releasing fears and uncovering hidden truths.",
        love: "Misunderstandings becoming clearer, secrets being revealed or emotional confusion lifting.",
        career: "Discovering the truth about a situation or gaining clarity after uncertainty.",
        feelings: "Someone may be beginning to understand their emotions or reveal what they have been hiding.",
        advice: "Face your fears and seek the truth. Trust your intuition while checking the facts."
    }
},
{
    name: "The Sun",
    number: 19,
    upright: {
        general: "Joy, success, positivity, confidence and clarity.",
        love: "Happiness, warmth, mutual affection and a joyful relationship.",
        career: "Recognition, achievement, confidence and successful projects.",
        feelings: "Someone feels happy around you, genuinely attracted and excited about the connection.",
        advice: "Embrace happiness and let yourself be seen. Celebrate your achievements."
    },
    reversed: {
        general: "Temporary setbacks, unrealistic expectations and reduced confidence.",
        love: "Delays in happiness, unrealistic expectations or difficulty appreciating what is already good.",
        career: "Delayed recognition, temporary frustration or struggling to see your progress.",
        feelings: "Someone may care but feel uncertain, distracted or unable to express their happiness.",
        advice: "Do not let temporary difficulties hide the good things in your life. Adjust your expectations."
    }
},
{
    name: "Judgement",
    number: 20,
    upright: {
        general: "Awakening, self-reflection, forgiveness and important realisations.",
        love: "A second chance, relationship clarity or deciding whether to move forward together.",
        career: "Recognising your true calling, evaluating past decisions and starting a meaningful new chapter.",
        feelings: "Someone may be reflecting on the past and realising how important the connection is.",
        advice: "Learn from your past without letting it define you. Make a conscious decision about your future."
    },
    reversed: {
        general: "Self-doubt, avoidance, harsh self-judgement and refusing to learn from the past.",
        love: "Avoiding relationship decisions, repeating old mistakes or struggling to forgive.",
        career: "Fear of change, ignoring your calling or doubting your professional abilities.",
        feelings: "Someone may be questioning their decisions or avoiding an honest assessment of their emotions.",
        advice: "Stop judging yourself so harshly. Acknowledge the past and give yourself room to grow."
    }
},
{
    name: "The World",
    number: 21,
    upright: {
        general: "Completion, achievement, fulfilment, travel and reaching an important milestone.",
        love: "A fulfilling relationship, emotional completeness or reaching an important stage together.",
        career: "Professional success, completing major goals and receiving recognition for your efforts.",
        feelings: "Someone feels fulfilled by the connection and may see long-term potential.",
        advice: "Celebrate how far you have come. Recognise your achievements and prepare for a new chapter."
    },
    reversed: {
        general: "Lack of closure, unfinished business, delays and incomplete goals.",
        love: "An unresolved relationship, lack of closure or feeling that something is missing.",
        career: "Unfinished projects, delayed success or difficulty reaching professional goals.",
        feelings: "Someone may feel that something is unresolved between you or struggle to move forward.",
        advice: "Finish what you started. Identify what is holding you back and take the final steps toward closure."
    }
}
];   

/* =========================
   TAROT CARD IMAGES
========================= */

const tarotImageFiles = [
    "00_Fool.jpg",
    "01_Magician.jpg",
    "02_High_Priestess.jpg",
    "03_Empress.jpg",
    "04_Emperor.jpg",
    "05_Hierophant.jpg",
    "06_Lovers.jpg",
    "07_Chariot.jpg",
    "08_Strength.jpg",
    "09_Hermit.jpg",
    "10_Wheel_of_Fortune.jpg",
    "11_Justice.jpg",
    "12_Hanged_Man.jpg",
    "13_Death.jpg",
    "14_Temperance.jpg",
    "15_Devil.jpg",
    "16_Tower.jpg",
    "17_Star.jpg",
    "18_Moon.jpg",
    "19_Sun.jpg",
    "20_Judgement.jpg",
    "21_World.jpg"
];

tarotCards.forEach(function(card) {
    card.image =
        "https://raw.githubusercontent.com/mixvlad/TarotCards/main/tarot/rider-waite/720px/" +
        tarotImageFiles[card.number];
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

    

document.querySelectorAll(".tarot-card").forEach(function(button) {
    button.addEventListener("click", function() {
        selectedTarotCard = this.dataset.cardId;
        tarotOrientation = "upright";

        showTarotDetails();

        setTimeout(function() {
            const details = document.getElementById("tarot-details");

            if (details) {
                details.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }, 100);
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

    document.getElementById("tarot-submenu").style.display = "flex";

    document.getElementById("tarot-library-button").classList.add("active");
    document.getElementById("tarot-studio-button").classList.remove("active");

    showTarotLibrary();

    return;
}
document.getElementById("tarot-submenu").style.display = "none";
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
// TAROT READING STUDIO

document.getElementById("tarot-library-button").addEventListener("click", function() {

    this.classList.add("active");
    document.getElementById("tarot-studio-button").classList.remove("active");

    showTarotLibrary();

});


document.getElementById("tarot-studio-button").addEventListener("click", function() {

    this.classList.add("active");
    document.getElementById("tarot-library-button").classList.remove("active");

    content.innerHTML = `
        <div class="tarot-studio">

            <h3>🔮 Tarot Reading Studio</h3>

            <p>
                Welcome to your personal reading space.
                Choose a spread, enter your cards and discover their meanings.
            </p>

            <div id="tarot-spread-area">

    <h4>Choose Your Spread ✨</h4>

    <label for="tarot-spread-select">Reading Type</label>

    <select id="tarot-spread-select">

        <option value="one-card">One Card</option>

        <option value="past-present-future">Past, Present & Future</option>

        <option value="love">Love Reading</option>

        <option value="career">Career Reading</option>

        <option value="decision">Decision Making</option>

        <option value="six-month">Six-Month Spread</option>

    </select>

    <div id="tarot-spread-description">

        <p>A simple reading for guidance and reflection.</p>

    </div>

</div>
        </div>
    `;

});

// TAROT SPREAD DEFINITIONS

const tarotSpreads = {

    "one-card": {
        description: "A simple card for daily guidance.",
        positions: ["Your Message"]
    },

    "past-present-future": {
        description: "Explore how your past connects to your present and future.",
        positions: ["Past", "Present", "Future"]
    },

    "love": {
        description: "Explore your love life, challenges and romantic possibilities.",
        positions: [
            "Your Current Love Life",
            "Past Relationship Influences",
            "What You Need to Address",
            "What You Need to Develop",
            "Likely Outcome"
        ]
    },

    "career": {
        description: "Explore your professional path and opportunities.",
        positions: [
            "Current Career Situation",
            "Your Strengths",
            "Your Challenges",
            "New Opportunities",
            "Career Advice"
        ]
    },

    "decision": {
        description: "Explore the possible paths ahead.",
        positions: [
            "Your Current Situation",
            "Option A",
            "Option A – Possible Outcome",
            "Option B",
            "Option B – Possible Outcome"
        ]
    },

    "six-month": {
        description: "Explore the energy and themes of the next six months.",
        positions: [
            "Month 1",
            "Month 2",
            "Month 3",
            "Month 4",
            "Month 5",
            "Month 6",
            "Overall Outcome"
        ]
    }

};


// CREATE CARD POSITIONS

function updateTarotSpread() {

    const select = document.getElementById("tarot-spread-select");

    if (!select) return;

    const spread = tarotSpreads[select.value];

    const area = document.getElementById("tarot-spread-description");

    area.innerHTML = `
        <p>${spread.description}</p>

        <div class="tarot-card-inputs">

            ${spread.positions.map(function(position, index) {

                return `
                    <div class="tarot-position">

                        <h4>${index + 1}. ${position}</h4>

                        <input
                            type="text"
                            class="tarot-card-name"
                            data-position="${index}"
                            placeholder="Search or type a card name..."
                            list="tarot-card-suggestions"
                        >

                        <select class="tarot-card-orientation">
                            <option value="upright">Upright</option>
                            <option value="reversed">Reversed</option>
                        </select>

                    </div>
                `;

            }).join("")}

        </div>
    `;

    const datalist = document.createElement("datalist");
    datalist.id = "tarot-card-suggestions";

    datalist.innerHTML = allTarotCards.map(function(card) {
        return `<option value="${card.name}"></option>`;
    }).join("");

    area.appendChild(datalist);
}


// SPREAD SELECTOR EVENT

document.addEventListener("change", function(event) {

    if (event.target.id === "tarot-spread-select") {
        updateTarotSpread();
    }

});
