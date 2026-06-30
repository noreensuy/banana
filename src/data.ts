import { Track, Milestone, TerritoryShift, MapNode, Message } from './types';

export const TRACK_ASSETS = {
  violin_bow: "https://lh3.googleusercontent.com/aida-public/AB6AXuCr8_2SKMHzPyaIZF5o76YiIdXEWKQyarmMoLfLXKLpOzAZuB6dHftEB2n1ucpYY4bFdhj_dzQlEORMTrcy3dhzf0CbzZE7NtW4U-hykuszZnoyTaz4ZE0ZF29dp7hQXbkp_6cYItwAyOL491n4iedfnqHyQKr9r2IYxrYtRSC-EU32ffeSiuQR84cyJloRAFTNdc52-orG7_qGSrrhpp27-5iAdLC4yJHOwJiJDJdyfxNP9vMn6mUeCcommHGQsYrOExEDYSHLut12",
  cellist: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmQNySANhuufqhRsDVE4yh2_aiK2kORN18lFvUKhUpuu-rPlwYdZQydqvLMqyes_SHzRBdCR-dN3u4vAXPOIcCUNN6HXjjVev69qgDtdm828bQyuHiWqkCNZH9nW9b0ajx0JhJRfXVp_T-C9sU0oAIOWg5vcGm12RQd5bLsCpC-DtYgRhBtBA8tFU0_ZtuO6_Qbzkkr9_Vpul4OPhGDeRlHNSkeIW-BF9563PL0qT4XOBAKlxtRwabunYhEAOuyrBFeOTYoecizwcr",
  blue_trails: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-QlX-nzT4-h126YFZd4d0uEnL4nhPQ4wgSqmYnmow89Zy6YCv7k60cPfux3drRUDIXXu0u_-uf89eXsK6-HZc4VS2P47ijJl9R_fiJ3zog4NtVGLlUBWTF1P3z9JLSGg3CYWUkZCSshM84TmJLHBIS6HZm2AflVGoleMDZldLnArH0REKWBZBT4sBnaMi43sZ9KTZpRper_B_2-vvgSBl1w5_0N4UvZaoewZ5qIpG3Qa4Q0yKeeveJQb760qYcblkwl6oFBSuB9yD",
  ballet_studio: "https://lh3.googleusercontent.com/aida-public/AB6AXuAshS8Ft5yar-p30MtNZNeVg-ymuPO2AeUU7qkqbl3pJvue8I057zh6TJACptv6XV1H8UGdkNHZFxZxfXVQHZs_d7PwuheqezR2EizY9j_JhT2H3TdTh_-iMHyvjDyosF8Ak4kd-kN82ePZa-yulaKKXv3YLQV7zXWx3_UF8Cxten9bSGL4STsbQUI7_kOaBQWYWMP76NioQmKnr6kB2nNaqm1NlmsYTEx8-xIUu0-RapKC2QiBbnOFSasXQ0x6l8QYM0SSXotBDZ0n",
  brass_reflection: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2wIYc370egEiIUSrIRdoJmumVXGlUjuTeKQvKJ8CTnZAcMA5bj9njL_MfzsaANtV_kNNrsctpKeYFCLFKKJJtkEPtJFFpRQ_JKz_aE4O6Smt5ewm2T2vPBKirlYz1hS38er8BbNOks3k0jGft-eFPKapaw718thd9-iLhc8-oPzoeCSPhHa56e3qIliN85RfpTUg070EBUQ0cW0O2NwpTiSCyScFaqWAdKE_YErjnjpek3N_jiblP7yvcj-YyfU7AexJlt8HM0gG9",
  ink_water: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlfDK0An_CPYGOX5NAuVLa8nlvtvbA5cAjQ0uBCtJh-gMk67yMDNTGZ-9ViPAZHFmFjbS6Hoz6rxfnPIQeG3LcSiFB18GNOAdZ6rcDUdAYRVM57AWjHxoOtgeo95F0Mk5DDFsN16m_ZlnnIUn-95d45jjG1kdF4BfsZ5wMXZqieFTZPp5Er7exlrGzMluwe18gtoDcdd9hCh-0AFPOciDrJy04ADkg2J6lLqC7Mk3us4d9HAqxKhfoFegd4yXRfUz87jA39xQgma91",
  avant_garde_mask: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcAmPtYrsNneriupJsvGf8k78bVkF-b6mtdeL7I3J-2il8y-JZV3z50mP75wixQrbgPFMSt48Md4KCrQTnm0w8IcH0pjzJZfqckZrtHjOUIOSEBo6lnAMvIxvWcMvQPDYr4NUXMc-4mejnSJkk7LYgVqVsZVN5J6dXyiFHuMnh8h-wGaAV7sSxQr1cxZHx76sm-Jei4y2uCETA4651Ithh5YUf3A8kPv3UmhNIY26hSQO8ENkIX3mu5n-Jkh7qIwRhBx7XFaVsm-xZ",
  sand_dunes: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIRYv178zww8y0zv8shd9DyScp0ynrXE_6U7ZA_ZJqf8VnUNPcMVGGDZMWNFwWSMs1CFD9OWwMT-MUfttIuDHhMbUpKQf3teTSXaAaHL3Q58UzQ6Q6PG-A21a16mDi5qtvSF8g4NTnMDLZnfUNcP3w7Y_tDrtbk2XkIjLVn7GF_CktyeFChLYyeN3QjBvZkJPqtQ25wBhIWqKddnXWQY5tm-jstQqug2t6i3AN6FCca07Urcz8qV98IOb-ju4YNpdkc3TRg5fWpOXD",
  parisian_gallery: "https://lh3.googleusercontent.com/aida-public/AB6AXuANTD3jJ03NwRTNQ-vVo5cNk0xvW805xmpBemPVPC2K3BsgrQjdBZPD8s0-tOYK8gSVwzIMrosoPJs-hJBXBlINCeAKlPo5r0X99naimi5QPVviwozPqtS3ZLzJIG728M1g00aKx0afjF3FOMsC6u-LPIFGBiere9PbWULl50XQVqX-bLi5opvaljGnzLoP3I4fGyeSm8ecAuucZVHuAIZIgs_1mZMmEv5nxhPJ-leLEyzKv-TiPJrqHo310g-H2EZzaBjTlZoV6SP8",
  abstract_echo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAVBe_dA0Y6k161KWH0XPP-dI7I3-Pz2WN_QLSqz9iwTJyxurOPYyZjRIQByFiQ-0mw-Ux8AYrua_Z5whM2LAByRRCLpgGELvAqm1bvjqvZrk9_RUlY4t6MuB7K4OWZXhDwdNDyLfhnAalqLc5qdm52QAf0Nhns6lrSX-bMPJQYwfhlGgL2e0iX2eB2JjiiCZvve4LqURelsjzJnrxBGJgDOFJ5NaIAiDThLXVrKfjxypi025vQqt3n1ALAAOKMNlJhYpIwzgqFOjkL",
  grooves_tape: "https://lh3.googleusercontent.com/aida-public/AB6AXuDORIeyGDi43jGLUAGzMwCNSO8Sqyfg4Y9xQfe4paZe3tk9KgU8sFBdpnu7GP41CzrtFBZreA9YEhNHX2S_esrNAK80GUTMRlzXi1aB5qgyGvm1j_OAuGu4WmwPhSHkVt4ShpdPmTQsJzkILKXflpNMs9Mohbwr1-DD_Py3l6q39pJ89-fzOINhGbHV8DiJ5ggtY2jSmryjsJrDsydLTXRUDoHARsekUtIUJC4vfnFnGHKGWY0N7Et2DOEEQGYWNIR4Lr94DFXVQnwH",
  vinyl_rainbow: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4hB_o9_jNwKi58wI52_PietgMRlnQ3DGVJVu3j3bROPax1dyGLH5Hfc9S69ITq_jmMaRfLGX9I-W4sg72Zqke4VqQQwl7HwJb_RfxVMI7UvRO6KzTYqf8DMxyCn77odM5gGAR6r0qFgNWm9imwR-Y0eDD_FYxCUlOI3Cy6TqkPrww4wuLaFAp42o-B4scVVmy6WFC3tnYpeVjfuEbxaYi9Z1zYnl9AzgJc_a1a7mBkomCnfLA1iAtnK4ISMH9efnQug3_cAmbIS5N"
};

export const DEFAULT_TRACKS: Track[] = [
  {
    id: "elegy",
    title: "Elegy for the Void",
    artist: "Satoshi Nakamura",
    album: "Op. 42",
    duration: "12:45",
    durationSeconds: 765,
    imageUrl: TRACK_ASSETS.violin_bow,
    genres: ["MODERN CLASSICAL", "MINIMALIST", "JAPANESE AVANT-GARDE"]
  },
  {
    id: "suite",
    title: "The Minimalist Suite",
    artist: "London Symphony Soloists",
    album: "Contemporary Strings No. 4",
    duration: "08:14",
    durationSeconds: 494,
    imageUrl: TRACK_ASSETS.cellist,
    genres: ["CLASSICAL", "ATMOSPHERIC", "NEOCLASSICAL"]
  },
  {
    id: "neon",
    title: "Neon Resonance",
    artist: "Curation Unit 09",
    album: "Kinetic Trails",
    duration: "05:40",
    durationSeconds: 340,
    imageUrl: TRACK_ASSETS.blue_trails,
    genres: ["ELECTRONIC", "AMBIENT", "RHYTHMIC"]
  },
  {
    id: "brass",
    title: "Brass Reflections",
    artist: "The London Collective",
    album: "Experimental Soul Sessions",
    duration: "06:12",
    durationSeconds: 372,
    imageUrl: TRACK_ASSETS.brass_reflection,
    genres: ["EXPERIMENTAL SOUL", "JAZZ", "ACOUSTIC"]
  },
  {
    id: "structures",
    title: "Fluid Structures",
    artist: "Synthesized Mind",
    album: "Glitch & Water",
    duration: "04:55",
    durationSeconds: 295,
    imageUrl: TRACK_ASSETS.ink_water,
    genres: ["AMBIENT GLITCH", "ELECTRONIC", "MINIMALIST"]
  },
  {
    id: "voices",
    title: "Mirror Voices",
    artist: "Elena Rostova",
    album: "Futurist Opera",
    duration: "07:05",
    durationSeconds: 425,
    imageUrl: TRACK_ASSETS.avant_garde_mask,
    genres: ["FUTURIST OPERA", "VOCAL", "POST-INDUSTRIAL"]
  },
  {
    id: "echoes",
    title: "Distant Echoes",
    artist: "Milo Vance",
    album: "Modern Folk Journeys",
    duration: "04:30",
    durationSeconds: 270,
    imageUrl: TRACK_ASSETS.sand_dunes,
    genres: ["MODERN FOLK", "ACOUSTIC", "SILENT"]
  }
];

export const MAP_NODES: MapNode[] = [
  {
    id: "node1",
    genre: "JAZZ FUSION",
    note: "The Home Base (45% of core clusters)",
    x: 15,
    y: 20,
    color: "bg-black",
    delay: "animation-delay: 0s;"
  },
  {
    id: "node2",
    genre: "POST-PUNK / INDIE",
    note: "New Territory (Entry: Feb 12)",
    x: 45,
    y: 50,
    color: "bg-sky-700",
    delay: "animation-delay: 1s;"
  },
  {
    id: "node3",
    genre: "NEO-CLASSICAL AMBIENT",
    note: "Active Breakthrough (Current peak)",
    x: 75,
    y: 30,
    color: "bg-red-800",
    delay: "animation-delay: 2s;"
  }
];

export const MILESTONES: Milestone[] = [
  {
    id: "polyglot",
    title: "The Polyglot",
    description: "Listening to artists from 15 different countries in a single week.",
    icon: "emoji_events",
    status: "UNLOCKED",
    pointsText: "+50 Discovery Points"
  },
  {
    id: "deep-sea",
    title: "Sonic Deep Sea",
    description: "Exploring 5 genres with <1000 listeners globally.",
    icon: "waves",
    status: "IN_PROGRESS",
    progress: 75,
    pointsText: "+120 Discovery Points"
  },
  {
    id: "chaos",
    title: "Chaos Theory",
    description: "Listening to 10 consecutive tracks suggested by zero algorithmic prompts.",
    icon: "auto_awesome",
    status: "LOCKED",
    pointsText: "+80 Discovery Points",
    actionText: "REDEEM BADGE"
  }
];

export const TERRITORY_SHIFTS: TerritoryShift[] = [
  {
    originGenre: "Techno",
    newFrontier: "Minimalist Piano",
    divergenceLevel: 3,
    status: "SETTLED"
  },
  {
    originGenre: "Indie Folk",
    newFrontier: "Hyperpop",
    divergenceLevel: 5,
    status: "EXTREME BREAKOUT"
  },
  {
    originGenre: "Classical",
    newFrontier: "Ambient Metal",
    divergenceLevel: 2,
    status: "EXPLORING"
  }
];

export const DEFAULT_CHAT_HISTORY: Message[] = [
  {
    id: "welcome",
    sender: "ai",
    text: "I am currently sensing an atmosphere of 'Curated Solitude'. Would you like to explore some avant-garde piano compositions from the early 20th century, or perhaps something more contemporary and atmospheric?",
    timestamp: "21:10",
    suggestions: ["CLASSICAL REVERIE", "URBAN AMBIENT"]
  },
  {
    id: "paris-query",
    sender: "user",
    text: "I'm looking for something that feels like a rainy night in a Parisian gallery.",
    timestamp: "21:11"
  },
  {
    id: "paris-response",
    sender: "ai",
    text: "A sublime choice. The intersection of architectural stillness and the rhythmic patter of rain. I have curated two selections that embody that exact sentiment:",
    timestamp: "21:11",
    trackRecommendation: {
      title: "Reflections in the Colonnade",
      artist: "Satoshi Nakamura • Op. 42",
      duration: "04:12",
      genre: "IMPRESSIONISM / FELT PIANO",
      description: "A delicate blend of close-mic felt piano and subtle hydrophone rain recordings Captured in a Parisian courtyard.",
      imageUrl: TRACK_ASSETS.parisian_gallery
    },
    suggestions: ["EXPLORE IMPRESSIONISM", "SHIFT TO LONDON AMBIENT"]
  }
];
