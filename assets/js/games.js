/* Seed games. Every word here is original. Difficulty and hours are our own rough estimates.
 * Facts (trophy counts, what can be missed) were cross-checked against community trophy guides
 * and should always be confirmed on your own console's trophy list. */
window.PGG_GAMES = [
{
  id: "elden-ring", title: "Elden Ring", platform: "PS4 / PS5", accent: "#e3b341", showcase: true,
  difficulty: 6, hours: [70, 110], minPlaythroughs: "1 with a cloud-save backup, otherwise 3", online: false,
  trophies: { p: 1, g: 3, s: 14, b: 24 }, missables: 5,
  summary: "The list is long rather than punishing. You need 30 boss kills, four collection trophies and the three endings, and every one of them can be done in a single playthrough if you back up your save before the final choice and grab one spear before the capital falls.",
  stages: [
    { kind: "prep", tasks: [
      { id: "p1", title: "Set up a save safety net", hours: 0.1, tags: [], note: "Each ending trophy needs its own ending, and a save can only take one. A PlayStation Plus cloud upload (PS4 and PS5) or a USB stick (PS4 only) lets you restore the save and take the next ending. Turn off automatic save syncing first so the cloud copy is not overwritten." },
      { id: "p2", title: "Pick a forgiving build", hours: 0.5, tags: [], note: "Nothing on the list asks for a particular class. A ranged caster keeps distance from bosses, and summoned spirit helpers soften many fights. Levels are free to raise, so over-levelling is a valid way to cope with a hard boss." },
      { id: "p3", title: "Know the online fallback", hours: 0.1, tags: ["online"], note: "Online is never required. Other players can drop legendary armaments and talismans to you, which is a rescue if you miss one. Legendary ashen remains and spells cannot be given, so you must find those yourself." }
    ]},
    { kind: "story", blurb: "A route that picks up every boss trophy at its first natural chance, so the cleanup list stays short. Order inside a region is flexible.", tasks: [
      { id: "s1", title: "Limgrave: Margit and Leonine Misbegotten", hours: 7, tags: [], note: "Explore the first regions, find flask upgrades, then beat Margit, the Fell Omen at the Stormveil gate. Leonine Misbegotten waits in Castle Morne on the Weeping Peninsula and drops a legendary armament, so take him down early." },
      { id: "s2", title: "Stormveil Castle and Godrick; restore a Great Rune", hours: 5, tags: [], note: "Godrick is the first Shardbearer and gives a Great Rune. Restoring a Great Rune at a Divine Tower is its own trophy, and you will also reach Roundtable Hold, another trophy, once Melina invites you from a site of grace." },
      { id: "s3", title: "Academy of Raya Lucaria: Red Wolf and Rennala", hours: 7, tags: [], note: "Grab the Academy Glintstone Key to open the gate. Two boss trophies live inside: the Red Wolf of Radagon and Rennala, Queen of the Full Moon. Caria Manor, next on the route, holds Royal Knight Loretta." },
      { id: "s4", title: "Caria Manor: Royal Knight Loretta, plus a legendary sword", hours: 2.5, tags: [], note: "Loretta is a boss trophy. The Sword of Night and Flame sits in a chest in a locked room reached from above, which makes it a legendary armament you can claim on the way." },
      { id: "s5", title: "Redmane Castle: Shardbearer Radahn", hours: 3.5, tags: [], note: "A large open fight. In the castle plaza, the Misbegotten Warrior and Crucible Knight drop the Ruins Greatsword, another legendary armament." },
      { id: "s6", title: "Underground: Siofra River, Nokron, Ainsel River, Lake of Rot", hours: 8, tags: [], note: "A chain of hidden regions with six boss trophies: Mimic Tear, Valiant Gargoyles, Ancestor Spirit, Regal Ancestor Spirit, Dragonkin Soldier of Nokstella and Astel. It also holds several legendary items, listed in the deep-dive sections." },
      { id: "s7", title: "Altus Plateau: Elemer, Rykard, Godskin Noble, Makar", hours: 8, tags: [], note: "Elemer of the Briar waits in the Shaded Castle and drops the Marais Executioner's Sword. Volcano Manor on Mt. Gelmir has two more trophies, Shardbearer Rykard and Godskin Noble. Magma Wyrm Makar lives in the Ruin-Strewn Precipice." },
      { id: "s8", title: "Leyndell: Godfrey and Morgott, and pick up Bolt of Gransax", hours: 6, tags: ["missable"], when: "Before defeating Maliketh in Crumbling Farum Azula.", note: "Godfrey the First Lord guards the Erdtree Sanctuary and Shardbearer Morgott is the last fight of the capital. Collect Bolt of Gransax from the golden spear before leaving for the Mountaintops; see Missables." },
      { id: "s9", title: "Mountaintops of the Giants: Commander Niall and the Fire Giant", hours: 5, tags: ["spoiler"], note: "Castle Sol has Commander Niall and a chest with the Eclipse Shotel. The Fire Giant opens the way to the Forge of the Giants, where Melina's talk sets the Erdtree alight and gives the Erdtree Aflame trophy." },
      { id: "s10", title: "Crumbling Farum Azula: Godskin Duo, Maliketh, Placidusax", hours: 6, tags: ["spoiler"], note: "The Godskin Duo and Maliketh the Black Blade are on the main path, and Dragonlord Placidusax is a hidden boss in the same ruin. The invader Bernahl near the end drops the Devourer's Scepter. Beating Maliketh turns Leyndell into the Ashen Capital." },
      { id: "s11", title: "Ashen Capital: Hoarah Loux, then the final boss", hours: 3, tags: ["spoiler"], note: "Hoarah Loux the Warrior is a silver trophy. The final fight follows him. Do not touch the statue afterwards before you read the Endings section." },
      { id: "s12", title: "Elden Lord ending", hours: 0.3, tags: [], note: "The default ending. Back up your save first, then interact with the statue after the final boss." },
      { id: "s13", title: "Age of the Stars ending", hours: 0.3, tags: ["spoiler"], note: "Restore the backup, then use Ranni's summon sign near the fractured grace. It exists only if you finished her questline and she is alive." },
      { id: "s14", title: "Lord of the Frenzied Flame ending", hours: 1, tags: ["spoiler"], note: "Restore the backup again, take the Three Fingers' flame in the Subterranean Shunning-Grounds, then finish the game and accept the ending at the statue." }
    ]},
    { kind: "missables", blurb: "Five things can cost you a trophy or force a replay. Read these before you leave Leyndell and again before the final fight.", tasks: [
      { id: "m1", title: "Collect Bolt of Gransax before Maliketh dies", hours: 0.5, tags: ["missable"], when: "Before defeating Maliketh in Crumbling Farum Azula.", note: "The spear is in Leyndell, Royal Capital. After Maliketh falls, the capital becomes the Ashen Capital and the weapon is gone for that save, which also blocks the Legendary Armaments trophy unless another player drops one to you. A path to it opens once you beat Godfrey and unlock the Erdtree Sanctuary grace: go west, take the elevator down, pass two Perfumers, and jump onto the giant spear." },
      { id: "m2", title: "Keep Fia, the Deathbed Companion, alive", hours: 0, tags: ["missable"], when: "Until you beat Lichdragon Fortissax.", note: "Fortissax is tied to Fia. After the Erdtree burns she moves to Deeproot Depths, where the fight is set up. Killing her first can cost you that boss trophy for the playthrough." },
      { id: "m3", title: "Finish Ranni's quest and never harm her", hours: 4, tags: ["missable", "spoiler"], when: "Her quest must be finished before the final fight, and she must be alive.", note: "The Dark Moon Greatsword is the end of her questline and the Age of the Stars ending depends on it. Killing the questgiver, or taking another ending first, closes the Age of the Stars route on that save." },
      { id: "m4", title: "Take only one ending per save", hours: 0.1, tags: ["missable"], when: "After the final boss, before touching the statue.", note: "Resting at the fractured grace after the final boss is safe. The statue triggers the ending. Back up the save first, then restore it between endings." },
      { id: "m5", title: "Take the Frenzied Flame only after the other endings are secured", hours: 0.5, tags: ["missable", "spoiler"], when: "Do the last step only after your Elden Lord and Age of the Stars endings are done.", note: "Taking the Three Fingers' flame cancels the other two endings on that save. You can prepare the route earlier, but hold off on the final step in the Subterranean Shunning-Grounds until you have the other two." }
    ]},
    { kind: "cleanup", tasks: [
      { id: "c1", title: "Unlock the Haligtree route and defeat Malenia and Loretta", hours: 6, tags: [], note: "Reaching the Haligtree needs both halves of the Haligtree Secret Medallion, one from the Albinauric side and one from Castle Sol. Miquella's Haligtree has Loretta, Knight of the Haligtree, and Elphael below it has Shardbearer Malenia, the hardest fight on the list for most players." },
      { id: "c2", title: "Defeat Mohg, Lord of Blood, and Mohg, the Omen", hours: 4, tags: [], note: "Shardbearer Mohg is in Mohgwyn Palace, entered through a blood-marked portal in the west Mountaintops. Mohg, the Omen is in the Subterranean Shunning-Grounds under Leyndell, which is also where the Frenzied Flame path starts." },
      { id: "c3", title: "Defeat Lichdragon Fortissax", hours: 2, tags: [], note: "Reach Deeproot Depths through the coffin by the Great Waterfall Basin grace after the Valiant Gargoyles, and fight in the dream Fia sets up. Only possible once the Erdtree has burned." },
      { id: "c4", title: "Sweep any remaining boss trophies", hours: 2, tags: [], note: "Open the trophy list and compare it with the Boss trophies section. Most bosses stay available after the ending as long as you decline New Game Plus." },
      { id: "c5", title: "Collect the nine legendary armaments", hours: 4, tags: [], note: "Each one has a fixed source: a boss drop, a chest or a quest step. The full list is in the Legendary Armaments section." },
      { id: "c6", title: "Collect the six legendary ashen remains", hours: 2.5, tags: [], note: "Mostly boss drops and chests. Weapons that come from boss remembrances do not count towards the weapon trophy." },
      { id: "c7", title: "Collect the seven legendary sorceries and incantations", hours: 2.5, tags: [], note: "A mix of chests, NPCs and boss drops. Other players cannot drop these for you." },
      { id: "c8", title: "Collect the eight legendary talismans", hours: 2.5, tags: [], note: "One needs a Stonesword Key and one is only reachable in the Ashen Capital. See the Talismans list." },
      { id: "c9", title: "Check the trophy list and finish the bronze stragglers", hours: 1, tags: [], note: "Open the in-game trophy list and confirm only the platinum remains." }
    ]},
    { kind: "grind", tasks: [
      { id: "g1", title: "Upgrade one armament to its highest level", hours: 6, tags: ["grind"], note: "The God-Slaying Armament trophy wants any armament at its top stage. The top-tier smithing stones are scarce, so decide on one weapon early and save the stones for it. Somber weapons have a shorter ladder." },
      { id: "g2", title: "Farm runes if you want more levels", hours: 2, tags: ["grind"], note: "Optional. Pick a late-game spot with a quick loop and a rune-boost item." }
    ]}
  ],
  tips: [
    "Nothing in the base game needs online play, and the expansion has no extra trophies. Always confirm on your own trophy list.",
    "Every boss trophy can be picked up after the ending, as long as you decline New Game Plus when asked.",
    "The game does not track legendary items for you, so keep a list."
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
      { id: "m1", title: "Choose Option C, Deathwish, at the final choice", hours: 0, tags: ["missable", "spoiler"], when: "At the end of the story. Make a manual save just before.", note: "It is the choice that keeps all three main characters alive, so every other trophy stays reachable after the credits." },
      { id: "m2", title: "Do Three Man Army before the last missions", hours: 1, tags: ["missable"], when: "Before the final story missions.", note: "After Friends Reunited, call the other two, collect them in a four-door car, drive into Los Santos International Airport for a three-star wanted level and survive three minutes. Choosing Option C keeps it available after the credits." },
      { id: "m3", title: "Earn Altruist Acolyte and Wanted: Alive or Alive", hours: 3, tags: ["missable"], when: "Before the final story missions.", note: "Both are Trevor tasks. Altruist Acolyte: give a passenger from a Hitch Lift, Domestic or Drunk Driver random event a lift to the Altruist Cult on Mount Chiliad. Wanted: Alive or Alive: finish a bail-bond job without killing the target and hand them to Maude." }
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
