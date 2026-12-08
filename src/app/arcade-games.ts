export const arcadeGames = [
  {
    id: "hexstead",
    name: "Hexstead",
    color: "bg-emerald-500",
    href: "https://unluckydwarf.com/games/catan/",
    imageAlt: "Hexstead island board with resource tiles and trade ports",
    stack: ["React", "TypeScript", "Node.js", "Firestore", "Cloud Run"],
    description: "An online, Catan-inspired strategy game for 2–8 players. Trade resources and build roads, settlements, and cities on generated hex maps.",
    features: [
      "Invite friends to private rooms and pick a map size and turn timer.",
      "Reconnect to an active match and see the winning turn and score breakdown at the end.",
    ],
  },
  {
    id: "tide-riot",
    name: "Tide Riot",
    color: "bg-cyan-500",
    href: "https://unluckydwarf.com/games/tide-riot/",
    imageAlt: "Tide Riot cover showing ships exchanging cannon fire at sea",
    stack: ["React", "TypeScript", "PixiJS", "Rust", "WebAssembly", "Socket.IO"],
    description: "The browser edition of Boats Game. Captain a ship in real-time, top-down naval battles for 1–8 players, with room for friends and bots.",
    features: [
      "Choose between deathmatch, capture the flag, and zombie ships.",
      "Use Rust compiled to WebAssembly for collision checks and bot targeting.",
    ],
  },
  {
    id: "sombreros-magicos",
    name: "Sombreros Mágicos",
    color: "bg-violet-500",
    href: "https://unluckydwarf.com/#play/sombreros-magicos",
    imageAlt: "Sombreros Mágicos dungeon gameplay with two players and an AI companion",
    stack: ["JavaScript", "HTML5 Canvas", "Arcade Controller SDK"],
    credit: "Created by Pandas",
    description: "A same-screen fantasy action RPG for one or two players. Choose a class, trade gear at the guild, and fight dungeon waves using magical hats, with an optional AI companion.",
    features: [
      "I contributed touch controls, Arcade phone and TV controller support, player assignment, and ally revival.",
    ],
  },
];
