/* ============================================================================
   CONTENT — the only file you need to edit.
   ""  = not provided yet → the site shows a labelled placeholder, never a broken image.
   Paths are relative to the site root.
   ========================================================================== */

window.SITE = {
  name: "Arhan Kısa",
  first: "Arhan",
  last: "Kısa",
  title: "Gameplay Programmer / Game Developer",
  location: "Istanbul, Turkey",

  email: "arhankisa4@gmail.com",            // from CV — change if you want a different public address
  github: "https://github.com/WrenchS666",
  githubHandle: "WrenchS666",
  linkedin: "https://www.linkedin.com/in/arhan-k%C4%B1sa-34553a3b5/",
  cv: "assets/cv/Arhan_Kisa_CV.pdf",
  photo: "",                                  // TODO  "assets/img/profile.jpg"  (4:5)
  studyYears: "2023 – present",
};

/* ----------------------------------------------------------------------------
   MEDIA SLOTS — every image / video on the Last Exit case study and home page.
   Fill a value and the empty frame shows the image. Empty = intentionally blank frame.
---------------------------------------------------------------------------- */
window.MEDIA = {
  "le-cover":       "assets/img/projects/last-exit/cover.jpg",          // 21:9 white house in the fog
  "le-video":       "assets/video/last-exit-gameplay.mp4",            // local .mp4, or a YouTube embed URL "https://www.youtube.com/embed/VIDEO_ID"
  "le-combat":      "assets/video/last-exit-combat.mp4",              // hits, gas, roof breaker
  "le-gameplay-1":  "assets/img/projects/last-exit/gameplay-1.jpg",     // 16:9 stairs in the clock tower
  "le-gameplay-2":  "assets/img/projects/last-exit/gameplay-2.jpg",     // 4:3 horde
  "le-gameplay-3":  "assets/img/projects/last-exit/gameplay-3.jpg",     // 4:5 kick
  "le-gameplay-4":  "assets/img/projects/last-exit/gameplay-4.jpg",     // 4:3 generator
  "le-env-1":       "assets/img/projects/last-exit/env-1.jpg",          // 16:9 white house
  "le-env-2":       "assets/img/projects/last-exit/env-2.jpg",          // 4:3 living room
  "le-env-3":       "assets/img/projects/last-exit/env-3.jpg",          // 4:3 Chinatown
  "le-ui-1":        "assets/img/projects/last-exit/ui-1.jpg",           // 16:9 main menu
  "le-ui-2":        "assets/img/projects/last-exit/ui-2.jpg",           // 16:9 in play
  "le-ui-3":        "assets/img/projects/last-exit/ui-3.jpg",           // 16:9 gas warning
  "le-ui-4":        "assets/img/projects/last-exit/ui-4.jpg",           // 16:9 host a match
  "le-arch":        "assets/img/projects/last-exit/architecture.png",   // architecture diagram (PNG/SVG)
  "le-traversal":   "assets/img/projects/last-exit/traversal.png",      // traversal flow diagram (PNG/SVG)
};

/* ----------------------------------------------------------------------------
   PROJECT ARCHIVE — order = order on the page.
   size: "xl" (8 cols, 16:9) · "tall" (4 cols, 4:5) · "sq" (5 cols, 1:1)
         "wide" (7 cols, 3:2) · "md" (4 cols, 4:3)
   status: free text. caseStudy: link to a dedicated page (Last Exit only).
---------------------------------------------------------------------------- */
window.PROJECTS = [
  {
    id: "last-exit",
    short: "Multiplayer parkour shooter. Movement, networking, zombie hordes and two scripted maps in UE5 / C++.",
    title: "Last Exit",
    kind: "Personal project",
    year: "2026",
    desc: "Multiplayer first-person bodycam parkour extraction shooter (PvPvE). Four squads cross a dead forest town, start its generators and race to a helicopter on the hospital roof; movement beats firepower.",
    tech: "Unreal Engine 5.8 · C++",
    role: "Game Developer / Programmer",
    status: "Prototype · in development",
    tags: ["Motion matching", "Replication", "Zombie AI", "Parkour"],
    image: "assets/img/projects/last-exit/env-1.jpg",
    repo: "https://github.com/WrenchS666/LastExit",
    caseStudy: "last-exit.html",
  },
  {
    id: "save-our-ship",
    short: "Internship at Skyfect: developer and programmer on an Unreal Engine game.",
    title: "Save Our Ship (SOS)",
    kind: "Internship · Skyfect",
    year: "2026",
    desc: "Game developer internship at Skyfect (Sep – Dec 2026, remote). Worked as a developer on Save Our Ship (SOS), an Unreal Engine game: wrote gameplay code and implemented features as part of the programming team.",
    tech: "Unreal Engine",
    role: "Game Developer Intern (Programmer)",
    status: "Internship · Sep – Dec 2026",
    tags: ["Gameplay programming", "Unreal Engine", "Team development"],
    image: "",
    noImage: true,                              // no image yet: remove this line when a cover is added
    repo: "",
  },
  {
    id: "maze-afterlight",
    short: "First-person horror in a research facility.",
    title: "The Maze: Afterlight",
    kind: "Academic team project",
    year: "2026",
    desc: "First-person horror in a research facility: cross experiment labyrinths, each with its own hunter and its own sound and light rules.",
    tech: "Unreal Engine 5 · C++",
    role: "Game Developer / Programmer",
    status: "In development",
    tags: ["Unreal Engine 5", "AI hunters", "First-person"],
    image: "assets/img/projects/maze-afterlight/maze_cihaz.jpg",
    repo: "",
  },
  {
    id: "fever-dream",
    short: "First-person parkour and hack-and-slash in Unity.",
    title: "Fever Dream",
    kind: "Academic team project",
    year: "2026",
    desc: "First-person parkour and hack-and-slash game with an absurd comedy tone, set inside a dream. Built by a team of five; a fork of the team repository is on my GitHub.",
    tech: "Unity",
    role: "Game Developer / Programmer",
    status: "In development",
    tags: ["Team project", "Parkour", "Hack-and-slash"],
    image: "",
    noImage: true,                              // no image yet: remove this line when a cover is added
    repo: "https://github.com/WrenchS666/fever-dream",
  },
  {
    id: "uni-group",
    short: "Game prototypes built in small university teams.",
    title: "University group prototypes",
    kind: "Academic · Beykoz University",
    year: "",
    desc: "Game prototypes built in small teams: gameplay mechanics, scene setup and basic UI, with OOP and version control in a cross-functional group and design reviews.",
    tech: "Unity · Unreal Engine",
    role: "Game Developer / Programmer",
    status: "Coursework",
    tags: ["Gameplay", "Scene setup", "UI"],
    image: "",
    noImage: true,                              // no image frame
    repo: "",
  },
  {
    id: "unity-prototypes",
    short: "Small Unity prototypes: movement, AI, level design.",
    title: "Unity single-player prototypes",
    kind: "Personal · work in progress",
    year: "",
    desc: "Small prototypes to practise core Unity and C#: player movement, AI behaviour and level-design fundamentals.",
    tech: "Unity · C#",
    role: "Game Developer / Programmer",
    status: "Work in progress",
    tags: ["Player movement", "AI behaviour", "Level design"],
    image: "",
    noImage: true,                              // no image frame
    repo: "",
  },
  {
    id: "fps-studies",
    short: "Studying competitive shooter mechanics.",
    title: "Competitive FPS mechanics",
    kind: "Personal · study",
    year: "",
    desc: "Studying competitive shooter mechanics and turning design ideas into playable builds.",
    tech: "Unity · C#",                         // TODO confirm engine
    role: "Game Developer / Programmer",
    status: "Ongoing",
    tags: ["FPS", "PvP balance"],
    image: "",
    noImage: true,                              // no image frame
    repo: "",
  },
  {
    id: "le-tools",
    short: "Python scripts that build Last Exit's maps and run its tests.",
    title: "Level & test generators",
    kind: "Tooling · part of Last Exit",
    year: "2026",
    desc: "Python that writes a whole forest town: plan, terrain, houses with furnished rooms, machines and thousands of plants, then imports and places them in Unreal. Other scripts make the zombies and their animations and run the scripted 2-player tests.",
    tech: "Python · Unreal Editor",
    role: "Game Developer / Programmer",
    status: "In use",
    tags: ["Editor scripting", "Automated tests"],
    image: "assets/img/projects/le-tools/cover.jpg",
    repo: "https://github.com/WrenchS666/LastExit/tree/main/Tools",
  },
];
