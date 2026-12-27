/*
 * CENTRAL CONFIG
 * --------------
 * Change any text, link, image, song or project in this file.
 * Save the file and reload the page. Every tab reads from this object.
 *
 * Leave a value as "" until you have it. The site shows an empty state.
 * Images can be local paths such as "me.jpg" or https:// URLs.
 * Links must start with https://. This file is public: no tokens or passwords.
 */
window.SITE_CONFIG = {
  site: {
    title: "Kris Xion — XION",
    description:
      "Personal portfolio of Kris Xion: Discord bot development, Minecraft communities and digital projects.",
    frameColor: "#111113",
    background: "#09090b"
  },

  profile: {
    name: "Xion",
    handle: "Kris Xion",
    avatar: "avatar.png", // square image
    discordUserId: "1399272841740025926", // you need to stay in discord.gg/lanyard
    bio: "building things across digital spaces. i'm Kris Xion, and i work across discord development, minecraft communities and digital projects, constantly experimenting with new ideas."
  },

  // `cover` is also the blurred background of the whole site.
  // Home page extras: the typing line and the small tags.
  extras: {
    roles: ["Discord bot development", "Minecraft communities", "Server administration", "Web experiments"],
    tech: ["JavaScript", "Node.js", "Discord.js", "MongoDB", "HTML", "CSS"]
  },

  featuredTrack: {
    title: "",
    artist: "",
    cover: "ambient.jpg",
    lyricMessage: ""
  },

  // Paste the part after /track/, /album/ or /playlist/ into embedId.
  music: {
    title: "music",
    subtitle: "what i'm listening to",
    embedType: "track", // "track", "album" or "playlist"
    embedId: "38YODMSEAxrPePNDuLb0Qu",
    embedName: "Tadha — Yabesh Thapa, Oshin Karki", // e.g. "Song name — Artist"
    description: "",
    embedHeight: 352, // use 480 for a playlist
    openLabel: "open in spotify",
    note: "player powered by spotify",
    emptyTitle: "no music added yet",
    emptyText: "a featured track will show up here once i've picked it."
  },

  // `url` makes the card clickable. To add a screenshot, change `image`.
  // For Valenca, move features from `planned` into `implemented` or `inProgress` as they happen.
  projects: [
    {
      id: "mcpe",
      title: "MCPE Community",
      url: "https://mcpetiers.in",
      date: "active community",
      metric: "9K+",
      metricLabel: "members",
      image: "mcpe.jpg",
      category: "Minecraft community / community management",
      description:
        "A Minecraft community built around PvP, competitive player tierlists, discussions, resources and events.",
      details:
        "My involvement includes community administration, staff organization, engagement strategies, event planning and community infrastructure.",
      stats: [{ value: "9K+", label: "members" }],
      moreStats: [],
      tags: ["discord", "minecraft", "pvp", "events"]
    },
    {
      id: "xreyox",
      title: "Xreyox",
      url: "https://xreyox-website.vercel.app/",
      date: "my discord bot",
      image: "xreyox.jpg",
      category: "Discord bot",
      description: "A single Discord bot for a whole server.",
      details: "Covers moderation, security, economy, levelling, tickets and music.",
      stats: [],
      moreStats: [],
      tags: ["discord", "moderation", "economy", "tickets", "music"]
    },
    {
      id: "valenca",
      title: "Valenca Bot",
      url: "",
      date: "in development",
      image: "valenca.gif",
      category: "Discord bot development / automation",
      description:
        "A Discord bot project for gaming communities and competitive tierlist systems.",
      details:
        "Ongoing work across planning, implementation, debugging, infrastructure and features. The list below is planned scope, not a list of finished features.",
      implemented: [],
      inProgress: [],
      planned: [
        "Minecraft Bedrock tierlists",
        "Minecraft Java tierlists",
        "Valorant tierlists",
        "Call of Duty and other game communities",
        "tester management",
        "queue management",
        "result systems",
        "player profiles",
        "statistics",
        "Discord Components V2",
        "private server admin commands"
      ],
      stats: [],
      moreStats: [],
      tags: ["JavaScript", "Node.js", "Discord.js", "MongoDB", "Discord API"]
    },
    {
      id: "servers",
      title: "Minecraft Server Systems",
      url: "",
      date: "ongoing",
      image: "servers.jpg",
      category: "Minecraft / server administration",
      description:
        "Technical exploration and practical server work across Java and Bedrock environments.",
      details:
        "Plugin research and configuration, custom gameplay systems, server optimization, PvP systems, administration and gameplay balancing.",
      stats: [],
      moreStats: [],
      tags: ["Java", "Bedrock", "administration", "PvP"]
    },
    {
      id: "experiments",
      title: "Digital Experiments",
      url: "",
      date: "open shelf",
      image: "experiments.jpg",
      category: "Independent projects / experiments",
      description:
        "Room for smaller things: Discord automation, interface design, community systems, server tools, web and gaming experiments.",
      details: "Nothing specific listed yet.",
      stats: [],
      moreStats: [],
      tags: ["automation", "web", "tools"]
    }
  ],

  // Write paragraphs in `content`, then set `category`, `dateLabel` and `date`.
  journal: {
    title: "journal",
    subtitle: "little notes from me",
    posts: [
      {
        id: "evening",
        title: "My kind of evening",
        date: "",
        dateLabel: "note",
        category: "life",
        cover: "cozy.jpg",
        excerpt: "Coffee, a charged phone and my bros.",
        content: ["A cup of coffee, a fully charged phone and a gaming session with my bros. Nothing fancy. Those are the evenings I actually enjoy."]
      },
      {
        id: "xreyox",
        title: "What I'm building right now",
        date: "",
        dateLabel: "note",
        category: "projects",
        cover: "xreyox.jpg",
        excerpt: "Xreyox, my Discord bot, and its website.",
        content: ["I'm building Xreyox, my Discord bot, and its website. It's what I'm giving my time to these days."]
      },
      {
        id: "playing",
        title: "When I'm playing",
        date: "",
        dateLabel: "note",
        category: "games",
        cover: "servers.jpg",
        excerpt: "Minecraft, Roblox, SMPs and PvP.",
        content: ["Minecraft and Roblox. But what I love most in Minecraft is an SMP with my friends, and a good round of PvP."]
      }
    ]
  },

  more: {
    title: "more",
    subtitle: "about me, what i use and how to reach me",
    tiles: [
      { id: "stack", title: "stack", subtitle: "skills & tools", icon: "layers" },
      { id: "contact", title: "contact", subtitle: "say hi", icon: "chat" },
      { id: "about", title: "about me", subtitle: "Kris Xion", icon: "code", wide: true }
    ],

    about: {
      title: "about me",
      paragraphs: [
        "I'm Kris Xion, usually just Xion. I like building things and seeing how they hold up when people use them.",
        "Most of my time goes into Discord systems, Minecraft communities and whatever digital project I'm experimenting with. I'm still learning, and that's a large part of the fun."
      ]
    },

    stack: {
      title: "stack",
      subtitle: "things i work with or explore, not a ranking of how good i am",
      sections: [
        {
          title: "development",
          layout: "daily",
          items: [
            { name: "JavaScript", label: "language", brand: "javascript" },
            { name: "HTML", label: "markup" },
            { name: "CSS", label: "styling" },
            { name: "Node.js", label: "runtime", brand: "nodedotjs" },
            { name: "Discord.js", label: "library", brand: "discord" },
            { name: "MongoDB", label: "database", brand: "mongodb" }
          ]
        },
        {
          title: "platforms and systems",
          layout: "daily",
          items: [
            { name: "Discord API", label: "platform", brand: "discord" },
            { name: "Minecraft Java", label: "platform" },
            { name: "Minecraft Bedrock", label: "platform" },
            { name: "Discord servers", label: "infrastructure", brand: "discord" },
            { name: "Minecraft servers", label: "administration" }
          ]
        },
        {
          title: "other areas",
          layout: "daily",
          items: [
            { name: "Community", label: "management" },
            { name: "Discord", label: "server organization" },
            { name: "Projects", label: "planning" },
            { name: "UI/UX", label: "experimentation" },
            { name: "Technical", label: "troubleshooting" }
          ]
        }
      ]
    },

    // Fill in `url` to make a social clickable. Discord: a `handle` gives a copy button.
    contact: {
      title: "contact",
      subtitle: "for projects, communities or a good question",
      email: "kris.zion17@gmail.com",
      copyLabel: "copy",
      copiedLabel: "copied",
      socials: [
        // Add more later, e.g. { label: "github", handle: "@name", url: "https://github.com/name", brand: "github" }
        { label: "discord", handle: "krisxion", url: "", brand: "discord", copy: true }
      ]
    }
  }
};

/* Your own words. Edit any line. */
window.SITE_CONFIG.personal = {
  sections: [
    { title: "right now", text: ["I'm building Xreyox, my Discord bot, and its website. It's what I'm giving my time to these days."] },
    { title: "when i'm playing", text: ["Minecraft and Roblox. But what I love most in Minecraft is an SMP with my friends, and a good round of PvP."] },
    { title: "my kind of evening", text: ["A cup of coffee, a fully charged phone and a gaming session with my bros. Nothing fancy. Those are the evenings I actually enjoy."] }
  ],
  songsTitle: "songs i keep coming back to",
  songs: ["Tadha", "Kasari · Yabesh Thapa", "Ishq Di Baajiyaan", "K Yo Maya Ho", "I Wanna Be Yours"],
  songsNote: "Tadha comes first. Kasari is right behind it.",
  songLinks: {
    "Tadha": "38YODMSEAxrPePNDuLb0Qu",
    "Kasari · Yabesh Thapa": "2rXfg1yLOb8tKgSM7Xj5UH",
    "Ishq Di Baajiyaan": "6gHVMInOPMsA4ujf0nWHSt",
    "K Yo Maya Ho": "27ejNnVdZ1RgjLtp2Jf0BD",
    "I Wanna Be Yours": "5XeFesFbtLpXzIVDNQP22n"
  }
};
