
/* =================================
   TAROT DATABASE
   MINOR ARCANA - SUIT OF CUPS
================================= */

const minorArcanaCards = [

    {
        id: "cups-ace",
        arcana: "minor",
        suit: "Cups",
        rank: "Ace",
        name: "Ace of Cups",

        upright: {
            general: "A new emotional beginning, love, compassion and overflowing feelings.",
            love: "New romance, emotional openness or a fresh start in a relationship.",
            career: "A fulfilling opportunity or a project you genuinely care about.",
            feelings: "Someone may feel affection, warmth or the beginning of romantic interest.",
            advice: "Allow yourself to feel. Be open to new emotional experiences."
        },

        reversed: {
            general: "Emotional blockage, suppressed feelings or difficulty accepting love.",
            love: "Emotional distance, unexpressed affection or disappointment.",
            career: "Feeling uninspired or disconnected from your work.",
            feelings: "Someone may be holding back their emotions or struggling to express them.",
            advice: "Take time to understand your emotions before giving more to others."
        }
    },

    {
        id: "cups-two",
        arcana: "minor",
        suit: "Cups",
        rank: "Two",
        name: "Two of Cups",

        upright: {
            general: "Mutual attraction, partnership, harmony and emotional connection.",
            love: "A balanced relationship, mutual affection or a meaningful connection.",
            career: "A successful partnership, collaboration or supportive professional relationship.",
            feelings: "Mutual interest, affection and a desire to connect.",
            advice: "Build relationships through honesty, respect and mutual effort."
        },

        reversed: {
            general: "Disconnection, imbalance, misunderstandings or broken trust.",
            love: "Relationship tension, unbalanced affection or difficulty communicating.",
            career: "Partnership disagreements or a lack of cooperation.",
            feelings: "Mixed feelings, emotional distance or uncertainty about a connection.",
            advice: "Address imbalances instead of ignoring them."
        }
    },

    {
        id: "cups-three",
        arcana: "minor",
        suit: "Cups",
        rank: "Three",
        name: "Three of Cups",

        upright: {
            general: "Celebration, friendship, community and shared happiness.",
            love: "Enjoyable dating experiences, social connections or celebrating love.",
            career: "Teamwork, recognition and celebrating achievements with colleagues.",
            feelings: "Someone may enjoy your company and feel happy around you.",
            advice: "Make time for friendship, celebration and supportive people."
        },

        reversed: {
            general: "Excess, gossip, social tension or feeling excluded.",
            love: "Outside interference, unclear boundaries or a relationship involving complications.",
            career: "Workplace gossip, poor teamwork or feeling left out.",
            feelings: "Uncertainty about where you fit into someone's social or emotional life.",
            advice: "Protect your boundaries and avoid unnecessary drama."
        }
    },

    {
        id: "cups-four",
        arcana: "minor",
        suit: "Cups",
        rank: "Four",
        name: "Four of Cups",

        upright: {
            general: "Contemplation, boredom, emotional withdrawal and missed opportunities.",
            love: "Dissatisfaction, emotional distance or overlooking someone's affection.",
            career: "Feeling unmotivated or overlooking an interesting opportunity.",
            feelings: "Someone may be withdrawn, distracted or unsure what they want.",
            advice: "Look at your situation from a different perspective."
        },

        reversed: {
            general: "Renewed interest, awareness and willingness to accept opportunities.",
            love: "Becoming emotionally available or reconsidering a connection.",
            career: "Renewed motivation and openness to new possibilities.",
            feelings: "Someone may be becoming more aware of their feelings.",
            advice: "Reconnect with life and consider opportunities you previously ignored."
        }
    },

    {
        id: "cups-five",
        arcana: "minor",
        suit: "Cups",
        rank: "Five",
        name: "Five of Cups",

        upright: {
            general: "Grief, disappointment, regret and focusing on what has been lost.",
            love: "Heartbreak, regret or disappointment in a relationship.",
            career: "A setback, missed opportunity or disappointment at work.",
            feelings: "Someone may feel regret, sadness or disappointment.",
            advice: "Acknowledge your loss, but remember that not everything is lost."
        },

        reversed: {
            general: "Acceptance, emotional recovery, forgiveness and moving forward.",
            love: "Healing after heartbreak or releasing past relationship pain.",
            career: "Recovering from disappointment and recognising new opportunities.",
            feelings: "Someone may be beginning to let go of regret.",
            advice: "Give yourself permission to heal and move forward."
        }
    },

    {
        id: "cups-six",
        arcana: "minor",
        suit: "Cups",
        rank: "Six",
        name: "Six of Cups",

        upright: {
            general: "Nostalgia, childhood memories, kindness and the past.",
            love: "Reconnecting with someone from the past or experiencing familiar affection.",
            career: "Returning to an old project or finding joy in familiar work.",
            feelings: "Someone may remember you fondly or feel nostalgic.",
            advice: "Appreciate your memories without becoming stuck in the past."
        },

        reversed: {
            general: "Living in the past, immaturity or difficulty moving on.",
            love: "Holding on to an old relationship or idealising someone.",
            career: "Outgrowing old habits or needing a new direction.",
            feelings: "Someone may be struggling to separate memories from present feelings.",
            advice: "Focus on who you are becoming rather than who you used to be."
        }
    },

    {
        id: "cups-seven",
        arcana: "minor",
        suit: "Cups",
        rank: "Seven",
        name: "Seven of Cups",

        upright: {
            general: "Choices, imagination, fantasies and many possibilities.",
            love: "Multiple romantic possibilities or unrealistic expectations.",
            career: "Many opportunities but difficulty choosing a direction.",
            feelings: "Someone may be fantasising or feeling uncertain about what they want.",
            advice: "Separate realistic opportunities from wishful thinking."
        },

        reversed: {
            general: "Clarity, realistic decisions and narrowing your options.",
            love: "Understanding what you genuinely want in a relationship.",
            career: "Choosing a direction and focusing on achievable goals.",
            feelings: "Someone may be gaining clarity about their emotions.",
            advice: "Make a decision based on reality rather than fantasy."
        }
    },

    {
        id: "cups-eight",
        arcana: "minor",
        suit: "Cups",
        rank: "Eight",
        name: "Eight of Cups",

        upright: {
            general: "Walking away, emotional growth and searching for deeper meaning.",
            love: "Leaving an emotionally unfulfilling relationship or situation.",
            career: "Moving away from work that no longer provides satisfaction.",
            feelings: "Someone may feel disconnected or believe something is missing.",
            advice: "Have the courage to leave what no longer fulfils you."
        },

        reversed: {
            general: "Fear of leaving, avoidance or returning to an old situation.",
            love: "Difficulty letting go or repeatedly returning to an unhealthy dynamic.",
            career: "Staying in an unsatisfying position because of uncertainty.",
            feelings: "Someone may be conflicted about leaving or staying.",
            advice: "Understand what is keeping you attached before deciding."
        }
    },

    {
        id: "cups-nine",
        arcana: "minor",
        suit: "Cups",
        rank: "Nine",
        name: "Nine of Cups",

        upright: {
            general: "Satisfaction, wishes, pleasure and emotional fulfilment.",
            love: "Feeling happy with your romantic life or enjoying personal independence.",
            career: "Professional satisfaction, achievement and enjoying your success.",
            feelings: "Someone may feel pleased, attracted or emotionally satisfied.",
            advice: "Appreciate what you have while staying connected to your deeper needs."
        },

        reversed: {
            general: "Unfulfilled wishes, dissatisfaction or excessive self-indulgence.",
            love: "Superficial satisfaction or expecting another person to fulfil every need.",
            career: "Success that does not feel as rewarding as expected.",
            feelings: "Someone may enjoy attention but struggle with deeper emotional fulfilment.",
            advice: "Consider what would genuinely make you happy."
        }
    },

    {
        id: "cups-ten",
        arcana: "minor",
        suit: "Cups",
        rank: "Ten",
        name: "Ten of Cups",

        upright: {
            general: "Emotional fulfilment, harmony, family and lasting happiness.",
            love: "A loving relationship, emotional security and shared long-term happiness.",
            career: "A supportive working environment and a healthy work-life balance.",
            feelings: "Someone may imagine a happy and emotionally secure future with you.",
            advice: "Prioritise meaningful connections and lasting emotional wellbeing."
        },

        reversed: {
            general: "Family tension, disharmony or unrealistic expectations of happiness.",
            love: "Relationship conflict or different expectations about the future.",
            career: "Work-life imbalance or tension within a team.",
            feelings: "Someone may feel uncertain about long-term emotional compatibility.",
            advice: "Recognise that healthy happiness does not require perfection."
        }
    },

    {
        id: "cups-page",
        arcana: "minor",
        suit: "Cups",
        rank: "Page",
        name: "Page of Cups",

        upright: {
            general: "Emotional curiosity, creativity, sensitivity and unexpected messages.",
            love: "A sweet romantic gesture, a crush or a new emotional interest.",
            career: "Creative ideas, inspiration or an opportunity to learn.",
            feelings: "Someone may have a crush or gentle feelings they are exploring.",
            advice: "Stay curious and allow yourself to express your emotions."
        },

        reversed: {
            general: "Emotional immaturity, insecurity or creative blocks.",
            love: "Unexpressed feelings, unrealistic romantic expectations or mixed signals.",
            career: "Lack of confidence or difficulty turning ideas into action.",
            feelings: "Someone may struggle to express emotions maturely.",
            advice: "Develop emotional awareness before reacting."
        }
    },

    {
        id: "cups-knight",
        arcana: "minor",
        suit: "Cups",
        rank: "Knight",
        name: "Knight of Cups",

        upright: {
            general: "Romance, charm, imagination and following your heart.",
            love: "Romantic pursuit, affection or someone expressing interest.",
            career: "Following a creative ambition or pursuing meaningful work.",
            feelings: "Someone may feel romantic, affectionate or eager to approach you.",
            advice: "Follow your heart while keeping your expectations realistic."
        },

        reversed: {
            general: "Moodiness, unrealistic romance or emotional inconsistency.",
            love: "Empty promises, mixed signals or romantic disappointment.",
            career: "Unrealistic plans or difficulty following through.",
            feelings: "Someone may be inconsistent or unsure how to express affection.",
            advice: "Look at actions as well as words."
        }
    },

    {
        id: "cups-queen",
        arcana: "minor",
        suit: "Cups",
        rank: "Queen",
        name: "Queen of Cups",

        upright: {
            general: "Compassion, emotional intelligence, intuition and empathy.",
            love: "A caring relationship built on emotional understanding.",
            career: "Using empathy, creativity and intuition in your work.",
            feelings: "Someone may feel deeply caring, affectionate and emotionally connected.",
            advice: "Trust your intuition while maintaining healthy emotional boundaries."
        },

        reversed: {
            general: "Emotional overwhelm, insecurity or neglected boundaries.",
            love: "Emotional dependence, insecurity or difficulty communicating needs.",
            career: "Taking on too much emotional responsibility at work.",
            feelings: "Someone may be overwhelmed or unable to understand their emotions.",
            advice: "Care for yourself as much as you care for others."
        }
    },

    {
        id: "cups-king",
        arcana: "minor",
        suit: "Cups",
        rank: "King",
        name: "King of Cups",

        upright: {
            general: "Emotional maturity, stability, wisdom and compassion.",
            love: "A mature relationship with emotional security and understanding.",
            career: "Calm leadership, diplomacy and handling difficult situations wisely.",
            feelings: "Someone may have deep feelings but express them calmly and carefully.",
            advice: "Balance emotional understanding with clear judgement."
        },

        reversed: {
            general: "Emotional manipulation, instability or suppressed feelings.",
            love: "Emotional unavailability, manipulation or difficulty expressing affection.",
            career: "Poor emotional leadership or allowing feelings to cloud decisions.",
            feelings: "Someone may hide their emotions or struggle to manage them.",
            advice: "Recognise unhealthy emotional patterns and establish boundaries."
        }
    }

];
