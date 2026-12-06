/* Seed games. Every word here is original. Difficulty and hours are our own rough estimates.
 * Facts (trophy counts, what can be missed) were cross-checked against community trophy guides
 * and should always be confirmed on your own console's trophy list. */
window.PGG_GAMES = [
{
  id: "elden-ring", title: "Elden Ring", platform: "PS4 / PS5", accent: "#e3b341", showcase: true,
  difficulty: 6, hours: [70, 110], minPlaythroughs: "1 with a cloud-save backup, otherwise 3", online: false,
  trophies: { p: 1, g: 3, s: 14, b: 24 }, missables: 5,
  summary: "No trophy needs a high skill ceiling, but the list is long and a few choices can lock you out. Plan the three endings early, keep one helper character alive, and pick up one weapon before a point of no return.",
  stages: [
    { kind: "prep", tasks: [
      { id: "p1", title: "Check your save safety net", hours: 0.1, tags: [], note: "The three ending trophies each need their own ending. With PS Plus you can upload your save to the cloud and pull it back down to try another ending. Without it, plan on three separate playthroughs." },
      { id: "p2", title: "Pick a forgiving build", hours: 0.5, tags: [], note: "Any starting class can reach the platinum. A sturdy shield and summoned spirit helpers smooth out most bosses early on, and you can respec once you reach a certain point in the story." },
      { id: "p3", title: "Know your online fallback", hours: 0.1, tags: ["online"], note: "Online play is not required. It is only a backup if you miss one particular legendary weapon (see Missables), because another player can drop it for you." }
    ]},
    { kind: "story", tasks: [
      { id: "s1", title: "Limgrave, then clear Stormveil Castle", hours: 6, tags: [], note: "Level a bit in the opening region, then fight through the castle. Take your time here and learn how stamina and rolling work." },
      { id: "s2", title: "Defeat Godrick", hours: 1, tags: [], note: "The first required demigod boss. A trophy for the kill and a Great Rune for your trouble." },
      { id: "s3", title: "Liurnia of the Lakes and the Academy", hours: 8, tags: [], note: "A big open region and a wizard school. The boss at the end of the school also opens up the ability to respec your build." },
      { id: "s4", title: "Defeat Radahn", hours: 2, tags: [], note: "A huge duel in the Caelid wastes. Summon helpers, bring ranged damage, and expect a few retries." },
      { id: "s5", title: "Altus Plateau and the capital, Leyndell", hours: 8, tags: [], note: "The mid-game hub. Before you leave it for good, read the Missables section." },
      { id: "s6", title: "Defeat Morgott", hours: 1.5, tags: [], note: "Guards the capital's inner gate. A required demigod trophy." },
      { id: "s7", title: "Mountaintops of the Giants and the Fire Giant", hours: 5, tags: ["spoiler"], note: "The last big step before the world changes. Burning the Erdtree later transforms the capital, which is exactly why you grab your missable weapon first." },
      { id: "s8", title: "Crumbling Farum Azula and Maliketh", hours: 4, tags: [], note: "A floating ruin with some of the toughest enemies in the story. The boss at the top earns its own trophy." },
      { id: "s9", title: "Defeat Hoarah Loux", hours: 2, tags: ["spoiler"], note: "The last boss fight of the main route. Back up your save once he falls (see Missables)." },
      { id: "s10", title: "Elden Lord ending", hours: 0.3, tags: [], note: "The default ending, and the easiest of the three." },
      { id: "s11", title: "Age of the Stars ending", hours: 0.2, tags: ["spoiler"], note: "Needs a specific side quest finished before the last fight. The steps are in Missables." },
      { id: "s12", title: "Lord of the Frenzied Flame ending", hours: 1.5, tags: ["spoiler"], note: "Needs a detour into the underground area beneath the capital, and a deliberate choice there." }
    ]},
    { kind: "missables", blurb: "Five things can cost you a trophy or a whole playthrough. Skim these before the capital burns.", tasks: [
      { id: "m1", title: "Grab the Bolt of Gransax before the capital changes", hours: 0.5, tags: ["missable"], note: "This legendary spear sits in the capital. Once the Erdtree burns, you cannot get it yourself, and the legendary weapons trophy depends on it. Another player can still drop one for you." },
      { id: "m2", title: "Do not kill Fia, the Deathbed Companion", hours: 0, tags: ["missable"], note: "She is the only way into the area where one required boss lives. If she dies first, that boss trophy is gone for the playthrough." },
      { id: "m3", title: "Finish Ranni's quest, and never hand over the Amber Draught", hours: 3, tags: ["missable", "spoiler"], note: "The Age of the Stars ending and one legendary weapon both run through her questline. Giving her the potion from another character's quest locks her out." },
      { id: "m4", title: "Skip the Needle after taking the Frenzied Flame", hours: 0, tags: ["missable", "spoiler"], note: "Using the Needle in the dragon's arena after taking the flame cancels that ending for the rest of the save." },
      { id: "m5", title: "Back up your save before the final choice", hours: 0.1, tags: ["missable"], note: "You get one ending per save. Upload to the cloud or copy your save right after the last boss, then restore it to take each ending in turn." }
    ]},
    { kind: "cleanup", tasks: [
      { id: "c1", title: "Defeat Rykard", hours: 2.5, tags: [], note: "A required demigod hiding in a volcano manor. Not on the main route, so it is easy to forget." },
      { id: "c2", title: "Defeat Malenia", hours: 4, tags: [], note: "The toughest optional fight for most players. Come back stronger, with a plan for her healing." },
      { id: "c3", title: "Defeat Mohg", hours: 3, tags: [], note: "Lives in a hidden palace reached through the late-game. Another required demigod trophy." },
      { id: "c4", title: "Defeat the ancient dragon lord", hours: 2, tags: ["spoiler"], note: "A secret boss tucked away in the floating ruins. Worth a trophy and a good story beat." },
      { id: "c5", title: "Defeat Fortissax", hours: 2, tags: [], note: "Reached through the dream area that Fia opens. Do this while she is still alive." },
      { id: "c6", title: "Collect all nine legendary weapons", hours: 6, tags: [], note: "Each one is tied to a different boss, chest or quest. Keep a checklist and tick them off as you go." },
      { id: "c7", title: "Collect all six legendary spirit ashes", hours: 3, tags: [], note: "Drops from certain bosses, plus one from a hidden chest. Check each spirit's description in your inventory." },
      { id: "c8", title: "Collect all seven legendary spells", hours: 3, tags: [], note: "A mix of drops, purchases and chests across the map, covering both sorcery and incantations." },
      { id: "c9", title: "Collect every legendary talisman", hours: 2, tags: [], note: "The trophy text lists them. Several come from bosses you will already be fighting." },
      { id: "c10", title: "Bronze sweep", hours: 1, tags: [], note: "Open the trophy list in the game and tick off whatever is left. Most of the bronze trophies arrive on their own as you play." }
    ]},
    { kind: "grind", tasks: [
      { id: "g1", title: "Farm upgrade stones to max one weapon", hours: 6, tags: ["grind"], note: "The one true grind. Find a good stone mine, or a spot that drops them, and settle in with a podcast." },
      { id: "g2", title: "Farm runes for levels and stones", hours: 3, tags: ["grind"], note: "Pick any late-game spot with an easy loop. A small boost to your runes makes this much faster." }
    ]}
  ],
  tips: [
    "Nothing in the base game requires online play, and the expansion is not needed for the platinum. Check your own trophy list to confirm.",
    "Use a note app or the in-game map markers to track legendary items. The game does not keep a checklist for you.",
    "If a boss feels unfair, level up, summon a helper, or come back later. None of the required bosses are meant to be beaten on the first try."
  ]
},
{
  id: "god-of-war-2018", title: "God of War (2018)", platform: "PS4 / PS5", accent: "#d8483b",
  difficulty: 4.5, hours: [35, 50], minPlaythroughs: "1", online: false,
  trophies: { p: 1, g: 5, s: 9, b: 22 }, missables: 0,
  summary: "A friendly list. No trophy depends on difficulty, nothing is truly missable thanks to free roam after the credits, and the only real test is the final optional boss.",
  stages: [
    { kind: "prep", tasks: [
      { id: "p1", title: "Choose any difficulty", hours: 0.1, tags: [], note: "No trophy needs a harder setting, and you can switch difficulty at any time from the options menu." }
    ]},
    { kind: "story", tasks: [
      { id: "s1", title: "Play through the main story", hours: 14, tags: [], note: "Soak it in. Pick up what you run into, but do not chase every collectible yet because many need skills you will get later." }
    ]},
    { kind: "missables", tasks: [
      { id: "m1", title: "Relax: nothing is permanently missable", hours: 0, tags: [], note: "After the credits you get free roam and can return everywhere. One puzzle chest does close off, but there are more than enough others to cover the trophy." }
    ]},
    { kind: "cleanup", tasks: [
      { id: "c1", title: "Sweep collectibles area by area", hours: 10, tags: [], note: "Ravens, artifacts, shrines, rune-sealed chests and dig spots. A map tracker keeps this quick." },
      { id: "c2", title: "Finish the side quests", hours: 3, tags: [], note: "The favors scattered around the realm. Several feed into the trophies for collecting." },
      { id: "c3", title: "Open the two bonus realms", hours: 1, tags: [], note: "Find the eight face-locked chests that hold language ciphers. Four unlock each realm." },
      { id: "c4", title: "Clear the fire realm's trials", hours: 3, tags: [], note: "A series of combat challenges that get harder tier by tier." },
      { id: "c5", title: "Max out your weapons and armor", hours: 2, tags: [], note: "The best gear and the top weapon upgrades are only available after the story. You will want them for the final fights." },
      { id: "c6", title: "Defeat all eight Valkyries", hours: 4, tags: [], note: "Hard optional bosses scattered across the map. Bring your best build and be patient." }
    ]},
    { kind: "grind", tasks: [
      { id: "g1", title: "Collect the currency for the mist realm chests", hours: 3, tags: ["grind"], note: "The mist realm is a loop of fights that pays out echoes. You need a large total to buy every chest." },
      { id: "g2", title: "Defeat the Valkyrie Queen", hours: 1.5, tags: [], note: "The hardest fight in the game and the last big hurdle. Save it for when your gear is maxed." }
    ]}
  ],
  tips: ["Save the Valkyrie Queen for last, with fully upgraded gear.", "A collectible map or checklist app saves hours of wandering."]
},
{
  id: "marvels-spider-man", title: "Marvel's Spider-Man", platform: "PS4 / PS5", accent: "#2f7bff",
  difficulty: 3, hours: [25, 30], minPlaythroughs: "1", online: false,
  trophies: { p: 1, g: 2, s: 10, b: 38 }, missables: 0,
  summary: "Mostly a completion list: finish the story, then clear every district. It is a short, easy platinum, with one smart habit that saves a lot of replaying later.",
  stages: [
    { kind: "prep", tasks: [
      { id: "p1", title: "Hold on to your upgrade tokens", hours: 0.1, tags: [], note: "Do not spend challenge and base tokens early. You want enough left at the end to buy every suit the list needs without replaying challenges for more." }
    ]},
    { kind: "story", tasks: [
      { id: "s1", title: "Beat the main story", hours: 9, tags: [], note: "Collectibles and suits unlock as you progress, so story first means less running around the map later." }
    ]},
    { kind: "missables", tasks: [
      { id: "m1", title: "Nothing is missable", hours: 0, tags: [], note: "Free roam stays open after the credits, so you can finish anything you skipped in any order." }
    ]},
    { kind: "cleanup", tasks: [
      { id: "c1", title: "Reveal every collectible with the radio towers", hours: 1, tags: [], note: "Climbing each tower marks nearby items on your map. Do them first so the rest is a checklist." },
      { id: "c2", title: "Clear each district to full completion", hours: 8, tags: [], note: "Crimes, hideouts, research stations and more. Take one district at a time and finish it before moving on." },
      { id: "c3", title: "Find backpacks, landmarks and pigeons", hours: 4, tags: [], note: "The collectibles that take the most hunting. The map markers make most of them painless." },
      { id: "c4", title: "Unlock every skill and the suits the list needs", hours: 2, tags: [], note: "Buy suits and skills with the tokens you saved, then check which ones you still need." },
      { id: "c5", title: "Craft the required gadget and suit upgrades", hours: 1, tags: [], note: "Spend your crafted materials on the upgrade trophies once your resources have piled up." }
    ]},
    { kind: "grind", tasks: [
      { id: "g1", title: "Replay challenges for tokens if you run short", hours: 3, tags: ["grind"], note: "Only needed if you overspent. A bronze or silver result on most challenges is enough for what the list asks." }
    ]}
  ],
  tips: ["No base-game trophy is tied to difficulty, so play on whatever you like.", "Check your trophy list for expansion trophies. They are not needed for the base platinum."]
},
{
  id: "ghost-of-tsushima", title: "Ghost of Tsushima", platform: "PS4 / PS5", accent: "#c9363e",
  difficulty: 3, hours: [40, 60], minPlaythroughs: "1", online: false,
  trophies: { p: 1, g: 2, s: 9, b: 40 }, missables: 0,
  summary: "A big, calm open-world checklist. Nothing is missable, the story can be played on Easy, and the multiplayer and island expansion trophies are not part of the platinum.",
  stages: [
    { kind: "prep", tasks: [
      { id: "p1", title: "Make manual saves a habit", hours: 0.1, tags: [], note: "Quest bugs happen. A manual save before each tale lets you reload instead of redoing hours of work." },
      { id: "p2", title: "Importing an old save? Check it first", hours: 0.1, tags: [], note: "If you finished the PS4 version, moving that save to the PS5 version may unlock most of the list. Confirm on your own console before you start from scratch." }
    ]},
    { kind: "story", tasks: [
      { id: "s1", title: "Play through the main story", hours: 15, tags: [], note: "Easy difficulty is fine for the platinum. Cutscenes cannot be skipped, so plan your time." }
    ]},
    { kind: "missables", tasks: [
      { id: "m1", title: "No locked trophies", hours: 0, tags: [], note: "Free roam continues after the ending. Finish tales one at a time so a stuck quest does not block another." }
    ]},
    { kind: "cleanup", tasks: [
      { id: "c1", title: "Liberate all three regions", hours: 10, tags: [], note: "Clear every outpost and camp. Resources from camps help you fully upgrade your gear." },
      { id: "c2", title: "Complete every side tale", hours: 10, tags: [], note: "There are dozens of them. Doing one region at a time keeps the travel short." },
      { id: "c3", title: "Finish the mythic tales", hours: 4, tags: [], note: "A handful of longer quests that reward powerful abilities and gear." },
      { id: "c4", title: "Duels and hot springs", hours: 3, tags: [], note: "Mostly quick stops that you can pick up on the way between objectives." },
      { id: "c5", title: "Shrines, haiku, bamboo and lighthouses", hours: 4, tags: [], note: "The classic collectibles. Several of the trophies only ask for part of the total, so you can stop when the trophy pops." },
      { id: "c6", title: "The miscellaneous stragglers", hours: 3, tags: [], note: "A few odd trophies like photo mode and certain collectibles. Open your trophy list to see what is left." }
    ]},
    { kind: "grind", tasks: [
      { id: "g1", title: "Anything outpost-related that needs fresh enemies", hours: 1, tags: ["grind"], note: "One kill-style trophy needs enemies in specific spots. Do it while you are clearing the camps, not afterward." }
    ]}
  ],
  tips: ["The multiplayer mode and the island expansion have their own trophies that are not needed here.", "Keep a few manual save slots rotating."]
},
{
  id: "gta-v", title: "Grand Theft Auto V", platform: "PS4 / PS5", accent: "#46b36c",
  difficulty: 5, hours: [140, 200], minPlaythroughs: "1", online: true,
  trophies: { p: 1, g: 3, s: 5, b: 42 }, missables: 6,
  summary: "Long rather than hard. Three huge goals carry the platinum: 100% completion, enough gold medals, and a high rank online. One choice near the end protects six trophies, so make it deliberately.",
  stages: [
    { kind: "prep", tasks: [
      { id: "p1", title: "Never use cheats on your platinum save", hours: 0.1, tags: [], note: "Using a cheat turns off trophies for that session. Keep your serious run clean." },
      { id: "p2", title: "Keep several manual saves", hours: 0.1, tags: [], note: "Rotate saves through the story, and always keep one right before the final choice." }
    ]},
    { kind: "story", tasks: [
      { id: "s1", title: "Play the main story missions in order", hours: 45, tags: [], note: "The story trophies come on their own. Try for gold on missions as you go, since you need a large number of gold medals later." },
      { id: "s2", title: "Start character side content as it unlocks", hours: 0, tags: [], note: "Some side work, like certain activities, is easiest while the story is still going." }
    ]},
    { kind: "missables", blurb: "Six trophies can be lost if you take the wrong ending choice. Read this before the last few missions.", tasks: [
      { id: "m1", title: "Pick the third option at the final choice", hours: 0, tags: ["missable", "spoiler"], note: "It keeps all three main characters alive, which keeps every missable trophy within reach after the credits." },
      { id: "m2", title: "Do the three-character trophy before the last missions", hours: 1, tags: ["missable"], note: "One trophy needs all three main characters to take part, so finish it while the story is still open." },
      { id: "m3", title: "Watch for the two limited-opportunity trophies", hours: 3, tags: ["missable"], note: "Two of the six only turn up in a few situations. Look up Altruist Acolyte and Wanted: Alive or Alive on your trophy list and keep a save in case you miss a chance." }
    ]},
    { kind: "cleanup", tasks: [
      { id: "c1", title: "Reach 100% game completion", hours: 25, tags: [], note: "Story missions, one character's side missions, a set of hobbies, random events, and a mixed bag of collectibles. Linking an account online shows a detailed checklist." },
      { id: "c2", title: "Earn gold on 70 mission medals", hours: 10, tags: [], note: "You only need part of the available medals. Replay missions from the menu, and note that objectives add up across attempts." },
      { id: "c3", title: "Stunt jumps, bridges and the rest of the collectibles", hours: 5, tags: [], note: "Use a map as you go. Many of these pop at the same time as your completion percentage climbs." }
    ]},
    { kind: "grind", tasks: [
      { id: "g1", title: "Online: finish the quick starter trophies", hours: 10, tags: ["online", "grind"], note: "A set of small online activities. Playing with a friend makes them far less lonely." },
      { id: "g2", title: "Online: reach the rank trophy", hours: 60, tags: ["online", "grind"], note: "The biggest time sink in the list. Pick the activities you enjoy and play a few rounds a day." }
    ]}
  ],
  tips: ["The online trophies need the online servers to be available. Check before you commit.", "Expansion trophies for the heist and editor are separate and not needed for this platinum."]
}
];
