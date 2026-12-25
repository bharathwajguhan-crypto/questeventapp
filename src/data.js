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

export const levelDescriptions = {
  A: "5th & 6th Standards",
  B: "7th & 8th Standards",
  C: "9th & 10th Standards",
  D: "11th & 12th Standards"
};

export const schools = [
  "Thiagarajar New",
  "Velammal Vidyalaya",
  "Velammal Global",
  "TVS",
  "SBOA",
  "St. Joseph's Girls Higher Secondary School"
];

export const competitionData = {
  1: {
    A: [
      { name: "SELLING CIRCUS", icon: "🎪", description: "Promote a product through a creative presentation." }
    ],
    B: [
      { name: "PERSONA PLAY", icon: "🎭", description: "Express a character through creative performance." }
    ]
  },
  2: {
    A: [
      { name: "கதைச்சாரல்", icon: "📚", description: "தமிழில் கதை சொல்லும் திறனை வெளிப்படுத்துதல்." }
    ],
    B: [
      { name: "பேச்சுப் போட்டி", icon: "🎤", description: "தமிழில் பேச்சாற்றலை வெளிப்படுத்துதல்." }
    ],
    C: [
      { name: "குறளோடு விளையாடு", icon: "📜", description: "திருக்குறள் அறிவையும் திறனையும் வெளிப்படுத்துதல்." }
    ],
    D: [
      { name: "குறளோடு விளையாடு", icon: "📜", description: "திருக்குறள் அறிவையும் திறனையும் வெளிப்படுத்துதல்." }
    ]
  },
  3: {
    C: [
      { name: "MOVIE VERSE", icon: "🎞️", description: "Explore creativity through cinematic expression." }
    ],
    D: [
      { name: "FRAME BY FRAME", icon: "🎬", description: "Create visual stories through frames." }
    ]
  },
  4: {
    A: [
      { name: "CHOREO KIDS (SOLO)", icon: "💃", description: "Showcase individual dance talent." }
    ],
    C: [
      { name: "CELEBRATION BEATS (GROUP)", icon: "🎉", description: "Present an energetic group performance." }
    ],
    D: [
      { name: "CELEBRATION BEATS (GROUP)", icon: "🎉", description: "Present an energetic group performance." }
    ]
  },
  5: {
    A: [
      { name: "FANCY DRESS", icon: "👗", description: "Showcase creativity through costumes and characters." }
    ],
    C: [
      { name: "ADZAP", icon: "📢", description: "Present a creative advertising performance." }
    ],
    D: [
      { name: "ADZAP", icon: "📢", description: "Present a creative advertising performance." }
    ]
  },
  6: {
    A: [
      { name: "DOODLE ART", icon: "✏️", description: "Create imaginative doodle artwork." }
    ],
    B: [
      { name: "DOODLE ART", icon: "✏️", description: "Create imaginative doodle artwork." }
    ],
    C: [
      { name: "PUPPET CREATION", icon: "🧸", description: "Design and create artistic puppets." }
    ],
    D: [
      { name: "PUPPET CREATION", icon: "🧸", description: "Design and create artistic puppets." }
    ]
  },
  7: {
    A: [
      { name: "SOLO SINGING", icon: "🎤", description: "Showcase individual singing talent." }
    ],
    B: [
      { name: "SOLO SINGING", icon: "🎤", description: "Showcase individual singing talent." }
    ],
    C: [
      { name: "GROUP SINGING (WITH/WITHOUT INSTRUMENTS)", icon: "🎶", description: "Perform music as a group, with or without instruments." }
    ],
    D: [
      { name: "GROUP SINGING (WITH/WITHOUT INSTRUMENTS)", icon: "🎶", description: "Perform music as a group, with or without instruments." }
    ]
  },
  8: {
    B: [
      { name: "QUIZ – GENERAL", icon: "🧠", description: "Test general knowledge and awareness." }
    ],
    C: [
      { name: "TREASURE HUNT", icon: "🗺️", description: "Solve clues and discover hidden treasures." }
    ],
    D: [
      { name: "TREASURE HUNT", icon: "🗺️", description: "Solve clues and discover hidden treasures." }
    ]
  },
  9: {
    C: [
      { name: "COLOR HUNT (ON-SPOT PHOTOGRAPHY)", icon: "🌈", description: "Capture creative photographs based on colour." }
    ],
    D: [
      { name: "REFLECTIONS (ONLINE PHOTOGRAPHY)", icon: "📸", description: "Showcase creativity through online photography." }
    ]
  }
};

export const eventLevels = Object.fromEntries(
  Object.entries(competitionData).map(([eventId, levels]) => [eventId, Object.keys(levels)])
);
