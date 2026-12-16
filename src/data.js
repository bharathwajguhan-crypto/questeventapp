export const events = [
  { id: 1, name: "English Literature", icon: "📚", image: "q11.jpg", tags: ["Literature", "Language"], color: "#E99A52" },
  { id: 2, name: "Tamil Mandram", icon: "📜", image: "q2.jpg", tags: ["Tamil", "Culture"], color: "#9679D7" },
  { id: 3, name: "Visual Arts", icon: "🎨", image: "q3.jpg", tags: ["Art", "Creativity"], color: "#8BCFA8" },
  { id: 4, name: "Dance Club", icon: "💃", image: "q4.jpg", tags: ["Dance", "Performance"], color: "#E99A52" },
  { id: 5, name: "Drama", icon: "🎭", image: "q5.jpg", tags: ["Acting", "Stage"], color: "#9679D7" },
  { id: 6, name: "Varna – Fine Arts", icon: "🖌️", image: "q6.jpg", tags: ["Fine Arts", "Design"], color: "#8BCFA8" },
  { id: 7, name: "Music Club", icon: "🎵", image: "q7.jpg", tags: ["Music", "Singing"], color: "#E8C9A8" },
  { id: 8, name: "Quizzards", icon: "🧠", image: "q8.jpg", tags: ["Quiz", "Knowledge"], color: "#9679D7" },
  { id: 9, name: "Photons", icon: "📸", image: "q9.jpg", tags: ["Photography", "Visual"], color: "#E99A52" }
];

export const eventLevels = {
  1: ["A", "B", "C", "D"], 2: ["A", "B", "C", "D"], 3: ["C", "D"],
  4: ["A", "B", "C", "D"], 5: ["A", "B", "C", "D"],
  6: ["A", "B", "C", "D"], 7: ["A", "B", "C", "D"],
  8: ["A", "B", "C", "D"], 9: ["C", "D"]
};

export const levelDescriptions = {
  A: "5th & 6th Standards", B: "7th & 8th Standards",
  C: "9th & 10th Standards", D: "11th & 12th Standards"
};

export const schools = [
  "Thiagarajar New", "Velammal Vidyalaya", "Velammal Global", "TVS", "SBOA",
  "St. Joseph's Girls Higher Secondary School"
];

export const competitionData = {

    1: {
        A: [
            {
                name: "KUTTY STORY",
                icon: "📖",
                description: "Showcase storytelling skills and imagination."
            },
            {
                name: "PERSONA PLAY",
                icon: "🎭",
                description: "Express a character through creative performance."
            }
        ],

        B: [
            {
                name: "PERSONA PLAY",
                icon: "🎭",
                description: "Express a character through creative performance."
            },
            {
                name: "CLUE QUEST",
                icon: "🔍",
                description: "Solve clues using logic and creativity."
            }
           
        ],

        C: [
            {
                name: "CLUE QUEST",
                icon: "🔍",
                description: "Solve clues using logic and creativity."
            },
            {
                name: "SELLING CIRCUS",
                icon: "🎪",
                description: "Promote a product through creative presentation."
            }
        ],

        D: [
            {
                name: "EBATTLE",
                icon: "🎤",
                description: "Demonstrate debating and argumentation skills."
            }
        ]
    },


    2: {
        A: [
            {
                name: "கதைச்சாரல்",
                icon: "📚",
                description: "தமிழில் கதை சொல்லும் திறனை வெளிப்படுத்துதல்."
            }
        ],

        B: [
            {
                name: "பேச்சுப் போட்டி",
                icon: "🎤",
                description: "தமிழில் பேச்சாற்றலை வெளிப்படுத்துதல்."
            },
            {
                name: "குறளோடு விளையாடு",
                icon: "📜",
                description: "திருக்குறள் அறிவையும் திறனையும் வெளிப்படுத்துதல்."
            }
        ],

        C: [
            {
                name: "பேச்சுப் போட்டி",
                icon: "🎤",
                description: "தமிழில் பேச்சாற்றலை வெளிப்படுத்துதல்."
            },
            {
                name: "தமிழோடு விளையாடு",
                icon: "📝",
                description: "தமிழ் மொழி அறிவை வெளிப்படுத்துதல்."
            }
        ],

        D: [
            {
                name: "பேச்சுப் போட்டி",
                icon: "🎤",
                description: "தமிழில் பேச்சாற்றலை வெளிப்படுத்துதல்."
            },
            {
                name: "கவிதை",
                icon: "✍️",
                description: "கவிதை படைப்பாற்றலை வெளிப்படுத்துதல்."
            }
        ]
    },


    3: {
        C: [
            {
                name: "FRAME BY FRAME",
                icon: "🎬",
                description: "Create visual stories through frames."
            },
            {
                name: "MOVIE VERSE",
                icon: "🎞️",
                description: "Explore creativity through cinematic expression."
            }
        ],

        D: [
            {
                name: "FRAME BY FRAME",
                icon: "🎬",
                description: "Create visual stories through frames."
            },
            {
                name: "MOVIE VERSE",
                icon: "🎞️",
                description: "Explore creativity through cinematic expression."
            }
        ]
    },


    4: {
        A: [
            {
                name: "CHOREO KIDS (SOLO)",
                icon: "💃",
                description: "Showcase individual dance talent."
            },
            {
                name: "RETRO REWIND (GROUP)",
                icon: "🕺",
                description: "Celebrate retro music through group dance."
            }
        ],

        B: [
            {
                name: "CHOREO KIDS (SOLO)",
                icon: "💃",
                description: "Showcase individual dance talent."
            },
            {
                name: "RETRO REWIND (GROUP)",
                icon: "🕺",
                description: "Celebrate retro music through group dance."
            }
        ],

        C: [
            {
                name: "GROOVE BATTLE (SOLO)",
                icon: "🔥",
                description: "Showcase individual dance skills."
            },
            {
                name: "CELEBRATION BEATS (GROUP)",
                icon: "🎉",
                description: "Present an energetic group performance."
            }
        ],

        D: [
            {
                name: "GROOVE BATTLE (SOLO)",
                icon: "🔥",
                description: "Showcase individual dance skills."
            },
            {
                name: "CELEBRATION BEATS (GROUP)",
                icon: "🎉",
                description: "Present an energetic group performance."
            }
        ]
    },


    5: {
        A: [
            {
                name: "ADZAP",
                icon: "📢",
                description: "Present creative advertising performances."
            },
            {
                name: "FANCY DRESS",
                icon: "👗",
                description: "Showcase creativity through costumes and characters."
            }
        ],

        B: [
            {
                name: "ADZAP",
                icon: "📢",
                description: "Present creative advertising performances."
            },
            {
                name: "FANCY DRESS",
                icon: "👗",
                description: "Showcase creativity through costumes and characters."
            }
        ],

        C: [
            {
                name: "ADZAP",
                icon: "📢",
                description: "Present creative advertising performances."
            },
            {
                name: "DRAMA",
                icon: "🎭",
                description: "Perform a dramatic stage presentation."
            }
        ],

        D: [
            {
                name: "ADZAP",
                icon: "📢",
                description: "Present creative advertising performances."
            },
            {
                name: "DRAMA",
                icon: "🎭",
                description: "Perform a dramatic stage presentation."
            }
        ]
    },


    6: {
        A: [
            {
                name: "DOODLE ART",
                icon: "✏️",
                description: "Create imaginative doodle artwork."
            },
            {
                name: "PUPPET CREATION",
                icon: "🧸",
                description: "Design and create artistic puppets."
            }
        ],

        B: [
            {
                name: "DOODLE ART",
                icon: "✏️",
                description: "Create imaginative doodle artwork."
            },
            {
                name: "PUPPET CREATION",
                icon: "🧸",
                description: "Design and create artistic puppets."
            }
        ],

        C: [
            {
                name: "COMIC ART",
                icon: "💥",
                description: "Create an imaginative comic illustration."
            },
            {
                name: "VEGETABLE / FRUIT CARVING",
                icon: "🍉",
                description: "Create artistic designs through carving."
            }
        ],

        D: [
            {
                name: "COMIC ART",
                icon: "💥",
                description: "Create an imaginative comic illustration."
            },
            {
                name: "VEGETABLE / FRUIT CARVING",
                icon: "🍉",
                description: "Create artistic designs through carving."
            }
        ]
    },


    7: {
        A: [
            {
                name: "SOLO SINGING",
                icon: "🎤",
                description: "Showcase individual singing talent."
            },
            {
                name: "GROUP SINGING (WITH / WITHOUT INSTRUMENTS)",
                icon: "🎶",
                description: "Perform music as a group."
            }
        ],

        B: [
            {
                name: "SOLO SINGING",
                icon: "🎤",
                description: "Showcase individual singing talent."
            },
            {
                name: "GROUP SINGING (WITH / WITHOUT INSTRUMENTS)",
                icon: "🎶",
                description: "Perform music as a group."
            }
        ],

        C: [
            {
                name: "SOLO SINGING",
                icon: "🎤",
                description: "Showcase individual singing talent."
            },
            {
                name: "GROUP SINGING (WITH / WITHOUT INSTRUMENTS)",
                icon: "🎶",
                description: "Perform music as a group."
            }
        ],

        D: [
            {
                name: "SOLO SINGING",
                icon: "🎤",
                description: "Showcase individual singing talent."
            },
            {
                name: "GROUP SINGING (WITH / WITHOUT INSTRUMENTS)",
                icon: "🎶",
                description: "Perform music as a group."
            }
        ]
    },


    8: {
        A: [
            {
                name: "QUIZ – ABOUT INDIA & TAMIL NADU",
                icon: "🇮🇳",
                description: "Test knowledge about India and Tamil Nadu."
            }
        ],

        B: [
            {
                name: "QUIZ – INVENTIONS & INVENTORS",
                icon: "💡",
                description: "Explore inventions and their inventors."
            }
        ],

        C: [
            {
                name: "QUIZ – GENERAL",
                icon: "🧠",
                description: "Test general knowledge and awareness."
            },
            {
                name: "TREASURE HUNT",
                icon: "🗺️",
                description: "Solve clues and discover hidden treasures."
            }
        ],

        D: [
            {
                name: "QUIZ – GENERAL",
                icon: "🧠",
                description: "Test general knowledge and awareness."
            },
            {
                name: "TREASURE HUNT",
                icon: "🗺️",
                description: "Solve clues and discover hidden treasures."
            }
        ]
    },


    9: {
        C: [
            {
                name: "COLOR HUNT (ON-SPOT PHOTOGRAPHY)",
                icon: "🌈",
                description: "Capture creative photographs based on colour."
            }
        ],

        D: [
            {
                name: "REFLECTIONS (ONLINE PHOTOGRAPHY)",
                icon: "📸",
                description: "Showcase creativity through online photography."
            }
        ]
    }
};
