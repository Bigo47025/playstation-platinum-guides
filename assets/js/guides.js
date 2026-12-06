/* Written guide content that sits beside each roadmap: overview warnings, per-trophy tips, common mistakes,
 * deep-dive sections. All text is original. Facts were cross-checked against several public trophy guides and
 * wikis; where sources disagreed or we were unsure, the detail was left out. Confirm on your own trophy list. */
(function () {
  var G = {};
  function g(id, extra) { G[id] = extra; }

  g("elden-ring", {
    warnings: [
      { tag: "missable", text: "Bolt of Gransax (a legendary armament) is lost for the playthrough once Maliketh is defeated." },
      { tag: "missable", text: "Each of the three ending trophies needs a separate ending. Back up your save before the final choice." },
      { tag: "missable", text: "Keep Fia alive for Lichdragon Fortissax, and keep Ranni alive and your quest on track for Age of the Stars." },
      { tag: "info", text: "No online play is required. No trophies are tied to difficulty, because there is no difficulty setting." }
    ],
    trophyTips: [
      { name: "Elden Lord / Age of the Stars / Lord of Frenzied Flame", tier: "g", tip: "Three golds, one ending each. The cleanest path is one run with two restores from a cloud or USB backup, in the order Elden Lord, Age of the Stars, then Frenzied Flame." },
      { name: "Legendary Armaments", tier: "s", tip: "Nine weapons, all from the open world. Bolt of Gransax is the only one you can truly lose. If the trophy does not pop with all nine, reports say moving them into a storage chest and back out triggers it." },
      { name: "Legendary Ashen Remains", tier: "s", tip: "Six spirit summons from bosses and chests. Boss-remembrance rewards are a different category and do not count." },
      { name: "Legendary Sorceries and Incantations", tier: "s", tip: "Seven spells. Players cannot pass these to each other, and none of them is missable, so you can collect them after the story." },
      { name: "Legendary Talismans", tier: "s", tip: "Eight talismans. One is behind a Stonesword Key door and one is found only in the Ashen Capital, so keep a spare key and finish the capital before the sweep." },
      { name: "God-Slaying Armament", tier: "s", tip: "Any one weapon at its top upgrade stage. The top-tier stones are rare, so choose the weapon early rather than splitting stones across several." },
      { name: "Shardbearer Malenia", tier: "s", tip: "The toughest optional boss for most players. Come in with high health, a plan for her self-healing, and patience. Summons are allowed." },
      { name: "Shardbearer Rykard", tier: "s", tip: "Optional, found in Volcano Manor. There is more than one way in, so check which requests you are willing to accept." },
      { name: "Lichdragon Fortissax", tier: "b", tip: "Missable only if Fia dies first. After the Erdtree burns she waits in Deeproot Depths." },
      { name: "Erdtree Aflame", tier: "b", tip: "Triggered automatically by the story after the Fire Giant. You cannot miss it, but it is also what starts the Fortissax setup." },
      { name: "Great Rune", tier: "b", tip: "Defeat a Shardbearer, then restore its Great Rune at that boss's Divine Tower. Godrick's tower is reached from the Limgrave Tower Bridge grace in Stormveil." },
      { name: "Roundtable Hold", tier: "b", tip: "Melina invites you after you have run into Margit. Accept at a site of grace." }
    ],
    mistakes: [
      "Beating Maliketh before picking up Bolt of Gransax, which turns Leyndell into the Ashen Capital for good.",
      "Touching the statue after the final boss before backing up the save.",
      "Taking the Frenzied Flame early and wondering why the other endings disappeared.",
      "Hitting a friendly NPC such as Fia or Ranni by accident, for example with an area attack.",
      "Spreading smithing stones over several weapons so none ever reaches the top level.",
      "Accepting a New Game Plus prompt when you still have bosses or collectibles left."
    ],
    sections: [
      { id: "endings", title: "Endings, saves and New Game Plus", intro: "All three endings are gold trophies and a save file can only take one. Here is how to get them without three runs, and how New Game Plus fits.", items: [
        { h: "One-run method", t: "Beat the final boss and rest at the fractured grace. Do not touch the statue. Upload your save (PS Plus cloud on PS4 or PS5, or USB on PS4) and make sure automatic syncing is off so the upload is not replaced." },
        { h: "Order that works", t: "Take Elden Lord first by touching the statue, then restore the backup. Take Age of the Stars next with Ranni's summon sign, then restore again. Finish the Frenzied Flame step last and take that ending." },
        { h: "Elden Lord", t: "The default route. Nothing extra is needed beyond finishing the game and picking it at the statue." },
        { h: "Age of the Stars", t: "Needs Ranni's quest finished and Ranni alive. After the final boss her sign appears near the fractured grace." },
        { h: "Lord of the Frenzied Flame", t: "Needs the flame taken in the Subterranean Shunning-Grounds, which means removing all armor to open the sealed door. It blocks the other two endings on that save, so do it last." },
        { h: "What New Game Plus keeps", t: "Levels, runes, weapons, armor, spells, talismans and most reusable items carry over. Quest progress, Great Runes and Mending Runes, and quest items do not. The Frenzied Flame mark is removed." },
        { h: "Do endings reset in NG+?", t: "Yes. Every ending is available again, so New Game Plus is a valid fallback if you took an ending without a backup. It is faster than a fresh character because your build carries over." },
        { h: "Before you start NG+", t: "Check the trophy list. When the game asks whether to enter NG+ after an ending, say no if you still have bosses or legendaries to collect, then do that cleanup first." }
      ]},
      { id: "armaments", title: "Legendary Armaments (nine)", intro: "All nine must be on one character. They come from the open world. Boss-remembrance weapons do not count.", items: [
        { h: "Grafted Blade Greatsword", t: "Dropped by Leonine Misbegotten at Castle Morne, Weeping Peninsula." },
        { h: "Sword of Night and Flame", t: "A chest in a locked room at Caria Manor, reached from above." },
        { h: "Ruins Greatsword", t: "Dropped by the Misbegotten Warrior and Crucible Knight in the Redmane Castle plaza." },
        { h: "Dark Moon Greatsword", t: "The end of Ranni's questline, found near the Moonlight Altar. Quest-tied." },
        { h: "Marais Executioner's Sword", t: "Dropped by Elemer of the Briar in the Shaded Castle." },
        { h: "Bolt of Gransax", t: "On the giant golden spear in Leyndell, Royal Capital. Lost after Maliketh falls.", tag: "missable" },
        { h: "Eclipse Shotel", t: "A corpse in the Church of the Eclipse at Castle Sol." },
        { h: "Golden Order Greatsword", t: "Dropped by the Misbegotten Crusader at the bottom of the Cave of the Forlorn." },
        { h: "Devourer's Scepter", t: "Dropped by the invader Bernahl in Crumbling Farum Azula." }
      ]},
      { id: "ashes", title: "Legendary Ashen Remains (six)", intro: "None of these is missable. They cannot be given by other players.", items: [
        { h: "Lhutel the Headless", t: "Dropped by the Cemetery Shade in the Tombsward Catacombs." },
        { h: "Black Knife Tiche", t: "Dropped by Alecto, Black Knife Ringleader, in the Ringleader's Evergaol." },
        { h: "Redmane Knight Ogha", t: "Dropped by the Putrid Tree Spirit in the War-Dead Catacombs." },
        { h: "Mimic Tear", t: "A chest behind an imp statue door in Night's Sacred Ground." },
        { h: "Ancient Dragon Knight Kristoff", t: "Dropped by the Ancient Hero of Zamor in the Sainted Hero's Grave, west of Leyndell." },
        { h: "Cleanrot Knight Finlay", t: "A chest guarded by a knight in Elphael, Brace of the Haligtree." }
      ]},
      { id: "spells", title: "Legendary Sorceries and Incantations (seven)", intro: "None are missable, but a few are tied to NPCs or purchases, so do not harm those characters. Other players cannot give these to you.", items: [
        { h: "Flame of the Fell God", t: "Dropped by Adan, Thief of Fire, when defeated." },
        { h: "Greyoll's Roar", t: "Bought at the Cathedral of Dragon Communion for three Dragon Hearts after defeating Greyoll. Purchase-tied." },
        { h: "Elden Stars", t: "Near the Great Waterfall Crest grace in Deeproot Depths." },
        { h: "Founding Rain of Stars", t: "A chest in Heretical Rise, Mountaintops of the Giants." },
        { h: "Ranni's Dark Moon", t: "A chest at the top of the tower at Chelona's Rise." },
        { h: "Comet Azur", t: "Given by the primeval sorcerer Azur, who sits near the cliffs northeast of Hermit Village on Mt. Gelmir. NPC-tied." },
        { h: "Stars of Ruin", t: "Given by Master Lusat inside the Sellia Hideaway in Caelid. NPC-tied." }
      ]},
      { id: "talismans", title: "Legendary Talismans (eight)", intro: "Other players can drop these to you. Two have special conditions.", items: [
        { h: "Radagon Icon", t: "A chest on the second floor of the Debate Parlor grace." },
        { h: "Radagon's Soreseal", t: "A corpse in Fort Faroth." },
        { h: "Godfrey Icon", t: "Dropped by Godefroy the Grafted in the Golden Lineage Evergaol." },
        { h: "Moon of Nokstella", t: "A chest beneath a huge throne in Nokstella, Eternal City." },
        { h: "Dragoncrest Greatshield Talisman", t: "A chest near the Drainage Channel grace." },
        { h: "Marika's Soreseal", t: "On an altar in a room that needs a Stonesword Key, in Elphael, Brace of the Haligtree.", tag: "key" },
        { h: "Old Lord's Talisman", t: "A chest in Crumbling Farum Azula." },
        { h: "Erdtree's Favor +2", t: "On a dead tree in the Ashen Capital, so it only becomes available late.", tag: "late" }
      ]},
      { id: "bosses", title: "Boss trophies (30) by region", intro: "Every boss trophy is available after the ending as long as you decline New Game Plus. Locations are the regions where the fights live.", items: [
        { h: "Limgrave and Weeping Peninsula", t: "Margit, the Fell Omen. Leonine Misbegotten." },
        { h: "Stormveil Castle", t: "Shardbearer Godrick." },
        { h: "Liurnia of the Lakes", t: "Red Wolf of Radagon and Rennala (Academy). Royal Knight Loretta (Caria Manor). Magma Wyrm Makar (Ruin-Strewn Precipice)." },
        { h: "Caelid", t: "Shardbearer Radahn (Redmane Castle)." },
        { h: "Underground regions", t: "Siofra River: Valiant Gargoyles, Ancestor Spirit, Regal Ancestor Spirit. Nokron: Mimic Tear. Ainsel River: Dragonkin Soldier of Nokstella. Lake of Rot: Astel, Naturalborn of the Void. Deeproot Depths: Lichdragon Fortissax." },
        { h: "Altus Plateau and Mt. Gelmir", t: "Elemer of the Briar (Shaded Castle). Shardbearer Rykard and Godskin Noble (Volcano Manor)." },
        { h: "Leyndell, Royal Capital", t: "Godfrey, the First Lord. Shardbearer Morgott. Mohg, the Omen is below in the Subterranean Shunning-Grounds." },
        { h: "Mountaintops of the Giants", t: "Commander Niall (Castle Sol). Fire Giant. Shardbearer Mohg (Mohgwyn Palace)." },
        { h: "Haligtree", t: "Loretta, Knight of the Haligtree (Miquella's Haligtree). Shardbearer Malenia (Elphael)." },
        { h: "Crumbling Farum Azula", t: "Godskin Duo. Maliketh, the Black Blade. Dragonlord Placidusax (hidden boss)." },
        { h: "Ashen Capital", t: "Hoarah Loux, the Warrior." }
      ]},
      { id: "timing", title: "Missable timing at a glance", intro: "What closes, and when.", items: [
        { h: "Leyndell, Royal Capital", t: "Becomes the Ashen Capital when Maliketh dies. Collect Bolt of Gransax first.", tag: "missable" },
        { h: "Fia", t: "Do not kill her. After the Erdtree burns she moves to Deeproot Depths.", tag: "missable" },
        { h: "Ranni", t: "Finish her quest before the final fight and keep her alive.", tag: "missable" },
        { h: "The statue after the final boss", t: "Touching it starts an ending. Back up before you do.", tag: "missable" },
        { h: "The Frenzied Flame", t: "Final step last, after the other two endings.", tag: "missable" },
        { h: "Erdtree's Favor +2", t: "Only reachable once the capital is Ashen. Not a lockout, just a late item." }
      ]},
      { id: "ngplus", title: "Planning New Game Plus", intro: "NG+ is a safety net, not a requirement.", items: [
        { h: "When to use it", t: "If you took an ending without a backup, or lost Bolt of Gransax, NG+ gets you back without a new character." },
        { h: "What you keep", t: "Your levels and weapons come with you, so the early game goes quickly. Already-held legendary weapons stay in your inventory." },
        { h: "What you redo", t: "Quest lines restart and Great Runes are gone, so plan on repeating the NPC quests for the Age of the Stars ending." },
        { h: "Cheapest fix for a lost Bolt of Gransax", t: "Start NG+, head to Leyndell, pick up the spear, then stop. Items carry over, so the weapons you already hold stay with you. You do not have to replay the whole route." }
      ]}
    ]
  });

  g("god-of-war-2018", {
    warnings: [
      { tag: "info", text: "No trophy is missable. After the credits you can roam every realm again." },
      { tag: "info", text: "No trophy is tied to difficulty, and you can change difficulty at any time." },
      { tag: "info", text: "Niflheim, Muspelheim and the Valkyrie fights are the real work, and all three sit after the story." }
    ],
    trophyTips: [
      { name: "Fire and Brimstone", tip: "Clear all of Muspelheim's trials. Beat the normal and hard versions to climb to the sixth arena, then earn three keys from the harder versions of any three arenas. You do not need all five." },
      { name: "Darkness and Fog", tip: "Empty Niflheim's central chamber: five chests and three Realm Tears. The chests are bought with Mist Echoes, so farm runs through the maze first." },
      { name: "Valkyrie Queen", tip: "Sigrun is the toughest fight in the game. Defeat the other Valkyries first, then come in with fully upgraded weapons, your best armor and a resurrection stone." },
      { name: "Cipher chests (unlock both realms)", tip: "Eight purple face-locked chests give the ciphers that open both realms, four each. Find eight and you are covered." }
    ],
    mistakes: [
      "Trying Sigrun before the weapons and armor are maxed.",
      "Entering Niflheim without a plan to bank your echoes, then dying with the haul.",
      "Entering Muspelheim under-geared. Level 6 or 7 armor makes the trials far more forgiving.",
      "Forgetting that you only need three keys, not all five harder trials."
    ]
  });

  g("marvels-spider-man", {
    warnings: [
      { tag: "info", text: "Nothing is missable. Free roam continues after the story." },
      { tag: "missable", text: "Do not spend challenge or base tokens until the story ends, or you may have to chase high scores later." },
      { tag: "info", text: "Difficulty does not matter, so Easy is fine." }
    ],
    trophyTips: [
      { name: "Taskmaster challenges", tip: "Complete every one of the 16 challenges to trigger the fight. A silver rating is enough for the ones the list asks about, so you do not need gold everywhere." },
      { name: "Mercenary Tactics (Sable outposts)", tip: "Go stealthy first. Take out jetpack and rocket-launcher enemies early, and remove mounted truck guns. You do not need the bonus objectives." },
      { name: "I Heart Manhattan", tip: "The collectible sweep. Use the radio towers to reveal everything, then clear one district at a time." },
      { name: "A Suit For All Seasons", tip: "Buying every suit needs lots of tokens. Spend tokens only on what you need until it is done." }
    ],
    mistakes: [
      "Spending tokens on gadgets early and then needing perfect challenge scores to afford the suits.",
      "Ignoring crimes as they spawn and having to hunt them in a grind at the end.",
      "Fast travelling everywhere, which hides crimes and slows the swing-based trophies."
    ]
  });

  g("ghost-of-tsushima", {
    warnings: [
      { tag: "info", text: "No base-game trophy is missable. The Legends co-op and Iki Island lists are separate and not needed." },
      { tag: "info", text: "A PS4 save moved to the PS5 Director's Cut can unlock earned trophies automatically. The transfer only works from PS4 to PS5." },
      { tag: "info", text: "One trophy, Light the Way, has been reported as unreliable. Check it near the end." }
    ],
    trophyTips: [
      { name: "Have a Nice Fall", tip: "Knock an enemy off a ledge high enough that the fall kills them. Try it while camps still have enemies near cliffs, using a forceful move like the Typhoon Kick or the shoulder charge." },
      { name: "All in the Wrist", tip: "Needs the standoff's maximum kills in one go, which is five. The fully upgraded Sakai armor and the standoff upgrades both matter." },
      { name: "Helping Sword Hand", tip: "Finish every side tale. If it does not unlock, compare your journal to find the missing one." },
      { name: "Teller of Tales", tip: "Seven mythic tales, found by talking to people with speech bubbles. None can be missed." },
      { name: "Body, Mind, and Spirit", tip: "The big exploration checklist. Liberate regions to clear the map fog, then use the guiding wind to find what is left." }
    ],
    mistakes: [
      "Liberating every camp before trying Have a Nice Fall, then struggling to find ledge fights.",
      "Not keeping a spare manual save before long tales.",
      "Expecting the Legends or Iki Island trophies to count toward the platinum."
    ]
  });

  g("gta-v", {
    warnings: [
      { tag: "missable", text: "Choose the Deathwish option at the final choice, which keeps all three characters alive." },
      { tag: "missable", text: "Three Man Army, Altruist Acolyte and Wanted: Alive or Alive should be done before the last missions, unless you choose Option C." },
      { tag: "info", text: "Online trophies need the GTA Online servers to be available, and they are the biggest time sink." }
    ],
    trophyTips: [
      { name: "100% completion", tip: "Story missions, Strangers and Freaks, stunt jumps, Under the Bridge, knife flights, nuclear waste, and a list of activities. Check the in-game stats screen for what is left." },
      { name: "Gold medals", tip: "You need gold on 70 of the 115 missions. Replay from the menu and use the mission checklist." },
      { name: "Wanted: Alive or Alive", tip: "As Trevor, finish a bail-bond mission without killing the target, then hand them over to Maude. Do it before the end of the story unless you choose Option C." },
      { name: "Three Man Army", tip: "After Friends Reunited, pick up both other characters in a four-door car, enter the airport for a three-star wanted level and survive three minutes. Do it before the last missions unless you choose Option C." },
      { name: "Altruist Acolyte", tip: "As Trevor, take a passenger from a Hitch Lift, Domestic or Drunk Driver random event to the Altruist Cult on Mount Chiliad. Do it before the finale unless you choose Option C." },
      { name: "Rank 100 online", tip: "The long grind of the list. Pick activities you like and play a few rounds a day." }
    ],
    mistakes: [
      "Choosing the wrong ending option and losing access to missable trophies.",
      "Leaving the character-specific events until the credits.",
      "Starting online grinds without checking the servers first."
    ]
  });

  var games = window.PGG_GAMES || [];
  games.forEach(function (game) {
    var x = G[game.id]; if (!x) return;
    game.warnings = x.warnings || []; game.trophyTips = x.trophyTips || []; game.mistakes = x.mistakes || []; game.sections = x.sections || [];
  });
})();
