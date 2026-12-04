/* ==========================================================================
   THE CLAIRE EXPERIENCE — CONTENT FILE
   --------------------------------------------------------------------------
   This is the ONLY file you need to edit to personalise the website.

   HOW PLACEHOLDERS WORK
   • Any text wrapped in [square brackets] is treated as a placeholder.
     It is displayed in a soft "to be written" style on the site, so you can
     see at a glance what is still missing.
   • Replace the whole thing, brackets included:
       intro: "[Write Claire's introduction]"   →   intro: "Claire is…"
   • Empty links ("") show an elegant "link coming soon" state.
   • Delete any card / message / song you don't need — layouts adapt.
   • LANGUAGE: the site is an English × French mix. Write each text in
     whichever language feels right — English, français, or both.

   MEDIA (photos & videos) live in /public/media — see README.md.
   ========================================================================== */

export type Social = {
  platform: "instagram" | "tiktok" | "linkedin" | "website";
  label: string;
  handle: string; // e.g. "@claire" — shown on the card
  url: string; // full https:// link, or "" if not ready yet
};

export const site = {
  title: "The Claire Experience",
  tagline: "An entire universe, dedicated to one person.",
  secondary: "Because some people deserve their own universe.",
  taglineFr: "Un univers entier, dédié à une seule personne.",
  // Short intro paragraph on the opening screen.
  intro:
    "Part magazine, part archive, part lettre d'amour. Scroll slowly — certaines choses sont cachées.",
  // Shown in the masthead, e.g. "Vol. 30" or "Edition 14.01.2027"
  edition: "Édition spéciale",
  date: "06 · 12 · 2026",
  // Who made this — shown in the colophon at the very bottom.
  madeBy: "Armi",
  // Keep false: tells search engines not to index this private page.
  allowIndexing: false,
};

/* --------------------------------------------------------------------------
   SECTION 02 — WHO IS CLAIRE, REALLY?
   -------------------------------------------------------------------------- */
export const claire = {
  firstName: "Claire",
  // Photos: /public/media/portrait/. Currently uses your photos IMG_5125 (main)
  // and IMG_5101 (tap to swap). Replace the files or change the paths here.
  portrait: "/media/portrait/claire-portrait.jpg",
  portraitAlt: "/media/portrait/claire-portrait-alt.jpg",
  portraitCaption: "Madrid, 2026",

  // Big editorial introduction (first letter becomes a drop cap).
  intro:
    "Claire, c’est une personne pétillante, brillante, cultivée et attentionnée. Une globe-trotteuse à l’esprit ouvert, qui a très bon goût et avec qui l’on passe toujours un bon moment.",
  // A second paragraph (optional — set to "" to hide it).
  introMore:
    "",

  // The "fact sheet" sidebar.
  personality: ["Enjouée", "Authentique", "Bonne vivante", "Solaire"],
  passions: ["Design", "Voyage", "Food", "Musique", "Culture & art"],
  professional: {
    role: "Design d’intérieur",
    place: "", // e.g. studio or company — leave "" to hide
    description: "", // one or two lines on her professional universe — leave "" to hide
  },

  // A pull-quote shown big in the middle of the section.
  pullQuote: "Une vraie amie.",
  pullQuoteBy: "Armi",

  socials: [
    { platform: "instagram", label: "Instagram", handle: "@claireamn", url: "https://www.instagram.com/claireamn" },
    { platform: "tiktok", label: "TikTok", handle: "@heyitsclaaaire", url: "https://www.tiktok.com/@heyitsclaaaire" },
    { platform: "linkedin", label: "LinkedIn", handle: "in/claireamiouni", url: "https://www.linkedin.com/in/claireamiouni" },
    { platform: "website", label: "Son site", handle: "claireamiouni.my.canva.site", url: "https://claireamiouni.my.canva.site/" },
  ] as Social[],
};

// Words that orbit her name in the final surprise (friends' "three words" are added automatically).
export const universeWords = ["Pétillante", "Brillante", "Cultivée", "Attentionnée", "Globe-trotteuse", "Enjouée", "Authentique", "Bonne vivante", "Solaire"];

/* --------------------------------------------------------------------------
   SECTION 03 — THE CLAIRE EFFECT
   Each card flips when tapped. `front` is the teaser, `back` is the reveal.
   -------------------------------------------------------------------------- */
export const claireEffect = {
  intro:
    "[A short line introducing what makes Claire, Claire.]",
  cards: [
    { category: "Signature move", front: "[Name of her signature move]", back: "[Describe it — when she does it and why it's iconic.]" },
    { category: "Only Claire would…", front: "[Something only she would do]", back: "[The story behind it.]" },
    { category: "Son expression culte", front: "[“Her catchphrase”]", back: "[When she says it, and what it really means.]" },
    { category: "Superpower", front: "[Her superpower]", back: "[Proof: a moment she used it.]" },
    { category: "Petite obsession", front: "[Her current obsession]", back: "[How it started / how bad it's got.]" },
    { category: "Son énergie", front: "[Describe her energy in 3–5 words]", back: "[What a room feels like when she walks in.]" },
  ],
  // Running ticker of words — her expressions, nicknames, inside jokes.
  ticker: ["[Expression]", "[Nickname]", "[Inside joke]", "[Favourite word]", "[Another one]"],
};

/* --------------------------------------------------------------------------
   SECTION 04 — THE ARCHIVE
   Photos & videos are picked up AUTOMATICALLY from /public/media/archive/
   (sorted by filename — start names with 01-, 02-… to control the order).
   Add a caption/date below by using the exact filename as the key.
   Videos: .mp4 / .webm. Optional cover image: same name + ".poster.jpg".
   -------------------------------------------------------------------------- */
export const archive = {
  intro: "",
  captions: {
    // "01-img-4987.jpg": { caption: "…", date: "…" },
  } as Record<string, { caption?: string; date?: string; alt?: string }>,
};

/* --------------------------------------------------------------------------
   SECTION 05 — THE PEOPLE
   One object per person. `photo` is optional: put the file in
   /public/media/people/ and write its path, or leave "" for a monogram.
   -------------------------------------------------------------------------- */
export type Person = {
  name: string;
  relation: string;
  photo: string;
  message: string;
  memory: string;
  threeWords: [string, string, string];
};

export const people: Person[] = [
  {
    name: "[Friend's name]",
    relation: "[Friend since…]",
    photo: "/media/people/friend-01.jpg",
    message: "[Their personal message to Claire.]",
    memory: "[Their favourite memory with her.]",
    threeWords: ["[Word]", "[Word]", "[Word]"],
  },
  {
    name: "[Family member's name]",
    relation: "[Relation]",
    photo: "",
    message: "[Their personal message to Claire.]",
    memory: "[Their favourite memory with her.]",
    threeWords: ["[Word]", "[Word]", "[Word]"],
  },
  {
    name: "[Colleague's name]",
    relation: "[Worked together at…]",
    photo: "/media/people/friend-03.jpg",
    message: "[Their personal message to Claire.]",
    memory: "[Their favourite memory with her.]",
    threeWords: ["[Word]", "[Word]", "[Word]"],
  },
  {
    name: "[Friend's name]",
    relation: "[Friend since…]",
    photo: "",
    message: "[Their personal message to Claire.]",
    memory: "[Their favourite memory with her.]",
    threeWords: ["[Word]", "[Word]", "[Word]"],
  },
];

/* --------------------------------------------------------------------------
   SECTION 06 — THE SOUNDTRACK
   playlistUrl: paste a normal Spotify link, e.g.
   https://open.spotify.com/playlist/XXXXXXXX  (it is converted to an embed)
   -------------------------------------------------------------------------- */
export const soundtrack = {
  intro: "",
  playlistUrl: "", // optional Spotify playlist (the embed works on Vercel / Cloudflare, not inside Claude)
  songs: [
    { title: "Juno Love", artist: "Nico Morano, Mewhy", url: "https://open.spotify.com/track/7qC70bOUaH16OI6VXuiqGy", note: "" },
    { title: "Movin' To The Sun", artist: "HUGEL, Ultra Naté", url: "https://open.spotify.com/track/25DgjoTlKK8KjstM4cZ8L2", note: "" },
    { title: "Sweet Release", artist: "Common Saints", url: "https://open.spotify.com/track/3e0mTdrvtD4jlzwlSGUBXB", note: "" },
    { title: "Beirut", artist: "Ibrahim Maalouf", url: "https://open.spotify.com/track/0Sy2FEb4SM0EEZZPCZTolt", note: "" },
  ],
};

/* --------------------------------------------------------------------------
   SECTION 07 — TO BE CONTINUED…
   -------------------------------------------------------------------------- */
export const nextChapter = {
  intro: "",
  wishesTitle: "Ce que je te souhaite",
  wishes: [
    "Une santé de fer",
    "Plein de parties de Yams",
    "Un petit mec qui te fasse encore plus briller",
    "Des voyages",
    "Des fous rires",
    "D’être aussi bien entourée que tu entoures tes gens",
  ],
  placesTitle: "Prochaines destinations ensemble",
  // image: put the photo in /public/media/places/
  places: [
    { place: "Châteaubriant", image: "/media/places/chateaubriant.jpg", why: "" },
    { place: "Sevilla", image: "/media/places/sevilla.jpg", why: "" },
  ],
  // Optional: shown only once at least one is written
  predictions: [] as string[],
};

/* --------------------------------------------------------------------------
   SECTION 08 — THE FINAL MESSAGE
   -------------------------------------------------------------------------- */
export const letter = {
  salutation: "Ma Clairette 🩷",
  paragraphs: [
    "Joyeux anniversaire ! Je ne te souhaite que de belles et bonnes choses, et surtout la santé pour continuer à manger, rire, voyager, scruter l’horoscope, jouer (et gagner) au Skyjo, lire, partager… et rire encore et encore.",
    "Quelle belle rencontre. Quelle chance d’avoir croisé ton chemin. Pétillante, brillante, cultivée, attentionnée : tu es tout ça à la fois, et bien plus encore.",
    "Tu es une personne très importante pour moi, et je te souhaite de recevoir tout l’amour et toute la chaleur que tu envoies autour de toi.",
    "Ce petit univers est à toi. Reviens-y quand tu veux.",
  ],
  signOff: "Avec tout mon amour,",
  signature: "Armi",
  closing: "Happy Birthday, Claire.",
  closingLine: "The world is a little more interesting with you in it.",
};
