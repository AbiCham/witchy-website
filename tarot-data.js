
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
    },

    /* =================================
       SUIT OF WANDS
    ================================= */

    {
        id: "wands-ace",
        arcana: "minor",
        suit: "Wands",
        rank: "Ace",
        name: "Ace of Wands",
        upright: {
            general: "Inspiration, new beginnings, passion and creative potential.",
            love: "A new attraction, exciting chemistry or renewed passion.",
            career: "A promising opportunity, entrepreneurial idea or exciting project.",
            feelings: "Someone may feel excited, attracted or inspired by you.",
            advice: "Take initiative and explore the opportunities that excite you."
        },
        reversed: {
            general: "Delays, creative blocks, low motivation or unused potential.",
            love: "A lack of passion, hesitation or a connection that struggles to develop.",
            career: "A delayed opportunity or difficulty getting a project started.",
            feelings: "Someone may feel interested but lack the confidence to act.",
            advice: "Rediscover your motivation before rushing into something."
        }
    },

    {
        id: "wands-two",
        arcana: "minor",
        suit: "Wands",
        rank: "Two",
        name: "Two of Wands",
        upright: {
            general: "Planning, future possibilities, ambition and making decisions.",
            love: "Considering the future of a relationship or exploring romantic possibilities.",
            career: "Planning career goals, considering opportunities or expanding your ambitions.",
            feelings: "Someone may be interested but still considering their next move.",
            advice: "Think about the bigger picture and make a deliberate plan."
        },
        reversed: {
            general: "Fear of the unknown, hesitation and lack of planning.",
            love: "Uncertainty about commitment or reluctance to move forward.",
            career: "Playing it safe or struggling to choose a direction.",
            feelings: "Someone may feel uncertain about what they want.",
            advice: "Don't let fear prevent you from considering new possibilities."
        }
    },

    {
        id: "wands-three",
        arcana: "minor",
        suit: "Wands",
        rank: "Three",
        name: "Three of Wands",
        upright: {
            general: "Expansion, progress, exploration and looking towards the future.",
            love: "A relationship developing or looking forward to shared experiences.",
            career: "Growth, long-term opportunities and successful planning.",
            feelings: "Someone may be hopeful about where your connection could go.",
            advice: "Remain open to opportunities beyond your usual surroundings."
        },
        reversed: {
            general: "Delays, obstacles, frustration and limited progress.",
            love: "Different expectations about the future or a connection that feels stuck.",
            career: "Unexpected delays or plans that are not progressing.",
            feelings: "Someone may be uncertain about the future of a connection.",
            advice: "Review your plans and be patient with the process."
        }
    },

    {
        id: "wands-four",
        arcana: "minor",
        suit: "Wands",
        rank: "Four",
        name: "Four of Wands",
        upright: {
            general: "Celebration, stability, belonging and important milestones.",
            love: "Commitment, relationship milestones or a happy shared home.",
            career: "A successful project, supportive workplace or professional celebration.",
            feelings: "Someone may feel comfortable, happy and secure around you.",
            advice: "Celebrate your progress and appreciate your support system."
        },
        reversed: {
            general: "Instability, tension or delayed celebrations.",
            love: "Relationship uncertainty, family tension or difficulties with commitment.",
            career: "Workplace instability or an achievement that feels incomplete.",
            feelings: "Someone may feel uncomfortable or uncertain about stability.",
            advice: "Build a stronger foundation before expecting lasting stability."
        }
    },

    {
        id: "wands-five",
        arcana: "minor",
        suit: "Wands",
        rank: "Five",
        name: "Five of Wands",
        upright: {
            general: "Competition, disagreement, challenges and conflicting opinions.",
            love: "Arguments, jealousy or competing needs within a relationship.",
            career: "Workplace competition, disagreements or challenging collaboration.",
            feelings: "Someone may feel frustrated, defensive or competitive.",
            advice: "Choose your disagreements wisely and communicate clearly."
        },
        reversed: {
            general: "Conflict resolution, compromise or avoiding unnecessary arguments.",
            love: "Making peace after disagreements or avoiding difficult conversations.",
            career: "Reducing workplace tension and finding common ground.",
            feelings: "Someone may want to avoid conflict or restore harmony.",
            advice: "Find constructive ways to resolve tension."
        }
    },

    {
        id: "wands-six",
        arcana: "minor",
        suit: "Wands",
        rank: "Six",
        name: "Six of Wands",
        upright: {
            general: "Recognition, achievement, confidence and public success.",
            love: "Feeling appreciated, being pursued or celebrating relationship progress.",
            career: "Promotion, recognition, success and appreciation for your efforts.",
            feelings: "Someone may admire you and feel proud to be associated with you.",
            advice: "Recognise your achievements and allow yourself to feel confident."
        },
        reversed: {
            general: "Self-doubt, lack of recognition or disappointment.",
            love: "Feeling unappreciated or seeking validation from another person.",
            career: "Overlooked achievements, setbacks or lack of recognition.",
            feelings: "Someone may struggle with insecurity or fear of rejection.",
            advice: "Don't measure your worth entirely through other people's approval."
        }
    },

    {
        id: "wands-seven",
        arcana: "minor",
        suit: "Wands",
        rank: "Seven",
        name: "Seven of Wands",
        upright: {
            general: "Standing your ground, courage, boundaries and perseverance.",
            love: "Defending your relationship or maintaining personal boundaries.",
            career: "Protecting your ideas and standing firm against competition.",
            feelings: "Someone may feel defensive or determined to protect their position.",
            advice: "Stand up for what matters without becoming unnecessarily defensive."
        },
        reversed: {
            general: "Feeling overwhelmed, giving up or struggling to maintain boundaries.",
            love: "Feeling pressured or exhausted by relationship challenges.",
            career: "Burnout, insecurity or difficulty defending your ideas.",
            feelings: "Someone may feel overwhelmed and unsure whether to keep trying.",
            advice: "Recognise when to stand firm and when to conserve your energy."
        }
    },

    {
        id: "wands-eight",
        arcana: "minor",
        suit: "Wands",
        rank: "Eight",
        name: "Eight of Wands",
        upright: {
            general: "Speed, movement, communication and rapid developments.",
            love: "Exciting progress, romantic messages or a relationship moving forward.",
            career: "Fast progress, important communication or exciting developments.",
            feelings: "Someone may feel eager to communicate or move things forward.",
            advice: "Be ready to act when opportunities present themselves."
        },
        reversed: {
            general: "Delays, miscommunication, frustration and lack of direction.",
            love: "Delayed messages, misunderstandings or a connection moving too quickly.",
            career: "Project delays or communication problems.",
            feelings: "Someone may hesitate to reach out or struggle to communicate.",
            advice: "Slow down, clarify misunderstandings and avoid rushing."
        }
    },

    {
        id: "wands-nine",
        arcana: "minor",
        suit: "Wands",
        rank: "Nine",
        name: "Nine of Wands",
        upright: {
            general: "Resilience, persistence, caution and determination.",
            love: "Guarded emotions, relationship challenges or protecting your heart.",
            career: "Persevering through difficulties despite feeling exhausted.",
            feelings: "Someone may care but remain cautious because of past experiences.",
            advice: "Protect your boundaries while remembering that not every situation is a threat."
        },
        reversed: {
            general: "Exhaustion, defensiveness, vulnerability or giving up.",
            love: "Emotional walls, relationship fatigue or fear of being hurt again.",
            career: "Burnout and struggling to continue under pressure.",
            feelings: "Someone may feel emotionally exhausted or unwilling to be vulnerable.",
            advice: "Rest and reconsider whether you are carrying too much."
        }
    },

    {
        id: "wands-ten",
        arcana: "minor",
        suit: "Wands",
        rank: "Ten",
        name: "Ten of Wands",
        upright: {
            general: "Responsibilities, burdens, pressure and carrying too much.",
            love: "A relationship feeling demanding or one person carrying most responsibilities.",
            career: "Heavy workloads, pressure and too many responsibilities.",
            feelings: "Someone may feel overwhelmed by the situation or their emotions.",
            advice: "Delegate, establish boundaries and stop carrying everything alone."
        },
        reversed: {
            general: "Releasing burdens, asking for help or avoiding responsibilities.",
            love: "Letting go of unhealthy relationship pressure or refusing to address problems.",
            career: "Learning to manage your workload or struggling to meet obligations.",
            feelings: "Someone may be ready to release emotional pressure.",
            advice: "Identify which responsibilities are truly yours to carry."
        }
    },

    {
        id: "wands-page",
        arcana: "minor",
        suit: "Wands",
        rank: "Page",
        name: "Page of Wands",
        upright: {
            general: "Curiosity, enthusiasm, exploration and exciting new ideas.",
            love: "Flirting, playful attraction or the excitement of a new connection.",
            career: "Creative inspiration, learning and exploring new opportunities.",
            feelings: "Someone may feel curious, excited or attracted to you.",
            advice: "Explore your interests and don't be afraid to experiment."
        },
        reversed: {
            general: "Lack of direction, immaturity or delayed inspiration.",
            love: "Inconsistent flirting, unreliable interest or emotional immaturity.",
            career: "Unfocused ideas or difficulty committing to a project.",
            feelings: "Someone may be interested but act inconsistently.",
            advice: "Turn enthusiasm into a realistic plan."
        }
    },

    {
        id: "wands-knight",
        arcana: "minor",
        suit: "Wands",
        rank: "Knight",
        name: "Knight of Wands",
        upright: {
            general: "Adventure, ambition, confidence, passion and bold action.",
            love: "Intense attraction, exciting romance or passionate pursuit.",
            career: "Ambition, taking risks and pursuing exciting opportunities.",
            feelings: "Someone may feel strong attraction and excitement.",
            advice: "Take bold action, but consider the consequences first."
        },
        reversed: {
            general: "Impulsiveness, impatience, inconsistency and recklessness.",
            love: "Unstable attraction, hot-and-cold behaviour or fear of commitment.",
            career: "Rushing into decisions or abandoning projects too quickly.",
            feelings: "Someone may feel attracted but struggle with consistency.",
            advice: "Avoid confusing excitement with long-term commitment."
        }
    },

    {
        id: "wands-queen",
        arcana: "minor",
        suit: "Wands",
        rank: "Queen",
        name: "Queen of Wands",
        upright: {
            general: "Confidence, independence, charisma, creativity and determination.",
            love: "Magnetic attraction, confidence and maintaining your independence in love.",
            career: "Leadership, creativity, visibility and confidence in your abilities.",
            feelings: "Someone may find you attractive, inspiring and captivating.",
            advice: "Own your confidence and pursue what genuinely excites you."
        },
        reversed: {
            general: "Insecurity, jealousy, self-doubt or seeking attention.",
            love: "Possessiveness, jealousy or insecurity within a relationship.",
            career: "Lack of confidence or feeling threatened by competition.",
            feelings: "Someone may feel intimidated, insecure or jealous.",
            advice: "Reconnect with your self-worth instead of comparing yourself to others."
        }
    },

    {
        id: "wands-king",
        arcana: "minor",
        suit: "Wands",
        rank: "King",
        name: "King of Wands",
        upright: {
            general: "Vision, leadership, ambition, courage and inspiration.",
            love: "A confident partner, passionate commitment and shared ambitions.",
            career: "Entrepreneurship, leadership and pursuing long-term goals.",
            feelings: "Someone may feel passionate, confident and serious about pursuing a connection.",
            advice: "Lead with confidence while remaining responsible and considerate."
        },
        reversed: {
            general: "Arrogance, impulsiveness, domination or unrealistic ambition.",
            love: "Controlling behaviour, ego conflicts or inconsistent commitment.",
            career: "Poor leadership, impatience or misuse of authority.",
            feelings: "Someone may feel strongly but struggle with pride or control.",
            advice: "Use your influence responsibly and avoid letting your ego make decisions."
        }
    },

{
    id: "ace-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Ace",
    name: "Ace of Swords",
    upright: {
        general: "A breakthrough, mental clarity, truth, and a new perspective. A situation becomes easier to understand.",
        love: "Honest conversations and clarity about what you want from a relationship. A new connection may begin through communication.",
        career: "A new idea, intellectual opportunity, or breakthrough at work. Clear thinking helps you solve a difficult problem.",
        feelings: "Someone may feel curious, mentally stimulated, or eager to understand you. Their feelings are becoming clearer.",
        advice: "Seek the truth, communicate honestly, and make decisions using logic as well as intuition."
    },
    reversed: {
        general: "Confusion, misunderstandings, unclear thinking, or difficulty recognizing the truth.",
        love: "Miscommunication, dishonesty, or uncertainty about where a relationship is going.",
        career: "Poor planning, unclear expectations, or difficulty communicating ideas at work.",
        feelings: "Someone may be confused about their feelings or struggling to express them.",
        advice: "Slow down before making decisions. Check the facts and avoid jumping to conclusions."
    }
},
{
    id: "two-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Two",
    name: "Two of Swords",
    upright: {
        general: "Indecision, avoidance, and being caught between two choices. You may be refusing to face something.",
        love: "Emotional guardedness or uncertainty about a relationship. Someone may be avoiding an important conversation.",
        career: "A difficult decision involving two opportunities or directions. You may need more information before choosing.",
        feelings: "Someone may be conflicted, emotionally closed off, or unsure how to approach you.",
        advice: "Stop avoiding the decision. Give yourself time to consider your options, then choose."
    },
    reversed: {
        general: "A decision can no longer be postponed. Confusion begins to clear, or hidden information comes to light.",
        love: "An emotional stalemate may end. Difficult conversations or previously avoided truths need attention.",
        career: "You may finally make a decision after a period of uncertainty, although pressure could influence you.",
        feelings: "Someone may be overwhelmed by their emotions and beginning to recognize what they truly feel.",
        advice: "Face what you have been avoiding. Even an uncomfortable decision can bring relief."
    }
},
{
    id: "three-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Three",
    name: "Three of Swords",
    upright: {
        general: "Heartbreak, disappointment, grief, and painful truths. Something may hurt, but acknowledging it allows healing.",
        love: "Emotional pain, separation, betrayal, or disappointment in love. Honest communication is necessary.",
        career: "Workplace disappointment, criticism, or conflict with colleagues. A situation may not meet your expectations.",
        feelings: "Someone may feel hurt, disappointed, rejected, or emotionally distant.",
        advice: "Allow yourself to feel and process your emotions. Healing begins when you stop denying your pain."
    },
    reversed: {
        general: "Healing, forgiveness, emotional recovery, and gradually releasing past pain.",
        love: "Recovering from heartbreak, rebuilding trust, or finally letting go of an unhealthy connection.",
        career: "Moving past professional disappointment or resolving tension at work.",
        feelings: "Someone may still be hurting but is beginning to recover emotionally.",
        advice: "Give yourself permission to heal. Do not rush recovery or hold onto pain unnecessarily."
    }
},
{
    id: "four-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Four",
    name: "Four of Swords",
    upright: {
        general: "Rest, recovery, reflection, and taking a break from stressful situations.",
        love: "A period of distance or quiet reflection in a relationship. Someone may need emotional space.",
        career: "Taking time off, avoiding burnout, or stepping back to reconsider your professional direction.",
        feelings: "Someone may care but need space to process their emotions.",
        advice: "Rest before taking action. You do not need to solve everything immediately."
    },
    reversed: {
        general: "Restlessness, exhaustion, burnout, or difficulty allowing yourself to rest.",
        love: "Returning to a relationship after distance or feeling impatient about a lack of progress.",
        career: "Overworking yourself or returning to responsibilities before you are ready.",
        feelings: "Someone may be restless, overwhelmed, or struggling to find emotional peace.",
        advice: "Recognize when you need a break. Pushing yourself harder is not always the answer."
    }
},
{
    id: "five-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Five",
    name: "Five of Swords",
    upright: {
        general: "Conflict, competition, tension, and winning at the expense of others. A disagreement may leave everyone unhappy.",
        love: "Arguments, manipulation, resentment, or power struggles within a relationship.",
        career: "Office politics, unhealthy competition, or conflict with coworkers.",
        feelings: "Someone may feel defensive, resentful, or more concerned with being right than understanding you.",
        advice: "Consider whether winning an argument is worth damaging a relationship. Choose your battles."
    },
    reversed: {
        general: "Reconciliation, regret, forgiveness, or deciding to walk away from unnecessary conflict.",
        love: "Making peace after arguments, apologizing, or recognizing unhealthy relationship patterns.",
        career: "Resolving workplace tension or choosing cooperation instead of competition.",
        feelings: "Someone may regret their actions and want to make things right.",
        advice: "Take responsibility for your part in conflicts and decide whether reconciliation is healthy."
    }
},
{
    id: "six-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Six",
    name: "Six of Swords",
    upright: {
        general: "Moving on, transition, recovery, and leaving difficult situations behind.",
        love: "Moving beyond relationship difficulties or transitioning into a calmer phase of love.",
        career: "Changing jobs, moving into a better working environment, or leaving a stressful position.",
        feelings: "Someone may be emotionally distancing themselves to find peace or move forward.",
        advice: "Accept that moving forward sometimes means leaving familiar situations behind."
    },
    reversed: {
        general: "Resistance to change, unresolved problems, or difficulty moving on from the past.",
        love: "Repeating old relationship patterns or struggling to leave an unhealthy connection.",
        career: "Feeling stuck in a job or resisting a necessary professional change.",
        feelings: "Someone may be unable to let go of the past, even when they want to move forward.",
        advice: "Identify what is keeping you stuck. You cannot move forward while refusing to address unresolved issues."
    }
},
{
    id: "seven-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Seven",
    name: "Seven of Swords",
    upright: {
        general: "Secrecy, strategy, deception, and acting independently. Someone may not be showing their full intentions.",
        love: "Avoidance, hidden information, dishonesty, or keeping secrets in a relationship.",
        career: "Working strategically, protecting your ideas, or dealing with dishonesty in the workplace.",
        feelings: "Someone may be hiding their feelings or avoiding direct communication.",
        advice: "Pay attention to actions rather than promises. Be strategic, but do not compromise your integrity."
    },
    reversed: {
        general: "Secrets coming out, admitting the truth, guilt, or recognizing your own dishonest behavior.",
        love: "Confessions, revealing hidden feelings, or confronting dishonesty in a relationship.",
        career: "Being exposed for questionable actions or deciding to work more transparently.",
        feelings: "Someone may want to confess something or stop hiding their emotions.",
        advice: "Be honest with yourself and others. Avoidance will not make the situation disappear."
    }
},
{
    id: "eight-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Eight",
    name: "Eight of Swords",
    upright: {
        general: "Feeling trapped, restricted, powerless, or limited by your own fears and beliefs.",
        love: "Feeling stuck in a relationship or believing you have no options when it comes to love.",
        career: "Feeling trapped in an unsatisfying job or doubting your ability to pursue something better.",
        feelings: "Someone may feel intimidated, insecure, or unable to express their emotions.",
        advice: "Question the beliefs that make you feel powerless. You may have more options than you realize."
    },
    reversed: {
        general: "Breaking free, regaining confidence, recognizing choices, and releasing limiting beliefs.",
        love: "Escaping unhealthy relationship patterns or becoming more confident about your romantic choices.",
        career: "Finding a way out of a restrictive work situation or overcoming self-doubt.",
        feelings: "Someone may be slowly overcoming insecurity and becoming more open.",
        advice: "Take small steps toward freedom. You do not have to change everything at once."
    }
},
{
    id: "nine-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Nine",
    name: "Nine of Swords",
    upright: {
        general: "Anxiety, worry, guilt, sleepless nights, and overwhelming thoughts.",
        love: "Worrying about a relationship, fear of rejection, or overthinking someone's intentions.",
        career: "Work-related stress, fear of failure, or worrying excessively about responsibilities.",
        feelings: "Someone may be anxious about their feelings or afraid of how a situation will develop.",
        advice: "Do not let imagined worst-case scenarios control you. Seek support and separate facts from fears."
    },
    reversed: {
        general: "Beginning to recover from anxiety, releasing guilt, or confronting fears that have been hidden.",
        love: "Letting go of romantic anxiety or beginning to communicate about relationship worries.",
        career: "Learning to manage stress or realizing that a professional problem is not as hopeless as it seemed.",
        feelings: "Someone may be slowly overcoming emotional anxiety but still struggle with vulnerability.",
        advice: "Be gentle with yourself. Address your worries instead of allowing them to grow in silence."
    }
},
{
    id: "ten-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Ten",
    name: "Ten of Swords",
    upright: {
        general: "A painful ending, betrayal, exhaustion, or reaching the end of a difficult cycle.",
        love: "A breakup, deep disappointment, or realizing that a relationship cannot continue as it is.",
        career: "A professional setback, job ending, or reaching a point of complete exhaustion.",
        feelings: "Someone may feel defeated, hurt, or believe that a situation has reached its end.",
        advice: "Accept what has ended. You cannot change the past, but you can choose what happens next."
    },
    reversed: {
        general: "Recovery, survival, regeneration, and slowly finding the strength to begin again.",
        love: "Healing after heartbreak or deciding whether a damaged relationship can genuinely recover.",
        career: "Recovering from professional failure, burnout, or a difficult working environment.",
        feelings: "Someone may be trying to recover from emotional pain and regain hope.",
        advice: "Do not define your future by one painful experience. Allow yourself to rebuild."
    }
},
{
    id: "page-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Page",
    name: "Page of Swords",
    upright: {
        general: "Curiosity, new ideas, observation, learning, and a desire to discover the truth.",
        love: "Curiosity about someone, frequent communication, or wanting to understand a romantic interest better.",
        career: "Studying, researching, learning new skills, and approaching work with curiosity.",
        feelings: "Someone may be interested in you but still observing from a distance.",
        advice: "Stay curious, ask questions, and gather information before making assumptions."
    },
    reversed: {
        general: "Gossip, scattered thinking, immaturity, or communicating without considering the consequences.",
        love: "Mixed signals, immature communication, or excessive monitoring of someone's behavior.",
        career: "Poor communication, lack of preparation, or difficulty concentrating on learning.",
        feelings: "Someone may be curious but immature, nervous, or unsure how to approach you.",
        advice: "Think before you speak. Use curiosity to understand, not to invade someone's privacy."
    }
},
{
    id: "knight-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Knight",
    name: "Knight of Swords",
    upright: {
        general: "Ambition, determination, fast action, confidence, and pursuing goals without hesitation.",
        love: "A direct romantic approach, intense communication, or someone rushing toward a connection.",
        career: "Taking initiative, pursuing ambitious goals, and making quick professional decisions.",
        feelings: "Someone may feel strongly motivated to approach you or express their thoughts.",
        advice: "Be decisive, but make sure your speed does not cause unnecessary mistakes."
    },
    reversed: {
        general: "Impulsiveness, aggression, impatience, or acting without thinking through consequences.",
        love: "Arguments, rushed decisions, inconsistent communication, or someone moving too quickly.",
        career: "Poor planning, workplace tension, or making risky decisions under pressure.",
        feelings: "Someone may feel intense emotions but struggle to express them calmly.",
        advice: "Pause before reacting. Being determined does not mean you have to rush."
    }
},
{
    id: "queen-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "Queen",
    name: "Queen of Swords",
    upright: {
        general: "Independence, wisdom, honesty, clear boundaries, and intellectual strength.",
        love: "Knowing your worth, setting healthy boundaries, and expecting honesty in relationships.",
        career: "Professional confidence, strong communication, strategic thinking, and independent judgment.",
        feelings: "Someone may respect and admire you but approach emotions cautiously.",
        advice: "Be honest about your needs. Protect your boundaries without closing yourself off completely."
    },
    reversed: {
        general: "Coldness, bitterness, excessive criticism, or allowing past pain to influence judgment.",
        love: "Emotional distance, harsh communication, or refusing to be vulnerable.",
        career: "Unfair criticism, poor communication, or allowing frustration to affect professional decisions.",
        feelings: "Someone may be guarded, resentful, or afraid of emotional vulnerability.",
        advice: "Be careful not to confuse emotional protection with shutting everyone out."
    }
},
{
    id: "king-of-swords",
    arcana: "minor",
    suit: "Swords",
    rank: "King",
    name: "King of Swords",
    upright: {
        general: "Logic, authority, fairness, intellectual maturity, and making decisions based on facts.",
        love: "A relationship that values honesty, respect, maturity, and clear communication over dramatic displays.",
        career: "Leadership, strategic planning, expertise, and making objective professional decisions.",
        feelings: "Someone may feel respect and admiration but express emotions in a controlled way.",
        advice: "Use reason and experience to guide your decisions. Be fair, clear, and consistent."
    },
    reversed: {
        general: "Manipulation, misuse of authority, cold judgment, or abusing intellectual power.",
        love: "Emotional manipulation, controlling behavior, or a lack of warmth and understanding.",
        career: "Unfair leadership, misuse of authority, or decisions influenced by personal agendas.",
        feelings: "Someone may suppress emotions, act controlling, or struggle to show compassion.",
        advice: "Do not use logic as an excuse to ignore emotions. Be mindful of how your words affect others."
    }
},

{
    id: "ace-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Ace",
    name: "Ace of Pentacles",
    upright: {
        general: "A new opportunity for stability, prosperity, growth, and long-term success.",
        love: "A promising new relationship or the opportunity to build a stable and secure connection.",
        career: "A new job, educational opportunity, promotion, or financial beginning with long-term potential.",
        feelings: "Someone may see you as a valuable person and want to build something meaningful with you.",
        advice: "Recognize opportunities that offer long-term potential. Start building something solid."
    },
    reversed: {
        general: "Missed opportunities, financial instability, delays, or unrealistic expectations.",
        love: "A relationship may lack stability, commitment, or a solid foundation.",
        career: "A delayed job opportunity, financial setback, or lack of planning.",
        feelings: "Someone may be interested but unsure whether they can offer stability.",
        advice: "Check your priorities and avoid rushing into opportunities that are not well grounded."
    }
},
{
    id: "two-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Two",
    name: "Two of Pentacles",
    upright: {
        general: "Balance, adaptability, multitasking, and managing several responsibilities.",
        love: "Trying to balance romance with other responsibilities or uncertainty about making time for a relationship.",
        career: "Managing multiple projects, balancing work and personal life, or adapting to changing responsibilities.",
        feelings: "Someone may be interested but struggling to balance their feelings with other priorities.",
        advice: "Stay flexible, organize your priorities, and avoid taking on more than you can manage."
    },
    reversed: {
        general: "Overwhelm, disorganization, imbalance, or struggling to manage responsibilities.",
        love: "A relationship may be receiving inconsistent attention or becoming a source of stress.",
        career: "Too many responsibilities, poor time management, or difficulty maintaining work-life balance.",
        feelings: "Someone may feel overwhelmed and unable to give the connection proper attention.",
        advice: "Simplify your responsibilities and decide what deserves your energy first."
    }
},
{
    id: "three-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Three",
    name: "Three of Pentacles",
    upright: {
        general: "Teamwork, collaboration, learning, skill development, and building something through shared effort.",
        love: "A relationship growing through cooperation, communication, and working toward shared goals.",
        career: "Recognition for your skills, successful teamwork, training, or professional development.",
        feelings: "Someone may admire your abilities and see potential for building something together.",
        advice: "Be open to learning from others. Good results often come from cooperation."
    },
    reversed: {
        general: "Poor teamwork, lack of recognition, disagreements, or not putting in enough effort.",
        love: "A lack of cooperation, unequal effort, or difficulty working through relationship problems together.",
        career: "Workplace disagreements, poor collaboration, or feeling undervalued.",
        feelings: "Someone may not be willing to put in the effort needed to develop the connection.",
        advice: "Look at whether everyone involved is contributing fairly. You cannot build something alone."
    }
},
{
    id: "four-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Four",
    name: "Four of Pentacles",
    upright: {
        general: "Security, saving, control, possessiveness, and protecting what you have.",
        love: "Fear of vulnerability, possessiveness, or holding tightly onto a relationship.",
        career: "Financial security, saving money, protecting your position, or being cautious with resources.",
        feelings: "Someone may have feelings but be afraid to open up or lose control.",
        advice: "Protect what matters to you, but do not let fear prevent growth or emotional connection."
    },
    reversed: {
        general: "Releasing control, generosity, financial insecurity, or learning to let go.",
        love: "Becoming more emotionally open or releasing possessiveness and unhealthy attachment.",
        career: "Taking financial risks, spending too much, or becoming more flexible professionally.",
        feelings: "Someone may be trying to let go of emotional defenses or attachment.",
        advice: "Find a healthy balance between security and allowing life to change."
    }
},
{
    id: "five-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Five",
    name: "Five of Pentacles",
    upright: {
        general: "Financial hardship, insecurity, loneliness, rejection, or feeling unsupported.",
        love: "Feeling neglected, emotionally abandoned, or unsupported in a relationship.",
        career: "Financial difficulties, job insecurity, unemployment, or feeling excluded at work.",
        feelings: "Someone may feel lonely, rejected, or afraid that they are not enough for you.",
        advice: "Do not isolate yourself when things become difficult. Accept support and remember that setbacks are temporary."
    },
    reversed: {
        general: "Recovery, improvement, finding support, and gradually moving out of a difficult period.",
        love: "Rebuilding emotional security, reconnecting, or healing feelings of rejection.",
        career: "Financial recovery, finding new opportunities, or improving a difficult work situation.",
        feelings: "Someone may be overcoming insecurity and becoming more hopeful about the connection.",
        advice: "Recognize the progress you have made and allow yourself to accept help."
    }
},
{
    id: "six-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Six",
    name: "Six of Pentacles",
    upright: {
        general: "Generosity, giving and receiving, fairness, support, and balanced exchanges.",
        love: "A relationship built on mutual care, generosity, and equal effort.",
        career: "Financial assistance, recognition, fair compensation, or receiving support from others.",
        feelings: "Someone may genuinely want to support you and show affection through helpful actions.",
        advice: "Give generously, but make sure you also allow yourself to receive. Healthy exchanges require balance."
    },
    reversed: {
        general: "Unequal exchanges, strings attached, selfishness, or giving more than you receive.",
        love: "One-sided affection, unequal effort, or someone using generosity to gain control.",
        career: "Unfair pay, workplace favoritism, or feeling that your contributions are not valued.",
        feelings: "Someone may enjoy receiving attention without offering the same emotional effort.",
        advice: "Notice where energy is being exchanged unfairly. Generosity should not become exploitation."
    }
},
{
    id: "seven-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Seven",
    name: "Seven of Pentacles",
    upright: {
        general: "Patience, long-term investment, progress, reflection, and waiting for results.",
        love: "Taking time to evaluate whether a relationship is growing and has long-term potential.",
        career: "Working toward long-term goals, developing skills, and waiting for professional results.",
        feelings: "Someone may be considering whether the connection is worth investing more time and energy in.",
        advice: "Be patient with your progress. Meaningful results often take time and consistent effort."
    },
    reversed: {
        general: "Impatience, frustration, poor investments, or questioning whether your efforts are worthwhile.",
        love: "Feeling that a relationship is not progressing or that you are investing more than the other person.",
        career: "Slow progress, disappointing results, or spending time on goals that no longer serve you.",
        feelings: "Someone may be unsure whether they want to continue investing in the connection.",
        advice: "Review your efforts honestly. Decide whether to keep investing or redirect your energy."
    }
},
{
    id: "eight-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Eight",
    name: "Eight of Pentacles",
    upright: {
        general: "Dedication, discipline, craftsmanship, practice, and improving through consistent effort.",
        love: "Working on a relationship, learning to communicate better, and showing love through consistent actions.",
        career: "Studying, training, developing technical skills, or becoming highly skilled through practice.",
        feelings: "Someone may be willing to put effort into understanding you and developing the connection.",
        advice: "Keep practicing and improving. Small consistent actions create meaningful results."
    },
    reversed: {
        general: "Lack of motivation, perfectionism, careless work, or refusing to improve.",
        love: "Neglecting a relationship, failing to put in effort, or expecting things to improve without action.",
        career: "Poor attention to detail, lack of progress, or feeling unmotivated in your work.",
        feelings: "Someone may be interested but unwilling to invest the effort required.",
        advice: "Focus on quality rather than perfection. Identify where you need to put in more effort."
    }
},
{
    id: "nine-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Nine",
    name: "Nine of Pentacles",
    upright: {
        general: "Independence, self-confidence, financial security, personal achievement, and enjoying your success.",
        love: "Being comfortable alone, knowing your worth, and choosing a relationship rather than needing one.",
        career: "Professional success, financial independence, recognition, and enjoying the rewards of your work.",
        feelings: "Someone may admire your confidence and independence, or see you as someone with high standards.",
        advice: "Celebrate your achievements and remember that your worth does not depend on someone else's approval."
    },
    reversed: {
        general: "Financial dependence, insecurity, overindulgence, or relying too heavily on external validation.",
        love: "Losing independence in a relationship or staying with someone out of fear of being alone.",
        career: "Financial insecurity, overspending, or feeling that your achievements are not enough.",
        feelings: "Someone may feel insecure around you or depend too much on your attention for validation.",
        advice: "Rebuild your confidence and independence. Do not sacrifice your values to feel secure."
    }
},
{
    id: "ten-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Ten",
    name: "Ten of Pentacles",
    upright: {
        general: "Long-term stability, family, legacy, prosperity, and building something that lasts.",
        love: "Long-term commitment, shared values, family life, and creating a secure future together.",
        career: "Financial success, a stable career, long-term investments, or building a lasting professional legacy.",
        feelings: "Someone may see long-term potential with you and imagine a stable future together.",
        advice: "Think about the future you want to build. Focus on choices that create lasting security."
    },
    reversed: {
        general: "Family conflict, unstable foundations, financial disputes, or uncertainty about long-term security.",
        love: "Disagreements about commitment, family expectations, or different visions for the future.",
        career: "Financial instability, workplace uncertainty, or problems involving a family business.",
        feelings: "Someone may be uncertain about long-term commitment or worried about practical differences.",
        advice: "Do not assume that appearances equal stability. Build a foundation that genuinely supports you."
    }
},
{
    id: "page-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Page",
    name: "Page of Pentacles",
    upright: {
        general: "New learning opportunities, ambition, practical planning, and the beginning of something promising.",
        love: "A new romantic interest developing slowly or someone wanting to build a genuine connection.",
        career: "Starting a course, apprenticeship, degree, job, or practical learning journey.",
        feelings: "Someone may be interested in you but wants to take things slowly and carefully.",
        advice: "Stay curious and turn your ideas into practical plans. Be willing to learn."
    },
    reversed: {
        general: "Procrastination, lack of planning, missed opportunities, or unrealistic expectations.",
        love: "Immaturity, inconsistent effort, or a connection that is not developing as expected.",
        career: "Lack of motivation, poor preparation, or failing to follow through on educational goals.",
        feelings: "Someone may be interested but lack the maturity or confidence to act on it.",
        advice: "Stop waiting for the perfect moment. Make a realistic plan and take the first step."
    }
},
{
    id: "knight-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Knight",
    name: "Knight of Pentacles",
    upright: {
        general: "Reliability, patience, responsibility, consistency, and steady progress.",
        love: "A dependable relationship that develops slowly through trust and consistent actions.",
        career: "Hard work, dedication, reliability, and making gradual progress toward professional goals.",
        feelings: "Someone may have serious intentions but prefer to show affection through actions rather than words.",
        advice: "Stay consistent and do not underestimate slow progress. Reliability creates lasting results."
    },
    reversed: {
        general: "Stagnation, stubbornness, boredom, or becoming too focused on routine.",
        love: "A relationship feeling stuck, a lack of excitement, or someone refusing to make progress.",
        career: "Lack of motivation, repetitive work, or being unwilling to adapt to new opportunities.",
        feelings: "Someone may care but be passive, emotionally unavailable, or unwilling to make an effort.",
        advice: "Consistency is valuable, but do not confuse it with refusing to change."
    }
},
{
    id: "queen-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "Queen",
    name: "Queen of Pentacles",
    upright: {
        general: "Nurturing, practicality, abundance, generosity, and creating a comfortable and secure life.",
        love: "A caring, dependable relationship where affection is shown through support and everyday actions.",
        career: "Professional competence, financial responsibility, and creating a stable work environment.",
        feelings: "Someone may feel safe and comfortable around you and appreciate your caring nature.",
        advice: "Look after your own needs while creating stability for the people and things you value."
    },
    reversed: {
        general: "Neglecting yourself, insecurity, overdependence, or struggling to balance responsibilities.",
        love: "Giving too much in a relationship, becoming controlling, or neglecting your own emotional needs.",
        career: "Work-life imbalance, financial disorganization, or taking on too much responsibility.",
        feelings: "Someone may feel insecure or depend on you for comfort without offering equal support.",
        advice: "Care for yourself as much as you care for others. Your needs deserve attention too."
    }
},
{
    id: "king-of-pentacles",
    arcana: "minor",
    suit: "Pentacles",
    rank: "King",
    name: "King of Pentacles",
    upright: {
        general: "Wealth, stability, success, security, discipline, and responsible leadership.",
        love: "A loyal, committed relationship focused on trust, security, and building a future together.",
        career: "Financial success, business leadership, professional achievement, and long-term security.",
        feelings: "Someone may see you as a serious long-term partner and want to provide stability.",
        advice: "Be responsible with your resources and focus on building sustainable success."
    },
    reversed: {
        general: "Greed, materialism, financial irresponsibility, or using power and money to control others.",
        love: "Possessiveness, controlling behavior, or prioritizing material security over emotional connection.",
        career: "Poor financial decisions, misuse of authority, or becoming overly focused on status.",
        feelings: "Someone may be controlling, emotionally unavailable, or more focused on security than genuine connection.",
        advice: "Do not measure success only through money or status. Build a life that is secure and meaningful."
    }
}
];

const minorArcanaImageFiles = {
    "ace-of-cups": "Cups01.jpg",
    "two-of-cups": "Cups02.jpg",
    "three-of-cups": "Cups03.jpg",
    "four-of-cups": "Cups04.jpg",
    "five-of-cups": "Cups05.jpg",
    "six-of-cups": "Cups06.jpg",
    "seven-of-cups": "Cups07.jpg",
    "eight-of-cups": "Cups08.jpg",
    "nine-of-cups": "Cups09.jpg",
    "ten-of-cups": "Cups10.jpg",
    "page-of-cups": "Cups11.jpg",
    "knight-of-cups": "Cups12.jpg",
    "queen-of-cups": "Cups13.jpg",
    "king-of-cups": "Cups14.jpg",

    "ace-of-wands": "Wands01.jpg",
    "two-of-wands": "Wands02.jpg",
    "three-of-wands": "Wands03.jpg",
    "four-of-wands": "Wands04.jpg",
    "five-of-wands": "Wands05.jpg",
    "six-of-wands": "Wands06.jpg",
    "seven-of-wands": "Wands07.jpg",
    "eight-of-wands": "Wands08.jpg",
    "nine-of-wands": "Wands09.jpg",
    "ten-of-wands": "Wands10.jpg",
    "page-of-wands": "Wands11.jpg",
    "knight-of-wands": "Wands12.jpg",
    "queen-of-wands": "Wands13.jpg",
    "king-of-wands": "Wands14.jpg",

    "ace-of-swords": "Swords01.jpg",
    "two-of-swords": "Swords02.jpg",
    "three-of-swords": "Swords03.jpg",
    "four-of-swords": "Swords04.jpg",
    "five-of-swords": "Swords05.jpg",
    "six-of-swords": "Swords06.jpg",
    "seven-of-swords": "Swords07.jpg",
    "eight-of-swords": "Swords08.jpg",
    "nine-of-swords": "Swords09.jpg",
    "ten-of-swords": "Swords10.jpg",
    "page-of-swords": "Swords11.jpg",
    "knight-of-swords": "Swords12.jpg",
    "queen-of-swords": "Swords13.jpg",
    "king-of-swords": "Swords14.jpg",

    "ace-of-pentacles": "Pents01.jpg",
    "two-of-pentacles": "Pents02.jpg",
    "three-of-pentacles": "Pents03.jpg",
    "four-of-pentacles": "Pents04.jpg",
    "five-of-pentacles": "Pents05.jpg",
    "six-of-pentacles": "Pents06.jpg",
    "seven-of-pentacles": "Pents07.jpg",
    "eight-of-pentacles": "Pents08.jpg",
    "nine-of-pentacles": "Pents09.jpg",
    "ten-of-pentacles": "Pents10.jpg",
    "page-of-pentacles": "Pents11.jpg",
    "knight-of-pentacles": "Pents12.jpg",
    "queen-of-pentacles": "Pents13.jpg",
    "king-of-pentacles": "Pents14.jpg"
};

const tarotSuitPrefixes = {
    "Cups": "Cups",
    "Wands": "Wands",
    "Swords": "Swords",
    "Pentacles": "Pents"
};

const tarotRankNumbers = {
    "Ace": "01",
    "Two": "02",
    "Three": "03",
    "Four": "04",
    "Five": "05",
    "Six": "06",
    "Seven": "07",
    "Eight": "08",
    "Nine": "09",
    "Ten": "10",
    "Page": "11",
    "Knight": "12",
    "Queen": "13",
    "King": "14"
};

minorArcanaCards.forEach(function(card) {
    const suitPrefix = tarotSuitPrefixes[card.suit];
    const rankNumber = tarotRankNumbers[card.rank];

    card.image =
        "https://raw.githubusercontent.com/mixvlad/TarotCards/main/tarot/rider-waite/720px/" +
        suitPrefix + rankNumber + ".jpg";
});



