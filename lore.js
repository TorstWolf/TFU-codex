/* ============================================================
   TFU — Terra Fracta Universe
   All lore lives in this one file. Sources: TFU_Canon_Lore_Master_Note.md and
   Terra_Fracta_Canon_Military_Reference_Updated.txt (both 20 Nov 2026).
   See README.md for how to add or change entries.
   ============================================================ */
window.CODEX = {
  title: "TFU Codex",
  backLink: { label: "← Vayns Library", href: "https://vaynslibrary.com" },

  // Entry types, in the order they're listed on a page: id: [singular, plural]
  types: {
    world:        ["Universe", "Universes"],
    continent:    ["Continent", "Continents"],
    faction:      ["Faction", "Factions"],
    country:      ["Country", "Countries"],
    subfaction:   ["Sub-faction", "Sub-factions"],
    military:     ["Armed Forces", "Armed Forces"],
    atlas:        ["Atlas", "Atlas"],
    city:         ["Place", "Places"],
    organization: ["Organization", "Organizations"],
    cosmos:       ["Cosmology", "Cosmology"],
    realm:        ["Realm", "Realms"],
    character:    ["Character", "Characters"],
    story:        ["Story", "Stories"],
    topic:        ["Lore", "Lore"],
    continuity:   ["Alternate Universe", "Alternate Universes"],
  },

  // Faction looks. An entry with  theme: "elven"  uses that look, and so does everything inside it.
  //   accent / accent2 = main and second color · font = heading font · caps = UPPERCASE headings
  themes: {
    default:  { accent: "#7c9cff", accent2: "#b18cff", font: "Space Grotesk" },
    elven:    { accent: "#d8b45a", accent2: "#4fb3ff", font: "Cormorant Garamond", tracking: "0" },
    northern: { accent: "#7fa6e0", accent2: "#c9d6e8", font: "Marcellus", tracking: ".02em" },
    wiu:      { accent: "#e0413f", accent2: "#a9adb3", font: "Barlow Condensed", caps: true, tracking: ".02em" },
    imperium: { accent: "#e0b043", accent2: "#a3243b", font: "Cinzel", tracking: ".02em" },
    southern: { accent: "#f2a93b", accent2: "#c2412b", font: "Outfit" },
    eastern:  { accent: "#3fb6e6", accent2: "#d6a542", font: "Sora" },
    pantheon: { accent: "#c3c9d3", accent2: "#38d9e8", font: "Rajdhani", caps: true, tracking: ".06em" },
    anomaly:  { accent: "#22d3e6", accent2: "#8b93a1", font: "Rajdhani", caps: true, tracking: ".06em" },
    cosmos:   { accent: "#b18cff", accent2: "#f2c86b", font: "Cormorant Garamond", tracking: "0" },
    hell:     { accent: "#e5483e", accent2: "#f08a3c", font: "Cinzel", tracking: ".02em" },
    fantasy:  { accent: "#c9a36a", accent2: "#b23a3a", font: "Cinzel", tracking: ".02em" },
  },

  /* Fields: id, parent, type, name, tagline, summary, body, facts, related, image,
     emblem (transparent faction symbol), logo (shown on the entry's own page only, not passed down), theme (one of the themes above),
     status (e.g. "Working name" — shows a small badge for not-yet-final canon),
     gallery ([{ src, thumb, caption }] — pictures that open full size), galleryTitle, galleryNote,
     imageWip (true = the image is placeholder art and gets a "Work-in-progress artwork" badge),
     manga ([{ title, dir, count, thumb, note }] — chapters read in the built-in reader; pages are dir + 01.webp, 02.webp …), mangaTitle */
  entries: [
    // =====================================================================
    // THE UNIVERSE
    // =====================================================================
    {
      id: "tfu", type: "world", name: "TFU",
      logo: "img/brand/tfu-logo.webp",
      theme: "default",
      image: "img/tfu.jpg",
      tagline: "Terra Fracta Universe",
      summary: "Everyday life, advanced technology, magic, interdimensional realms, gods, angels, demons — and threats from outside the universe itself.",
      body: `TFU brings together ordinary civilian life, advanced technology, magic, interdimensional realms, gods, angels, demons, and threats that come from outside the universe. Three main peoples share it:

- **Humans** have no natural way to work magic directly, but they have built advanced technology. Like every being, they still carry innate mana.
- **Elves** have the strongest natural bond with magic. They are the main users of mana crystals and magi-tech, and their Empire reaches across dimensions.
- **Demihumans** have animal traits, magical senses and innate mana, but weaker direct magic than elves. They range from mostly human with ears and tails to fully furred.

Species and nationality are different things: the [[northern-tribes|Northern Tribes]] include both humans and demihumans, and human-majority nations are not exclusively human.

The world has five continents, Western, Central, Northern, Southern and Eastern, separated by oceans and capped by ice at both poles. Central seas make north–south warfare difficult, and mountain ranges and rivers form important borders.

**The present day** has no major international wars. Internal feuds trouble the [[southern-federation|Southern Federation]], the [[eastern-union|Eastern Union]] and the [[imperium-austriacum]], and covert operations against [[anomalies]] continue in the shadows.`,
      facts: {
        Continents: "5 — [[western-continent|Western]], [[central-continent|Central]], [[northern-continent|Northern]], [[southern-continent|Southern]], [[eastern-continent|Eastern]]",
        Peoples: "Humans, elves, demihumans",
        "Space travel": "Solar-system colonies; FTL is impossible",
        "Present era": "No major international wars",
      },
    },

    // =====================================================================
    // CONTINENTS
    // =====================================================================
    {
      id: "western-continent", parent: "tfu", type: "continent", name: "Western Continent",
      theme: "wiu",
      image: "img/western-continent.jpg",
      tagline: "Five nations, one union.",
      summary: "Home of the Western Industrial Union. Fewest demihumans of any continent.",
      body: `The Western Continent belongs to the [[wiu]]: its mainland members, plus a large island to the northwest.

It has the fewest demihumans of any continent. East of it lies the [[central-continent]], home of the [[elven-empire|Elven Empire]] and the [[imperium-austriacum]].`,
      facts: { "Major powers": "[[wiu]]", Demihumans: "Fewest of any continent" },
    },
    {
      id: "central-continent", parent: "tfu", type: "continent", name: "Central Continent",
      image: "img/central-continent.jpg",
      tagline: "Elves and Rome, side by side.",
      summary: "Home of the Elven Empire and, to its south, the Imperium Austriacum: old rivals over land, space and resources.",
      body: `The Central Continent is home to two great powers: the [[elven-empire|Elven Empire]], east of the [[wiu]], and south of it the [[imperium-austriacum]].

Their old rivalry over land, space and resources shaped the continent's history and helped push the elves toward unification.`,
      facts: { "Major powers": "[[elven-empire]], [[imperium-austriacum]]" },
    },
    {
      id: "northern-continent", parent: "tfu", type: "continent", name: "Northern Continent",
      theme: "northern",
      image: "img/northern-continent.jpg",
      tagline: "Winter, wolves and walking cities.",
      summary: "The far north, home of the Northern Tribes and their colossal landships.",
      body: `The far north belongs to the [[northern-tribes|Northern Tribes]]: human and demihuman communities united under a single king. Together with the South, it has the largest demihuman population of any continent.

The [[eastern-union|Eastern Union]] sometimes trades with the North.`,
      facts: { "Major powers": "[[northern-tribes]]", Demihumans: "Among the most of any continent" },
    },
    {
      id: "southern-continent", parent: "tfu", type: "continent", name: "Southern Continent",
      theme: "southern",
      image: "img/southern-continent.jpg",
      tagline: "Across the southern ocean.",
      summary: "Home of the Southern Federation, a large bloc with a strong demihuman presence. Seasons run opposite to the north.",
      body: `Across the ocean to the south lies the [[southern-federation|Southern Federation]]. Together with the North, the South has the largest demihuman population of any continent. Its seasons run opposite to the Northern Hemisphere's.

The South trades regularly with the [[eastern-union|Eastern Union]].`,
      facts: { "Major powers": "[[southern-federation]]", Demihumans: "Among the most of any continent" },
    },
    {
      id: "eastern-continent", parent: "tfu", type: "continent", name: "Eastern Continent",
      theme: "eastern",
      image: "img/eastern-continent.jpg",
      tagline: "Free cities of the far east.",
      summary: "The advanced city-states of the Eastern Union. Few elves, but many demihumans.",
      body: `The far east is home to the [[eastern-union|Eastern Union]], a loose union of advanced city-states. Few elves live here, but the demihuman population is sizable.

The East trades with the South and sometimes with the North.`,
      facts: { "Major powers": "[[eastern-union]]", Elves: "Fewest of any continent" },
    },

    // =====================================================================
    // WESTERN INDUSTRIAL UNION
    // =====================================================================
    {
      id: "wiu", parent: "western-continent", type: "faction", name: "Western Industrial Union",
      theme: "wiu", emblem: "img/emblems/wiu.png",
      image: "img/wiu.jpg",
      tagline: "Five nations, one union.",
      summary: "A union of five human-majority countries, each with its own culture, from poetic to practical.",
      body: `The WIU is a union of several human-majority countries, not one uniform nation. Its member cultures range from romantic to practical.

Its core is made up of exactly five countries: an island nation northwest of the mainland, plus [[valedor]], [[eisenrhein]], [[kriegwald]] and [[freymark]] on the mainland.

Each member keeps its own capital. A shared Union seat, [[concord]], has been proposed for the map that is still being drawn.`,
      facts: { Abbreviation: "WIU", Members: "5 countries", Peoples: "Human-majority" },
    },
    {
      id: "wiu-island", parent: "wiu", type: "country", name: "Vesperic Commonwealth",
      image: "img/wiu-island.jpg", imageWip: true,
      status: "Working name",
      summary: "The WIU member that holds a large island northwest of the mainland.",
      body: `One of the five core members of the [[wiu]], occupying the large island northwest of the mainland. **Vesperic Commonwealth** is the name used on the working map; it is not final yet.

Its position gives it a maritime role, which is also part of the new map design.`,
      facts: { Territory: "The large northwestern island", "Capital (proposed)": "Port Vesper, on the sheltered southeastern coast", "Major city (proposed)": "Northwatch, a northern natural harbor" },
    },
    {
      id: "valedor", parent: "wiu", type: "country", name: "Valedor",
      image: "img/valedor.jpg", imageWip: true,
      tagline: "The country of poets.",
      summary: "The WIU's country of poets.",
      facts: { "Territory (proposed)": "Southeastern and southern river plains and coast", "Capital (proposed)": "Bellacourt, on river terraces upstream from the coast", "Major city (proposed)": "Clairport, a southern estuary harbor" },
    },
    {
      id: "eisenrhein", parent: "wiu", type: "country", name: "Eisenrhein",
      image: "img/eisenrhein.jpg", imageWip: true,
      tagline: "Engineering that simply works.",
      summary: "Known for its effective engineering.",
      facts: { "Territory (proposed)": "East-central foothills and river plain", "Capital (proposed)": "Stahlbrück, a river crossing with bridges, rail and engineering works", "Major city (proposed)": "Werkhafen, an eastern estuary port" },
    },
    {
      id: "kriegwald", parent: "wiu", type: "country", name: "Kriegwald",
      image: "img/kriegwald.jpg", imageWip: true,
      tagline: "Strength in exchange for supply.",
      summary: "The union's military power, which it trades for energy and supplies.",
      facts: { "Territory (proposed)": "Northeastern uplands and the mountain-pass approaches", "Capital (proposed)": "Kronwacht, on a hill above a river crossing", "Major city (proposed)": "Grimmburg, below the northern pass" },
    },
    {
      id: "freymark", parent: "wiu", type: "country", name: "Freymark",
      image: "img/freymark.jpg", imageWip: true,
      tagline: "The breadbasket of the West.",
      summary: "Rural food producer. Its citizens are armed because of dangerous wildlife.",
      facts: { "Territory (proposed)": "Western slopes, river valleys and the southwestern farm basin", "Capital (proposed)": "Auenburg, at a southwestern river confluence", "Major city (proposed)": "Erntefeld, a fortified river-market city" },
    },
    {
      id: "concord", parent: "wiu", type: "city", name: "Concord",
      image: "img/concord.jpg", imageWip: true,
      status: "Working proposal",
      tagline: "A seat for the Union, not a sixth country.",
      summary: "The proposed federal capital of the WIU, in a small federal district where Kriegwald, Eisenrhein and Valedor meet.",
      body: `Concord is the proposed shared seat of the [[wiu]]. It sits in a small **Concord Federal District** around an inland river confluence on the eastern side of the mountains, where [[kriegwald]], [[eisenrhein]] and [[valedor]] meet. The district is governed at Union level: it is **not a sixth country** and not part of any member's territory.

It would host the Union assembly, treaty administration, the joint transport and industrial standards offices, and diplomatic missions. That does not yet mean a full federal constitution, a common currency or a unified command over every member's army.

The site is a deliberate compromise: neutral ground with river and rail links, away from an exposed coast, but not equally close to every member. Delegates from the [[wiu-island|island]] arrive by ship and continue inland by rail.`,
      facts: { Role: "Proposed Union capital", District: "Concord Federal District", Borders: "[[kriegwald]], [[eisenrhein]], [[valedor]]" },
    },
    {
      id: "wiu-forces", parent: "wiu", type: "military", name: "WIU Armed Forces",
      image: "img/gallery/wiu-assault-troops.jpg",
      tagline: "Industry is defense.",
      summary: "Standardized, mass-produced, easy to repair: one cartridge and shared parts across five member states.",
      body: `The Union's military rests on industrial standardization: common ammunition, mass production, field repairability and equipment that works the same in every member state.

**Small arms**

- **P-19 "Linehand"**: service pistol, 9×20 mm IU
- **W-81 "Workhorse"**: service rifle, 7.5×51 mm IU
- **W-81C**: carbine, 7.5×51 mm IU
- **KR-44**: general-purpose machine gun, 7.5×51 mm IU
- **K-13 "Longwatch"**: marksman and sniper rifle, 8.6×63 mm IU
- **HMG-13 "Foundry"**: heavy machine gun, 13.2×99 mm IU
- **G-40 "Breach"**: grenade launcher, 40 mm
- **AT-88 "Pike"**: anti-armor launcher, 88 mm
- **M-81**: infantry mortar, 81 mm

**Ground vehicles**

Diesel power, standardized parts and easy field repair, so any member's factory can build and fix them.

- **WUV-24 "Runner"**: 4×4 light utility vehicle for scouting, liaison, officers, radio, ambulance and anti-tank work. Armed versions carry a KR-44.
- **H-6 "Hauler"**: 6×6 logistics truck for cargo, ammunition, fuel, field workshops, field kitchens, troops and recovery. The heavier 8×8 **H-8** serves artillery and armored formations.
- **ATC-38 "Bulwark"**: tracked armored troop carrier for 2 crew and 10 infantry, with a KR-44 or HMG-13. Command, mortar, ambulance, engineering and ammunition versions exist.
- **L-41 "Greyhound"**: light tank, about 24 t, crew of 3, 60 mm high-velocity cannon.
- **M-72 "Union"**: medium tank, about 48 t, crew of 4, 105 mm cannon, with a coaxial KR-44 and an HMG-13 on the commander's mount. The standard WIU tank.
- **H-94 "Mastodon"**: heavy tank, about 76 t, crew of 5, 128 mm cannon, for breakthroughs, fortified mana positions and heavy armor.

**Air force**

Rugged conventional aircraft built in large numbers, repaired fast and backed by dense radar coverage.

- **F-82 "Falcon"**: single-seat light fighter and interceptor with twin autocannons and missile hardpoints.
- **F-96 "Tempest"**: twin-engine multirole fighter and the main WIU fighter. Members fit their own avionics to a shared airframe.
- **A-61 "Hammerhead"**: ground-attack aircraft, armored against small arms, shrapnel, light magical attack and flak.
- **B-70 "Ironwing"**: heavy strategic bomber against rail hubs, factories and fortifications, and a symbol of WIU industrial warfare.
- **C-48 "Atlas"**: heavy transport for troops, vehicles, artillery and airborne forces.
- **E-22 "Watchtower"**: airborne early warning and command.
- **H-35 "Mule"**: utility helicopter. **AH-42 "Viper"**: attack helicopter.`,
      facts: { "Standard cartridge": "7.5×51 mm IU", "Main tank": "M-72 \"Union\"", "Main fighter": "F-96 \"Tempest\"", Identity: "Mass production and field repairability" },
      galleryTitle: "Posters & dossiers",
      galleryNote: "In-world advertising posters and military dossiers. Names and details printed on them are artwork, not canon, unless this page lists them.",
      gallery: [
        { src: "img/gallery/wiu-w81.jpg", thumb: "img/gallery/thumb/wiu-w81.jpg", caption: "W-81 \"Workhorse\" service rifle poster" },
        { src: "img/gallery/wiu-kr44.jpg", thumb: "img/gallery/thumb/wiu-kr44.jpg", caption: "KR-44 machine gun poster" },
        { src: "img/gallery/wiu-dossier.jpg", thumb: "img/gallery/thumb/wiu-dossier.jpg", caption: "WIU army dossier" },
        { src: "img/gallery/wiu-divided-we-fall.jpg", thumb: "img/gallery/thumb/wiu-divided-we-fall.jpg", caption: "\"Divided we fall\" unity poster" },
        { src: "img/gallery/wiu-keep-the-union-moving.jpg", thumb: "img/gallery/thumb/wiu-keep-the-union-moving.jpg", caption: "\"Keep the Union moving\" war-industry poster" },
        { src: "img/gallery/wiu-assault-troops.jpg", thumb: "img/gallery/thumb/wiu-assault-troops.jpg", caption: "WIU assault troops" },
      ],
    },

    // =====================================================================
    // ELVEN EMPIRE
    // =====================================================================
    {
      id: "elven-empire", parent: "central-continent", type: "faction", name: "The Elven Empire",
      theme: "elven", emblem: "img/emblems/elven-empire.png",
      image: "img/elven-empire.jpg",
      tagline: "An empire across dimensions.",
      summary: "The unified elven tribes. An interdimensional empire powered by mana crystals, magi-tech and skyships.",
      body: `Elves once lived in separate tribes, and expansion and war involving humans and demihumans devastated them. The future [[emperor]] travelled among those peoples, learned from them, and then united the elven tribes.

The historical rivalry with the [[imperium-austriacum]] was about **land, space and resources**, not racial hatred, and that pressure helped drive elven unification. Since then the Empire has become interdimensional, and it now cares more about other magical realms than about conquering Earth.

Elves have no major shared religion, though some see the Emperor as godlike because of how old he is. Their social hierarchy rests on age, accumulated wisdom and elder status.

**Military and infrastructure:** magi-tech powered by mana crystals, skyships, interdimensional ground soldiers, motorized divisions, and magi-tech tanks and cars.`,
      facts: { Ruler: "[[emperor]]", Placement: "East of the [[wiu]]", Power: "Mana crystals & magi-tech", Religion: "None shared" },
      related: ["imperium-austriacum"],
    },
    {
      id: "emperor", parent: "elven-empire", type: "character", name: "Emperor of Elvenkind",
      image: "img/emperor.jpg",
      tagline: "The eldest living elf.",
      summary: "Ancient, kind and wise. Unifier and ruler of the interdimensional Empire.",
      body: `The Emperor is ancient, kind and wise. He is the eldest living elf and existed before the ancient human civilizations. He travelled among humans and demihumans before he united the elven tribes.

He rules the interdimensional Empire and is the adoptive father of [[lillith]] and [[victoria]]. His personal name is not known.`,
      facts: { Role: "Ruler of the Elven Empire", Children: "[[lillith]], [[victoria]] (adopted)" },
    },
    {
      id: "lillith", parent: "elven-empire", type: "character", name: "Lillith",
      image: "img/lillith.jpg",
      tagline: "The Emperor's Blade.",
      summary: "Leader of the Empire's ground forces. An obsessive strategist, and just as obsessive in love.",
      body: `Lillith is the Emperor's adopted daughter and [[victoria]]'s older sister. She has existed since around the Fall of Rome and leads the imperial ground forces.

She is an obsessive strategist, and just as obsessive in love: when she wants someone, she pursues them intensely. Only the [[emperor]] can restrain her.

She is the main lead of [[emperors-blade]].`,
      facts: { Appearance: "White hair, red eyes", Role: "Leader of ground forces", Weapon: "**Oathblade**: ceremonial saber with a pale-silver blade, black hilt, and runes that channel the elements" },
    },
    {
      id: "victoria", parent: "elven-empire", type: "character", name: "Victoria",
      image: "img/victoria.jpg",
      tagline: "The shining star of the Empire.",
      summary: "Leader of the skyship fleet, elite sniper and the Empire's favourite negotiator.",
      body: `Victoria is [[lillith]]'s younger sister and the [[emperor]]'s adopted daughter. She was born shortly before the founding of the Templars.

She commands the skyship fleet and is an ace marksman and elite sniper. Sociable, playful and widely admired, she is the Empire's public symbol, its "shining star", and is often the first one sent to negotiate.

She is the protagonist of [[elven-eagle]].`,
      facts: { Appearance: "Long silver-grey hair, red-gold eyes", Uniform: "Black officer uniform and cap with red accents", Role: "Leader of the skyship fleet" },
    },
    {
      id: "aurelian", parent: "elven-empire", type: "character", name: "Aurelian",
      image: "img/aurelian.jpg",
      tagline: "The inventor no one has seen.",
      summary: "Chief magi-tech designer of the Empire. A recluse who has stayed in his workshop for at least 300 years.",
      body: `Aurelian is a male elf, the Empire's chief magi-tech designer, an inventor and a reclusive genius. He has stayed in his workshop for at least **300 years**, and very few people know his face, gender or age.

Not to be confused with [[marcus-aurelianus]] of the Imperium.`,
      facts: { Role: "Chief magi-tech designer", Seclusion: "300+ years" },
    },
    {
      id: "elven-heartland", parent: "elven-empire", type: "atlas", name: "The Imperial Heartland",
      image: "img/elven-heartland.jpg", imageWip: true,
      status: "Working proposal",
      tagline: "Towers, forests and skyship docks.",
      summary: "A proposed map of the Empire's Earth-based heartland on the green eastern crescent of the Central Continent.",
      body: `This regional map covers only the Empire's **Earth-based heartland**, not the whole interdimensional Empire. The cities, placements and borders below are new working proposals. The Empire is one polity: its cities are not member countries like those of the [[wiu]].

The heartland lies on the green eastern crescent of the [[central-continent]]: wooded river basins, a long eastern mountain arc, an inner coast facing west, northern uplands and a southern coastal approach. Its exact border with the neighboring lands is still open.

**Proposed cities**

- **Aelvaris**: imperial capital and court, on high terraces at a river confluence in the central wooded basin. The proposed seat of the [[emperor]] on Earth, though not of every imperial office across the dimensions.
- **Caelora**: the main northern skyship port and coastal trading city, where sea freight and skyship cargo meet.
- **Ilyrion**: magi-tech manufacturing and technical schools, at an eastern foothill river crossing below a mountain pass. Not the site of [[aurelian]]'s secret workshop.
- **Sylvaris**: a forest-edge market town and civilian supply center in the southwest.
- **Veyrath**: a southwestern frontier city and logistics base for the ground forces. Its defenses reflect old rivalries, not a current war.
- **Thalanor**: a southern coastal port at the end of the mountain arc.
- **Elyndor**: the interdimensional gateway city, with gate yards, customs and staging grounds. It is not a separate dimension itself.

Rivers carry bulk goods, roads serve the Empire's magi-tech vehicles, and skyships link places across difficult terrain. The architecture is that of a modern magical civilization: elegant towers, crystal power lines, workshops and skyship docks among forests and farmland, not only temples and treehouses.`,
      facts: { Capital: "Aelvaris (proposed)", Gateway: "Elyndor (proposed)", "Skyship port": "Caelora (proposed)" },
    },
    {
      id: "elven-forces", parent: "elven-empire", type: "military", name: "Elven Imperial Forces",
      image: "img/elven-forces.jpg", imageWip: true,
      tagline: "Precision guided by mana.",
      summary: "Magi-tech weapons that fire crystal darts and mana, vehicles that float their own weight, and an air force built around skyships.",
      body: `Elven magi-tech weapons combine physical projectiles with mana amplification. Their "calibers" describe a crystal dart's diameter or a mana emitter's aperture, so they can't be compared directly with human ammunition.

**Small arms**

- **Lyris-5**: magi-tech sidearm, 5 mm crystal dart
- **Caelith-6**: imperial arc rifle, 6 mm mana-sheathed crystal dart. The standard infantry weapon.
- **Caelith-6C**: arc carbine, 6 mm mana-sheathed crystal dart
- **Auric-7 Repeater**: support weapon, 7 mm crystal dart
- **Vael-8**: marksman lance-rifle, 8 mm rune-accelerated crystal dart
- **Aether-Lance Mk.VII**: heavy mana lance. Its 12 mm is the width of its focusing channel, not of a projectile.
- **Thalanor-25 Crystal Cannon**: anti-materiel weapon, 25 mm mana shell
- **Eclipse-60 Arc Mortar**: magi-tech mortar, 60 mm crystal shell
- **Solspire Lance**: anti-armor projector, 70 mm focusing array

**Ground vehicles**

Mana-assisted movement, load compensation, crystal power and graceful mobility. These are not human vehicles with magical decoration.

- **Saelith Runner**: light magi-tech utility vehicle for scouts, officers, technicians and forward observers. Very quiet, with mana-assisted suspension.
- **Aravel Transport**: mana logistics carrier on six independently suspended wheels. Mana load compensation partly offsets the cargo's weight and reduces road wear.
- **Vaelaris Guard Carrier**: low-profile armored troop transport for 2 crew and 8 infantry, with an Auric-7 Repeater or a light mana projector.
- **Sylith**: light arc tank, about 22 t of physical mass, with a Vael-pattern arc cannon. Mana stabilization lets it fire accurately on the move.
- **Aetherion**: the standard imperial battle tank, about 44 t, with a heavy mana-lance projector, Auric repeaters and low ground pressure.
- **Vaelorian**: heavy arc tank, about 70 t, with a twin-stage heavy crystal lance. Physical armor is backed by mana reinforcement and active magical protection.

**Air force**

Mana-powered and built around skyships; conventional fuel isn't needed. The doctrine runs **skyship → fighter screen → strike craft → ground forces**.

- **Aelith**: single-pilot light interceptor with mana vectoring and extreme agility, defending the skyships.
- **Seraphiel**: the standard multirole arc fighter, with mana lances, guided crystal projectiles and defensive rune systems.
- **Vaelwing**: two-seat heavy strike craft, usually launched from skyship hangars.
- **Starfall**: arc bomber for long-range precision bombardment.
- **Luminara Transport**: vertical-landing transport for troops, supplies and medical evacuation.
- **Seerwing**: detects mana concentrations, dimensional distortions and magical camouflage.
- **Imperial Skyships**: aircraft carrier, artillery platform, command ship, mobile base, home and logistics center in one. [[victoria]] commands the fleet.`,
      facts: { "Standard weapon": "Caelith-6 arc rifle", "Main tank": "Aetherion", "Main fighter": "Seraphiel", Identity: "Mana-assisted mobility and magi-tech protection" },
      galleryTitle: "Posters",
      galleryNote: "In-world posters. Names and details printed on them are artwork, not canon, unless this page lists them.",
      gallery: [
        { src: "img/gallery/elven-aether-lance.jpg", thumb: "img/gallery/thumb/elven-aether-lance.jpg", caption: "Aether-Lance Mk.VII poster" },
        { src: "img/gallery/elven-skyfleet.jpg", thumb: "img/gallery/thumb/elven-skyfleet.jpg", caption: "Imperial Skyfleet recruitment poster" },
      ],
    },

    // =====================================================================
    // IMPERIUM AUSTRIACUM
    // =====================================================================
    {
      id: "imperium-austriacum", parent: "central-continent", type: "faction", name: "Imperium Austriacum",
      theme: "imperium", emblem: "img/emblems/imperium-austriacum.png",
      image: "img/imperium-austriacum.jpg",
      tagline: "Rome continues.",
      summary: "A Neo-Roman continuation, led by a humble philosopher-warlord.",
      body: `The Imperium Austriacum is a Neo-Roman continuation led by [[marcus-aurelianus]].

It was historically a natural rival of the [[elven-empire|Elven Empire]] over territory and resources. That rivalry helped push the elves toward unification; racism is not where it began. Today the Imperium deals with internal feuds rather than any major international war.`,
      facts: { Leader: "[[marcus-aurelianus]]", Placement: "South of the [[wiu]] and [[elven-empire]]", Present: "Internal feuds" },
      related: ["elven-empire"],
    },
    {
      id: "marcus-aurelianus", parent: "imperium-austriacum", type: "character", name: "Marcus Aurelianus",
      image: "img/marcus-aurelianus.jpg",
      tagline: "Philosopher. Warlord. Humble.",
      summary: "Leader of the Imperium Austriacum.",
      body: `Marcus Aurelianus leads the Imperium: a humble philosopher-warlord in Neo-Roman armor with gold ornament and a burgundy-and-white cloak.

Not to be confused with [[aurelian]], the elven inventor.`,
      facts: { Role: "Leader of the Imperium", Look: "Neo-Roman armor, gold ornament, burgundy-and-white cloak" },
    },
    {
      id: "imperium-provinces", parent: "imperium-austriacum", type: "atlas", name: "Provinces of the Imperium",
      image: "img/imperium-provinces.jpg", imageWip: true,
      status: "Working proposal",
      tagline: "Five provinces, one Imperium.",
      summary: "A proposed map of the Imperium's heartland on the southwestern Central Continent: five provinces around the capital, Austrium.",
      body: `The Imperium's heartland lies on the orange-gold southwestern part of the [[central-continent]]: an arid interior, irregular northern bays, a southern mountain belt and greener western and southern edges, opening east toward the [[elven-empire|Elven Empire]]. The provinces, cities and borders below are new working proposals.

The five provinces are administrative regions of one Imperium, not separate nations. No constitution, succession law or named governors are set yet, and the Imperium's internal feuds stay in the background without a rebellion in any particular province.

**Proposed provinces**

- **Austriaca**: the central river basin and its irrigated terraces. Its seat **Austrium** is also the imperial capital.
- **Occidentalis**: western foothills and coastal valleys, seat **Valeria**, at a river crossing below the western passes.
- **Montana**: the southern mountain belt and its valleys, seat **Castrum Montis**, in a sheltered valley below a pass.
- **Orientalis**: the eastern river corridor toward the Elven Empire, seat **Porta Orientis**, a fortified crossing with customs houses and markets. A historic strategic site, not a sign of present war.
- **Arida**: the dry northern interior, seat **Solis**, beside a river-fed basin at the desert's edge.

**Ports:** **Portus Occidens**, a western estuary harbor, and **Portus Australis**, a bay south of the mountains linked to Castrum Montis by a valley route.

**Austrium** is the proposed seat of [[marcus-aurelianus]]: a civic core on terraces above a river confluence, with a palace, forum and assembly buildings, and docks and neighborhoods on the lower ground. It is a modern industrial city where rail stations, factories and waterworks stand beside arches, colonnades and domes in burgundy and gold. Roman-inspired, but not ancient Rome.`,
      facts: { Capital: "Austrium (proposed)", Provinces: "5 (proposed)", Ports: "Portus Occidens, Portus Australis (proposed)" },
    },
    {
      id: "imperium-forces", parent: "imperium-austriacum", type: "military", name: "Imperial Legions",
      image: "img/imperium-forces.jpg", imageWip: true,
      tagline: "Discipline in every shot.",
      summary: "Order, controlled logistics and disciplined combined arms, built on tightly standardized weapon families.",
      body: `The Imperium fights with order, shared components, controlled logistics and disciplined combined arms.

**Small arms**

- **Gladius P9**: service pistol, 9.5×23 mm IA
- **Aquila-III**: service rifle, 6.8×47 mm IA
- **Aquila-IIIC**: carbine, 6.8×47 mm IA
- **Pilum-6**: squad automatic weapon, 6.8×47 mm IA
- **Centurion-8**: general-purpose machine gun, 8×57 mm IA
- **Sagitta-12**: heavy machine gun, 12.7×108 mm IA
- **Ballista-40**: grenade launcher, 40 mm
- **Scorpio AT-7**: guided anti-armor launcher, 90 mm
- **Onager-81**: mortar, 81 mm

**Ground vehicles**

Formation warfare, road mobility and standardized vehicle families.

- **Lupus-IV**: 4×4 light utility vehicle for scouting, command, liaison and patrols.
- **Mulus-VI**: 6×6 logistics truck, also used as tanker, ambulance, workshop, troop carrier and artillery tractor. As the saying goes: "The legions move because the Mulus moves."
- **Testudo-VIII**: 8×8 armored personnel carrier for 2 crew and 10 infantry, with a Pilum-6 or Centurion-8. Wheels suit the Imperium's extensive military road network.
- **Velites-IV**: light tank, about 26 t, 76 mm cannon, for scouting and flank security.
- **Legionarius-VII**: medium tank, about 50 t, crew of 4, 105 mm cannon. The backbone of the armored formations.
- **Praetor-IX**: heavy tank, about 72 t, 130 mm cannon, against heavy armor and fortified positions. Meant to stay inside combined-arms formations.

**Air force**

Formation warfare, tight command links and close work with the ground legions.

- **Aquila F-IV**: interceptor defending cities, formations and supply routes.
- **Aquila F-VII**: the standard multirole fighter, with strong formation datalinks.
- **Accipiter A-V**: ground-attack aircraft working closely with the legions.
- **Fulmen S-VI**: long-range strike aircraft against bridges, command posts, artillery and heavy tanks.
- **Imperator B-II**: strategic bomber for selective strategic and operational bombing.
- **Hercules C-V**: heavy transport. **Oculus E-IV**: flying command post.
- **Bellator H-VI**: utility and assault rotorcraft. **Scorpius AH-IV**: attack rotorcraft, related to the Scorpio anti-armor systems.`,
      facts: { "Standard cartridge": "6.8×47 mm IA", "Main tank": "Legionarius-VII", "Main fighter": "Aquila F-VII", Identity: "Standardized formation warfare" },
      galleryTitle: "Posters",
      galleryNote: "In-world posters. Names and details printed on them are artwork, not canon, unless this page lists them.",
      gallery: [
        { src: "img/gallery/imperium-aquila-iii.jpg", thumb: "img/gallery/thumb/imperium-aquila-iii.jpg", caption: "Aquila-III service rifle poster" },
        { src: "img/gallery/imperium-scorpio-at7.jpg", thumb: "img/gallery/thumb/imperium-scorpio-at7.jpg", caption: "Scorpio AT-7 anti-armor launcher poster" },
      ],
    },

    // =====================================================================
    // NORTHERN TRIBES
    // =====================================================================
    {
      id: "northern-tribes", parent: "northern-continent", type: "faction", name: "The Northern Tribes",
      theme: "northern", emblem: "img/emblems/northern-tribes.png",
      image: "img/northern-tribes.jpg",
      tagline: "Surviving winter together.",
      summary: "Human and demihuman communities united under King Eric Berg. Norse traditions, duty-based honor and colossal landships.",
      body: `The Northern Tribes bring human and demihuman communities together under one king. Their culture draws on Norse traditions, household customs and folklore, and a typical village holds around **150–250 people**.

Honor here is positive and duty-based: responsibility, solidarity and surviving winter together. This is not a raider society.

Their hierarchy:

1. [[eric-berg]]
2. Jarl
3. Tribe Chief
4. The people

The realm is divided into seven Jarl territories, each with a principal seat. The royal capital is **Kingshold**; see [[jarl-territories]] for the proposed map.

**Military:** northern forces include both humans and wolf demihumans. Their doctrine emphasizes artillery, armor, endurance, logistics and fortifications, along with wolfkin scouting and heightened senses. See [[northern-forces]].`,
      facts: { Ruler: "[[eric-berg]]", Peoples: "Humans & demihumans", "Village size": "~150–250" },
    },
    {
      id: "eric-berg", parent: "northern-tribes", type: "character", name: "King Eric Berg",
      image: "img/eric-berg.jpg",
      tagline: "King of the North.",
      summary: "Ruler of the Northern Tribes.",
      body: `Eric Berg is the king of the [[northern-tribes|Northern Tribes]], above the Jarls and Tribe Chiefs.

The main-setting design shows him as a roughly 1.9 m, white-haired wolf demihuman with wolf ears and tail. His human version belongs to the [[tfu-fantasy]] AU.`,
      facts: { Role: "King of the Northern Tribes", Height: "~1.9 m" },
    },
    {
      id: "landships", parent: "northern-tribes", type: "topic", name: "Landships",
      image: "img/landships.jpg",
      tagline: "Fortress-cities on the move.",
      summary: "Colossal mobile fortress-cities. A Great-Cruiser can carry about 70,000 people.",
      body: `Northern engineering combines conventional and magical technology, and the landships are its most visible result: colossal mobile fortress-cities.

Landships are a strategic vehicle class of their own, above conventional tanks. A **Great-Cruiser** is a mobile fortress-city, logistics hub, heavy artillery platform, industrial facility and population center in one. It can carry about **70,000 people**; that is its population capacity, not its combat crew. **Frigates** are smaller and more mobile.

Conventional northern tanks and aircraft are built to support landship formations; see [[northern-forces]]. Sizes, firepower, fuel and supplies are still being worked out; see [[landship-engineering]].`,
      facts: { "Great-Cruiser capacity": "~70,000 people", Classes: "Great-Cruiser, Frigate" },
    },
    {
      id: "landship-engineering", parent: "landships", type: "topic", name: "Landship Engineering",
      image: "img/landship-engineering.jpg", imageWip: true,
      status: "Working estimates",
      tagline: "The numbers behind the fortress-cities.",
      summary: "Size, firepower and supply estimates for the landships. Only the ~70,000-person capacity is canon.",
      body: `Only one number on this page is canon: a **Great-Cruiser** carries about **70,000 people**. Everything else is a working estimate or a proposed engineering model, and it can still change.

**Size**

- Great-Cruiser: about 350–600 m long, 120–250 m wide and 150–250 m high.
- A smaller alternative of 250–400 × 100–150 × 80–120 m at about 300,000 tons also exists. The two estimates have not been reconciled.
- Frigate: about 80–120 m long, 25–40 m wide and 35–50 m high, with roughly 1,000–5,000 people on 5–10 major levels.
- A Great-Cruiser has roughly 100–200 times a frigate's internal volume.

**Living space**

An early sketch of a 300 × 200 × 120 m hull gives 24 decks of 5 m each. Ten of them as living space make 600,000 m²: room for 30,000 people at 20 m² each, or 60,000 at 10 m². This is a rough scale check, not a deck plan.

**Main gun**

Earlier estimates give a caliber of about 3.2 m, a 90–100 m barrel and a 450-ton shell fired at 800–900 m/s. Proposed range is 40–80 km effective and 120+ km maximum, with a reload of 15–30 minutes by hand or 5–10 minutes with an autoloader.

**Engineering model**

A first model from November 2026 treats a 300,000-ton Great-Cruiser as a conventional diesel-electric machine, with no magical help yet, so that magic's share can be defined later.

- 700 MW of generators. City services alone take about 70 MW, roughly 1 kW per person.
- Routine travel at 10 km/h, 5 km/h when cautious, and 20 km/h on prepared, level routes. On a 5% grade, power limits it to about 8.7 km/h.
- About 123 kPa of ground pressure over 24,000 m² of track contact. It needs surveyed routes; bridges and frozen water can't be assumed safe.
- A day of 8 hours moving and 16 standing burns about 776 tons of fuel and covers 80 km. Standing still alone costs about 338 tons a day.
- 70,000 people eat about 105 tons of food and use about 7,000 tons of water a day. At 80% recycling, 1,400 tons must still be replaced daily.
- Fourteen days without resupply take about 41,400 tons of fuel, food and water, roughly 14% of the ship's mass.

The result is a slow fortress-city whose range depends as much on water and refuelling as on engine power.`,
      facts: { "Canon": "~70,000 people per Great-Cruiser", "Proposed power": "700 MW", "Routine speed": "10 km/h", "Fuel per travel day": "~776 t" },
    },
    {
      id: "alpine-tribe", parent: "northern-tribes", type: "subfaction", name: "The Alpine Tribe",
      image: "img/alpine-tribe.jpg", imageWip: true,
      tagline: "Family, endurance, loyalty, warmth.",
      summary: "A wolf-demihuman mountain culture built around communal hot springs and hospitality.",
      body: `The Alpine Tribe is a wolf-demihuman culture in the cold mountains. For them the wolf stands for family, endurance, loyalty and communal warmth, and their central values are survival, discipline, hospitality and community.

Communal hot springs and bathhouses are part of everyday life. They are built from heavy stone and timber and lit by lanterns. Baths are used for recovery, gossip, marriage talks, business and politics, and offering a guest a bath is part of hospitality.

**Bathhouse customs**

- Social rank is set aside while bathing.
- Wash before entering, tie up long hair and keep the water clean.
- Keep voices quiet; no weapons in the baths.
- Don't stare at or disturb others, and follow the attendants.
- Bathing is family-oriented and non-sexual; affection and ear or tail grooming belong in private.`,
      facts: { People: "Wolf demihumans", Values: "Survival, discipline, hospitality, community", "Home (proposed)": "Stonehowl, around the hot springs of Stonehearth" },
    },
    {
      id: "astrid-vael", parent: "alpine-tribe", type: "character", name: "Astrid Vael",
      image: "img/astrid-vael.jpg", imageWip: true,
      tagline: "Keeper of the springs.",
      summary: "A gentle wolf-demihuman bathhouse keeper of the Alpine Tribe.",
      body: `Astrid works at and keeps one of the [[alpine-tribe|Alpine Tribe]]'s bathhouses. She is gentle, friendly, observant and patient, with a quiet confidence.

She has long sandy-blonde hair, ice-blue eyes, large wolf ears and one large blonde tail with a cream tip.`,
      facts: { Species: "Wolf demihuman", Age: "26", Height: "168 cm", Role: "Bathhouse keeper" },
    },
    {
      id: "jarl-territories", parent: "northern-tribes", type: "atlas", name: "The Seven Jarl Territories",
      image: "img/jarl-territories.jpg", imageWip: true,
      status: "Working proposal",
      tagline: "Seven Jarls, one king.",
      summary: "A proposed map of the North: seven Jarl territories, the tribes living in them and their principal seats, with Kingshold as the royal capital.",
      body: `The territory and tribe names are confirmed; how they are placed on the [[northern-continent]], the Jarl seats and the borders are a new map design that can still change.

A Jarl territory is a region, and a tribe is a community and cultural affiliation, not a country. Each territory holds many villages and may hold more tribes than the one named here. Tribe names don't fix a species or exclude human members. The chain of authority stays [[eric-berg]] → regional Jarls → Tribe Chiefs → the people.

**Proposed territories**

- **Highwolf**: the south-central wooded river basin below the main mountain divide. Home of the **Wolfwood Tribe**. Its seat **Kingshold** is also the royal capital, on raised ground above a major confluence, with valley roads, a rail junction and farms.
- **Ironpelt**: the western foothills between the fjords and the central mountains. Home of the **Feralridge Tribe**. Seat **Ironstead**: metalworking, repair yards and landship-component production.
- **Frostfang**: the northwestern highlands and northern passes. Home of the **Rimepeak Tribe**. Seat **Rimegate**, a fortified town below a pass guarding the winter depots.
- **Snowhowl**: the northeastern tundra, lakes and snowy uplands. Home of the **Tundravale Tribe**. Seat **Snowrest**, at a sheltered lake outlet with winter stores and fishing.
- **Stonehowl**: the central mountain belt and its alpine valleys. Home of the [[alpine-tribe]]. Seat **Stonehearth**, in a sheltered geothermal valley, where hot springs support the tribe's bathing traditions. Heavy landships don't climb this valley.
- **Stormtide**: the western and southwestern fjords, coastal islands and sea approaches. Home of the **Hrafnvik Tribe**. Seat **Hrafnvik**, a sheltered harbor on raised shore terraces.
- **Ironplain**: the southeastern plains, broad river terraces and eastern mountain foot. Home of the **Skyfang Tribe**. Seat **Broadmarch**, beside a wide river crossing, with rail depots and landship assembly yards.

Kingshold hosts the king and the meeting of the Jarls; the Highwolf Jarl still runs the region itself. The seven Jarls have no personal names yet. The seats are exceptional centers: ordinary villages keep their **150–250** people, and no city populations are set.

[[landships]] are serviced at Broadmarch and Ironstead and travel on surveyed lower valleys and plains. No route assumes a 300,000-tonne Great-Cruiser can cross a thin bridge, an alpine pass, a glacier or river ice. Mountain settlements rely on smaller vehicles, rail, pack routes and local transport.`,
      facts: { "Royal capital": "Kingshold (Highwolf)", Territories: "7", "Village size": "~150–250" },
    },
    {
      id: "northern-forces", parent: "northern-tribes", type: "military", name: "Northern Armed Forces",
      image: "img/gallery/north-wolf-guard.jpg",
      tagline: "Hold the line. Further north.",
      summary: "Rugged, powerful, simple to repair and dependable in extreme cold, built to support the landship formations.",
      body: `Northern weapons are rugged, powerful and mechanically simple: easy to repair and dependable in extreme cold. The North accepts heavier weapons when reliability and stopping power justify the weight.

**Small arms**

- **Hrafn M10**: service pistol, 10×25 mm N
- **NTR-76**: service rifle, 7.8×54 mm N
- **NTR-76K**: carbine, 7.8×54 mm N
- **Ulf M58**: squad automatic weapon, 7.8×54 mm N
- **Skjold Model 12**: hunting and reserve rifle, 8.6×64 mm N. Not standard army issue, but widespread among hunters, wardens, village militias and reserve forces.
- **Jarnspjot M20 "Iron Spear"**: anti-materiel rifle, 20×110 mm N
- **Skoll HMG**: heavy machine gun, 13.5×115 mm N
- **Hrim-84**: recoilless anti-armor weapon, 84 mm
- **M/82 Frost Mortar**: mortar, 82 mm

**Ground vehicles**

Built for extreme cold, with wide tracks, oversized engines, long range and field service far from workshops. Most operate in support of [[landships|landship]] formations.

- **Ravn M4**: 4×4 light recon vehicle for scouts, couriers, patrols, Jarnulfr teams and landship reconnaissance, with an NTR-76 or Ulf M58.
- **Hest M6**: 6×6 truck with heated engine systems, an insulated cab, large fuel tanks and a detachable cargo module. Troop, workshop, hospital, fuel, ammunition and communications versions exist, plus a tracked version for extreme tundra.
- **Skjoldvagn M44**: tracked armored personnel carrier for 2 crew and 9 infantry, with an Ulf M58 or Skoll HMG. The roomy interior fits winter gear, tails and mixed-species crews.
- **Fjellrev M31**: light tank, about 29 t, crew of 3, 76 mm cannon, for mountain passes, snow, scouting and landship escort.
- **Fenrir M67**: medium tank, about 55 t, crew of 4, 120 mm cannon. The standard northern tank.
- **Berserkr M90**: heavy tank, about 88 t, crew of 5, 150 mm cannon, for strongpoints, breakthroughs and landship columns.

**Air force**

Cold-weather reliability, rough-field and short-field operation, and close work with the mobile landship formations.

- **Hrafn F-27**: twin-engine interceptor with large landing gear and oversized control surfaces, made for snow fields.
- **Valkyrja F-44**: multirole fighter, nicknamed "The Winter Hawk". The main northern fighter.
- **Ulfr A-31**: ground-attack aircraft against tanks, convoys and fortifications.
- **Jotunn B-60**: heavy bomber for strategic bombing, anti-landship warfare and major defensive positions.
- **Sleipnir C-40**: heavy transport that operates from ice, packed snow, dirt and improvised runways.
- **Huginn R-20**: scouts ahead of the landships, maps terrain, watches the weather and finds enemy formations.
- **Muninn E-21**: airborne command. Their doctrine says: "Huginn sees. Muninn remembers."
- **Skadi H-12**: cold-weather utility rotorcraft for mountain rescue, scouting, troops and supplies.`,
      facts: { "Standard cartridge": "7.8×54 mm N", "Main tank": "Fenrir M67", "Main fighter": "Valkyrja F-44", Identity: "Rugged cold-weather warfare supported by landships" },
      galleryTitle: "Posters & dossiers",
      galleryNote: "In-world advertising posters and military dossiers. Names and details printed on them are artwork, not canon, unless this page lists them.",
      gallery: [
        { src: "img/gallery/north-ntr76.jpg", thumb: "img/gallery/thumb/north-ntr76.jpg", caption: "NTR-76 service rifle poster" },
        { src: "img/gallery/north-skjold-poster.jpg", thumb: "img/gallery/thumb/north-skjold-poster.jpg", caption: "Skjold Model 12 hunting rifle poster" },
        { src: "img/gallery/north-skjold-hunt.jpg", thumb: "img/gallery/thumb/north-skjold-hunt.jpg", caption: "\"Not every rifle is bought for war\": Skjold Model 12" },
        { src: "img/gallery/north-dossier.jpg", thumb: "img/gallery/thumb/north-dossier.jpg", caption: "Northern Tribes military dossier" },
        { src: "img/gallery/north-war-manual.jpg", thumb: "img/gallery/thumb/north-war-manual.jpg", caption: "Northern Tribes war manual" },
        { src: "img/gallery/north-wolf-guard.jpg", thumb: "img/gallery/thumb/north-wolf-guard.jpg", caption: "Northern wolf guard in a snowstorm" },
      ],
    },

    // =====================================================================
    // SOUTHERN FEDERATION
    // =====================================================================
    {
      id: "southern-federation", parent: "southern-continent", type: "faction", name: "The Southern Federation",
      theme: "southern", emblem: "img/emblems/southern-federation.png",
      image: "img/southern-federation.jpg",
      tagline: "The great southern bloc.",
      summary: "A major political bloc with a large demihuman population, currently troubled by internal feuds.",
      body: `The Southern Federation is the major political bloc of the south, with a large demihuman population. It is currently dealing with internal feuds, which doesn't mean a war or a rebellion in every state.

**Member states**

It has twelve members: **Suncrest Marches**, **Brightfield Commonwealth**, **Glenwood League**, **Mirelark Freeholds**, **Stonevale Territory**, **Verdant Valley Union**, **Thermal Basin State**, **Redridge Union**, **Emberpeak Highlands**, **Vulcanis Heartlands**, **Ashen Caldera Province** and **Firespire Marches**. The different titles (Union, League, Marches and so on) are local names, not twelve different levels of sovereignty.

The federal capital is [[solhaven]], inside Verdant Valley Union; there is no separate capital district. [[ironspring]] lies in Thermal Basin State. Vulcanis is associated with the Phoenixes, though Phoenixes are not the Federation's ordinary majority.

The twelve states keep their own identities while federal institutions coordinate between them. How powers are divided has not been worked out yet. For where each state lies, see [[southern-states]].`,
      facts: { Members: "12 states", "Federal capital": "[[solhaven]]", Demihumans: "Large population", Present: "Internal feuds" },
    },
    {
      id: "solhaven", parent: "southern-federation", type: "city", name: "Solhaven",
      image: "img/solhaven.jpg", imageWip: true,
      tagline: "Federal capital of the South.",
      summary: "The federal capital of the Southern Federation, inside Verdant Valley Union.",
      body: `Solhaven is the federal capital of the [[southern-federation|Southern Federation]]. It lies within **Verdant Valley Union**, and on the proposed map it is that state's seat as well.

The working map places it on raised terraces at a river confluence in the green north-central basin, with access to a sheltered northern inlet. Federal institutions share the city with ordinary river-city life.`,
      facts: { Role: "Federal capital", State: "Verdant Valley Union" },
    },
    {
      id: "ironspring", parent: "southern-federation", type: "city", name: "Ironspring",
      image: "img/ironspring.jpg", imageWip: true,
      tagline: "City of the Engineering Academy.",
      summary: "A Southern Federation city, home of Ironspring's Engineering Academy.",
      body: `Ironspring is home to the **Engineering Academy**. Students commute to it from the surrounding villages.

**Village life around Ironspring**

- Seasons run opposite to the Northern Hemisphere.
- A spring fertility festival is a common time for couples to make their relationship official.
- An autumn festival celebrates the harvest.
- Very hot summers bring a long school break.
- Children stay close to home and help with farm chores, manual work and family-owned shops.`,
      facts: { "Known for": "Engineering Academy", State: "Thermal Basin State", "Role (proposed)": "State capital" },
    },
    {
      id: "nessa-brindle", parent: "ironspring", type: "character", name: "Nessa Brindle",
      image: "img/nessa-brindle.jpg",
      status: "Working name",
      tagline: "If it's broken, she's already fixing it.",
      summary: "A petite Corgi-demihuman engineering student specializing in military engineering and drones.",
      body: `Nessa is a petite Corgi-demihuman woman from a village near [[ironspring]]. She has loved tinkering and repairing things since childhood, and she grew up in a lively household with several brothers and sisters.

She commuted to Ironspring for school, and as a young adult she now attends **Ironspring's Engineering Academy**, specializing in military engineering and drone technology.`,
      facts: { Species: "Corgi demihuman", Studies: "Military engineering & drones" },
    },
    {
      id: "southern-states", parent: "southern-federation", type: "atlas", name: "States of the Federation",
      image: "img/southern-states.jpg", imageWip: true,
      status: "Working proposal",
      tagline: "Many peoples, one federation.",
      summary: "A proposed map of the twelve member states across the Southern Continent, from the green west to the volcanic east.",
      body: `The twelve member names, [[solhaven]] as federal capital and [[ironspring]] in Thermal Basin State are established. The locations, borders and the other ten capitals below are new map proposals.

The map follows the long [[southern-continent]]: greener western lands, a western and central mountain spine, and red volcanic highlands in the east. No state belongs to a single species.

**Proposed states, west to east**

1. **Suncrest Marches**: far-western headlands and coastal uplands. Capital **Dawnport**, on a sheltered western bay.
2. **Brightfield Commonwealth**: southwestern farmland inland from the coast. Capital **Goldmeadow**, at a river confluence collecting the harvest.
3. **Glenwood League**: northwestern wooded foothills. Capital **Greenbough**, where forest and farm valleys meet.
4. **Mirelark Freeholds**: the southwestern wetland coast and estuaries. Capital **Reedhaven**, on raised terraces beside an estuary.
5. **Stonevale Territory**: the west-central mountains and their valleys. Capital **Highbridge**, at a valley crossing below a pass.
6. **Verdant Valley Union**: the green north-central river basin. Seat [[solhaven]], also the federal capital.
7. **Thermal Basin State**: the central geothermal basin. Capital [[ironspring]]: geothermal energy, engineering and technical education.
8. **Redridge Union**: south-central mineral ridges. Capital **Redbank**, where mine routes meet freight rail.
9. **Emberpeak Highlands**: the east-central highlands. Capital **Cinderforge**, for metals, engineering and mining.
10. **Vulcanis Heartlands**: the main eastern volcanic massif. Capital **Pyrelia**, in a lower valley away from the active vents, near the Phoenix-associated lands.
11. **Ashen Caldera Province**: the northeastern caldera country. Capital **Calderis**, with geological research and mineral logistics.
12. **Firespire Marches**: the far-eastern peninsula. Capital **Eastwatch**, a sheltered harbor watching the sea approaches.

Railways and roads follow the lower valleys and surveyed mountain gaps, never over active volcanoes. Volcanism does not create mana crystals: they still form from mana that builds up from deceased life over long periods (see [[mana]]). Mineral deposits and mana-crystal deposits are different resources.`,
      facts: { States: "12", "Federal capital": "[[solhaven]]" },
    },
    {
      id: "southern-forces", parent: "southern-federation", type: "military", name: "Federal Armed Forces",
      image: "img/southern-forces.jpg", imageWip: true,
      tagline: "Many peoples. One cartridge.",
      summary: "Modular weapons, vehicles and aircraft that adapt to every species and body type in the Federation.",
      body: `Southern forces include humans and many kinds of demihumans with different hands, sizes, proportions, claws and wings. Federal equipment is therefore modular: one standard cartridge, adapted to many species and body types.

**Small arms**

- **Kestrel P11**: modular service pistol, 9×21 mm SF
- **Falcon-9**: adaptive carbine, 6.5×40 mm SF
- **Heron-65**: service rifle, 6.5×40 mm SF
- **Jackal-72**: marksman rifle, 7.2×48 mm SF
- **Bison-86**: general-purpose machine gun, 8.6×52 mm SF
- **Roc-14**: heavy machine gun, 14×114 mm SF
- **Mantis-40**: grenade launcher, 40 mm
- **Sunspike-84**: anti-armor launcher, 84 mm
- **Pyre-6**: Phoenix-operator carbine, 6.5×40 mm SF

The **Pyre Series Combat Suit** is also established federal equipment.

**Ground vehicles**

Seats, pedals, controls, displays, hatches and interior layouts can be swapped for different human and demihuman bodies.

- **Gecko-4**: 4×4 light off-road vehicle for scouting, frontier patrol and liaison, with seating and controls for different species.
- **Mule-6**: 6×6 modular logistics truck with interchangeable cab and ergonomic modules.
- **Tortoise-8**: 8×8 armored personnel carrier for 2 crew and 8–12 soldiers depending on species, with a Bison-86 or Roc-14 turret and modular seating rails.
- **Caracal-26**: light tank, about 27 t, 75 mm cannon, for frontier and high-mobility work, especially in Firespire, Suncrest and Redridge.
- **Basilisk-55**: medium tank, about 52 t, 110 mm cannon, with modular turret and crew layouts. The standard federal tank.
- **Behemoth-80**: heavy tank, about 79 t, 135 mm cannon, with extensive heat protection for volcanic and ash-heavy regions.

**Air force**

Built for tropical coasts, volcanoes, deserts, forests, wetlands, islands and pilots of many body types.

- **Kestrel F-21**: agile, economical light fighter.
- **Phoenix F-40**: multirole fighter and the main federal combat aircraft. The name doesn't mean only Phoenix demihumans fly it.
- **Jaguar A-28**: low-altitude ground attack over jungle, mountains and broken terrain.
- **Roc S-50**: heavy strike aircraft. **Sunfire B-70**: long-range bomber.
- **Albatross C-60**: heavy transport across the Federation.
- **Heron R-18**: border surveillance, maritime patrol and disaster response.
- **Gecko VT-12**: light VTOL aircraft for places without runways.
- **Thunderbird VT-40**: heavy VTOL transport for troops and light vehicles in jungle, volcanic, mountain and isolated terrain.`,
      facts: { "Standard cartridge": "6.5×40 mm SF", "Main tank": "Basilisk-55", "Main fighter": "Phoenix F-40", Identity: "Species-adaptive modularity" },
      galleryTitle: "Posters",
      galleryNote: "In-world advertising posters. Names and details printed on them are artwork, not canon, unless this page lists them.",
      gallery: [
        { src: "img/gallery/southern-falcon9.jpg", thumb: "img/gallery/thumb/southern-falcon9.jpg", caption: "Falcon-9 carbine poster" },
        { src: "img/gallery/southern-pyre.jpg", thumb: "img/gallery/thumb/southern-pyre.jpg", caption: "Pyre Series Combat Suit poster" },
      ],
    },

    // =====================================================================
    // EASTERN UNION
    // =====================================================================
    {
      id: "eastern-union", parent: "eastern-continent", type: "faction", name: "The Eastern Union",
      theme: "eastern", emblem: "img/emblems/eastern-union.png",
      image: "img/eastern-union.jpg",
      tagline: "Free cities, united by choice.",
      summary: "A loose union of advanced city-states in the far east.",
      body: `The Eastern Union is a loose union of advanced city-states in the far east. It trades with the South and sometimes with the North.

Like the [[southern-federation|Southern Federation]] and [[imperium-austriacum]], it is dealing with internal feuds rather than any major international war.

Each city-state governs its own surroundings, and no city rules the others. For the proposed map of the main city-states, see [[eastern-city-states]].`,
      facts: { Government: "Union of city-states", Trade: "South, sometimes North", Present: "Internal feuds" },
    },
    {
      id: "oranjii-town", parent: "eastern-union", type: "city", name: "Mirrortide",
      image: "img/oranjii-town.jpg",
      tagline: "Where a goddess runs the pub.",
      summary: "The Japanese-inspired coastal island city of Daily Goddess, with a hilltop shrine, two bays and Oranjii's pub.",
      body: `Mirrortide is a Japanese-inspired coastal island city and the setting of [[daily-goddess]]. It has its own residents, council, working harbor, shops, schools and streets. [[oranjii]] is part of its life, but the city isn't named after her.

- [[oranjii]]'s shrine stands on a forested hill. The shrine is older than Oranjii herself: it is almost as old as the city.
- **North Bay**, a second sea, lies north of the shrine, with the city along its waterfront.
- **Azure Bay** lies on the other side of the long urban coast.
- A lake in the harbor district and a network of waterways with bridges connect the lake, North Bay and Azure Bay.
- **Kitsune Brews**, Oranjii's pub, sits on the North Bay promenade, backed by buildings.
- Everyday Mirrortide also has a shopping street, coastal promenade, beach, harbor, sports courts, residential district and a train and ferry station.

[[akane]] and the nearby shrine goddess [[shizuka]] round out the local divine community.

The proposed regional map puts Mirrortide on a long island just off the southwestern coast of the [[eastern-continent]], linked by ferries. It is not automatically the same city as [[anomaly-city]].`,
      facts: { Bays: "North Bay, Azure Bay", Pub: "Kitsune Brews", Shrine: "Hilltop Shrine, almost as old as the city" },
      related: ["oranjii"],
    },
    {
      id: "anomaly-city", parent: "eastern-union", type: "city", name: "The Island City",
      image: "img/anomaly-city.jpg", imageWip: true,
      status: "Unnamed",
      tagline: "Neon over the water.",
      summary: "A futuristic Japanese-inspired island city in the Eastern Union, where the Anomaly Division has its headquarters.",
      body: `A futuristic Japanese-inspired island city in the [[eastern-union|Eastern Union]], and the setting of [[anomaly]].

The extranational [[anomaly-division]] keeps its headquarters here.`,
      facts: { Headquarters: "[[anomaly-division]]", Story: "[[anomaly]]" },
      related: ["anomaly-division"],
    },
    {
      id: "eastern-city-states", parent: "eastern-union", type: "atlas", name: "City-States of the Union",
      image: "img/eastern-city-states.jpg", imageWip: true,
      status: "Working proposal",
      tagline: "No city above the others.",
      summary: "A proposed map of the Eastern Union's five principal city-states, with Eastridge as the seat of the shared assembly.",
      body: `The map uses the purple and pink [[eastern-continent]], with its coastal islands, interior mountain belt, forested valleys and river basins. The placements, borders and economic roles below are new proposals. These are the five principal city-states on the map, not the only ones.

A city-state governs more than its built-up city: villages, water catchments, farmland, ports and outlying islands. Borders mark jurisdictions, not species or cultures.

**Proposed city-states**

- **Eastridge**: a northern hill-and-river junction linked to the northwestern coast. It hosts the **Eastridge Assembly**, where member delegations meet and coordinate transport and trade. The assembly seat is not a ruler over the others.
- **Auralis**: a northeastern estuary: advanced manufacturing, communications, sea trade and technical schools.
- **Ironcrest**: a river crossing at the mountain foot below a pass: precision engineering, workshops and mineral-to-port logistics.
- **Mistvale**: a western wooded river basin: water management, valley farming, research and links to the west coast.
- [[oranjii-town|Mirrortide]]: a long island off the southwestern coast, linked by ferries: sea trade, local commerce, fishing and tourism.

The Union keeps local autonomy and its internal feuds. There is no common monarchy, national capital or full federal constitution. Mainland rail and roads follow valleys and passes, and ferries serve the islands; no causeways cross the deep straits.

The [[anomaly-division]]'s secret headquarters is not marked on this public map.`,
      facts: { "Assembly seat": "Eastridge (proposed)", "Principal city-states": "5 (proposed)" },
    },
    {
      id: "eastern-forces", parent: "eastern-union", type: "military", name: "Eastern Union Forces",
      image: "img/eastern-forces.jpg", imageWip: true,
      tagline: "No two cities fight the same war.",
      summary: "Smart weapons, networked sights, hybrid-electric vehicles, drones and stealth, shared between independent city-states.",
      body: `Eastern forces rely on advanced electronics, networked sights, modular weapons, urban warfare, precision engineering and equipment that every city-state can share.

**Small arms**

- **KITSUNE-12 Smart Pistol**: 9×21 mm EU, made by **Mirrortide Precision**. Its slogan: "The first shot should also be the last."
- **Shinkai Variable Rifle Platform**, made by **Auralis Defense Systems**. Its slogan: "No two cities fight the same war."
  - **Shinkai-C**: compact rifle, 6.3×40 mm EU
  - **Shinkai-S**: service rifle, 6.3×40 mm EU
  - **Shinkai-M**: marksman rifle, 7.1×48 mm EU
- **Raiden-63**: light machine gun, 6.3×40 mm EU
- **Shiro-15**: anti-materiel rifle, 15×110 mm EU
- **Tatsu HMG**: heavy machine gun, 12.7×99 mm EU
- **Kappa-40**: smart grenade launcher, 40 mm
- **Yari-80**: guided anti-armor launcher, 80 mm

**Ground vehicles**

Hybrid-electric drive, advanced sensors, modular parts, assisted autonomous convoys, networking and active protection.

- **Mori-4**: 4×4 hybrid-electric light tactical vehicle with digital terrain mapping, a drone link and active suspension.
- **Kumo-6**: 6×6 smart logistics truck. It follows convoys under supervision, keeps its spacing, navigates, reroutes and diagnoses its own faults.
- **Manta-8**: 8×8 armored personnel carrier for 2 crew and 9 infantry, with a Raiden-63 or Tatsu HMG in a remote weapon station.
- **Hayate-L**: light tank, about 25 t, 75 mm high-velocity smart cannon, controlling its own recon drones.
- **Seiran-M**: medium battle tank, about 46 t, crew of 3, 105 mm cannon with an autoloader and networked sensors.
- **Kurogane-H**: heavy battle tank, about 68 t, crew of 3, 125 mm cannon, with active protection, sensor fusion, electronic countermeasures and modular composite armor.

**Air force**

Stealth, sensor fusion, drones, networking and electronic warfare.

- **Shiden F-33**: light stealth fighter for interception and city air defense.
- **Raijin F-55**: multirole fighter and the main Eastern combat aircraft, with electronic warfare and drone control.
- **Oni A-32**: precision ground attack.
- **Kirin S-48**: high-speed stealth strike aircraft for penetrating sophisticated air defenses.
- **Amaterasu B-80**: strategic stealth bomber, so expensive that several city-states maintain it jointly.
- **Tengu C-44**: fast tactical transport. **Ryujin C-90**: heavy strategic transport.
- **Tsukuyomi E-20**: early warning and electronic warfare, managing drones and jamming communications.
- **Kitsune UAV family**: **Kitsune-S** reconnaissance, **Kitsune-A** armed, **Kitsune-E** electronic warfare and **Kitsune-L** long-endurance surveillance drones.`,
      facts: { "Standard cartridge": "6.3×40 mm EU", "Main tank": "Seiran-M", "Main fighter": "Raijin F-55", Identity: "Sensors, networking, drones and active protection" },
      galleryTitle: "Posters",
      galleryNote: "In-world advertising posters. Names and details printed on them are artwork, not canon, unless this page lists them.",
      gallery: [
        { src: "img/gallery/eastern-kitsune12.jpg", thumb: "img/gallery/thumb/eastern-kitsune12.jpg", caption: "KITSUNE-12 smart pistol poster" },
        { src: "img/gallery/eastern-shinkai.jpg", thumb: "img/gallery/thumb/eastern-shinkai.jpg", caption: "Shinkai Variable Rifle Platform poster" },
      ],
    },

    // =====================================================================
    // ORGANIZATIONS
    // =====================================================================
    {
      id: "pantheon", parent: "tfu", type: "organization", name: "Project Pantheon",
      theme: "pantheon", emblem: "img/emblems/pantheon.png",
      image: "img/pantheon.jpg",
      tagline: "They were never here.",
      summary: "An extranational secret organization, backed mostly by human-majority countries. Not a superhero team.",
      body: `Pantheon is an **extranational secret organization**. It stands outside any single nation and is backed mostly by human-majority countries. It is not one nation's program, and it is not a publicly celebrated superhero organization.

Its operatives work behind the scenes. In [[anomaly]], they appear only as codenames, shadows, silhouettes and aftermath, and their faces are never shown.

Pantheon is not a normal army. Each operative carries specialized equipment built around their own genetic, cybernetic and tactical abilities.`,
      facts: { Nature: "Extranational, secret", Operatives: "5 known" },
      related: ["anomaly-division"],
    },
    {
      id: "thor", parent: "pantheon", type: "character", name: "Thor",
      image: "img/thor.jpg",
      tagline: "The door is wherever he says it is.",
      summary: "Breacher. Mech suit and extreme strength.",
      facts: { Role: "Breacher", Kit: "Mech suit", Weapon: "Pantheon Breaching Hammer, a powered kinetic breaching weapon used with the mech suit" },
    },
    {
      id: "mercury", parent: "pantheon", type: "character", name: "Mercury",
      image: "img/mercury.jpg",
      tagline: "One shot.",
      summary: "Master marksman who shoots without measuring optics. His anti-materiel rifle can pierce landship and skyship hulls.",
      facts: { Role: "Marksman", Weapon: "**MERCURY AMR**: extreme anti-materiel rifle for extreme-distance precision and outer-hull penetration", Caliber: "25×135 mm Pantheon High-Velocity" },
    },
    {
      id: "anubis", parent: "pantheon", type: "character", name: "Anubis",
      image: "img/anubis.jpg",
      tagline: "The room was already clear.",
      summary: "Invisibility, near-total-darkness vision, heightened senses and reflexes, and a vibration knife.",
      facts: { Role: "Infiltrator", Weapon: "Anubis Vibration Knife, a high-frequency vibrating blade" },
    },
    {
      id: "artemis", parent: "pantheon", type: "character", name: "Artemis",
      image: "img/artemis.jpg",
      tagline: "The hunt is already over.",
      summary: "Ranger with cybernetic and genetic enhancements. Close-to-medium range, with a smart carbine.",
      facts: { Role: "Ranger", Weapon: "Artemis Ranger Carbine, a smart carbine for close-to-medium-range precision, pursuit and tracking", Caliber: "6.8×35 mm Pantheon", Specialty: "Tracking, mobility, enhanced senses" },
    },
    {
      id: "susanoo", parent: "pantheon", type: "character", name: "Susanoo",
      image: "img/susanoo.jpg",
      tagline: "Faster than the eye.",
      summary: "Cybernetic swordmaster: high-speed close combat and precision strikes.",
      facts: { Role: "Swordmaster", Weapon: "Susanoo Mono-Blade, a high-frequency cybernetic sword system", Look: "Dark tactical armor, visor, blue-violet accents" },
    },

    {
      id: "anomaly-division", parent: "tfu", type: "organization", name: "The Anomaly Division",
      theme: "anomaly", emblem: "img/emblems/anomaly-division.png",
      image: "img/anomaly-division.jpg",
      tagline: "Classifying the impossible.",
      summary: "An extranational secret organization that investigates and classifies anomalies: things that break in from outside the universe.",
      body: `Like [[pantheon]], the Anomaly Division is an **extranational secret organization**: it answers to no single nation. It investigates and classifies [[anomalies]], and its central field-and-support pair is [[ares]] and [[stella]].

Its headquarters is in [[anomaly-city]], a futuristic Japanese-inspired island city in the [[eastern-union|Eastern Union]].`,
      facts: { Nature: "Extranational, secret", Purpose: "Investigate & classify anomalies", Headquarters: "[[anomaly-city]]", "Key agents": "[[ares]], [[stella]]" },
      related: ["anomalies"],
    },
    {
      id: "ares", parent: "anomaly-division", type: "character", name: "Ares",
      image: "img/ares.jpg",
      tagline: "A family he can't go home to.",
      summary: "Fox-demihuman veteran agent of the Anomaly Division, with two magi-tech pistols.",
      body: `Ares is an experienced, long-serving agent of the Anomaly Division. He has a family he cannot see because his work is secret.

He is paired with [[stella]] in [[anomaly]].`,
      facts: { Species: "Fox demihuman", Hair: "Blue-brown", Weapons: "Two magi-tech pistols" },
    },
    {
      id: "stella", parent: "anomaly-division", type: "character", name: "Stella",
      image: "img/stella.jpg",
      tagline: "Eyes in the system.",
      summary: "Wolf-demihuman technical and support specialist, partnered with Ares.",
      body: `Stella is the Anomaly Division's technical and support specialist and works alongside [[ares]]. She is based at the Division's headquarters in [[anomaly-city]].

Her runescribe version belongs to the [[tfu-fantasy]] AU.`,
      facts: { Species: "Wolf demihuman", Role: "Tech & support specialist" },
    },

    // =====================================================================
    // COSMOLOGY
    // =====================================================================
    {
      id: "cosmology", parent: "tfu", type: "cosmos", name: "Cosmology & Divinity",
      theme: "cosmos",
      image: "img/cosmology.jpg",
      tagline: "Who writes the rules — and who can rewrite them.",
      summary: "The Creator, angels, local gods, Hell, and the anomalies from beyond.",
      body: `TFU's Creator is, quite literally, its writer or writers.

Below the Creator, power follows clear rules. [[angels]] hold true authority over reality itself. [[local-gods]] grow from local faith and can never challenge the higher angels. The demons of [[hell]] use powerful specialized magic but cannot rewrite reality. [[anomalies]] come from outside the universe entirely.

These kinds of power are kept strictly apart: native gods and demons are not anomalies, and faith-powered divinity is not angelic authority.`,
    },
    {
      id: "angels", parent: "cosmology", type: "cosmos", name: "Angels",
      image: "img/angels.jpg",
      tagline: "Authority over reality itself.",
      summary: "Beings with innate authority over reality. Not stronger magic, but something else entirely.",
      body: `Angels have innate authority over reality itself. Their power is not just a stronger form of ordinary magic.

Archangels, among them [[michael]] and [[lucifer]] before the Fall, are vastly stronger than a minor angel such as [[lucian-vayn]].`,
    },
    {
      id: "lucian-vayn", parent: "angels", type: "character", name: "Lucian Vayn",
      image: "img/lucian-vayn.jpg",
      tagline: "He rewrites one line at a time.",
      summary: "An angel who once recorded human history. Keeper of the Library Beyond Horizons.",
      body: `Lucian is an **angel, not an archangel**. He and his younger sister [[aurelia-vayn]] were created by God before the first human. He can hide his halo.

His former duty was recording human history. His reality alteration is minor: he can rewrite **one line of reality at a time**.

He is calm, thoughtful and compassionate, and deeply affected by Aurelia and [[oranjii]].`,
      facts: { Kind: "Angel", Power: "Rewrites one line of reality at a time", Sister: "[[aurelia-vayn]]", Look: "Silver-white hair with crimson streaks, halo, celestial jewelry" },
      related: ["oranjii"],
    },
    {
      id: "library-beyond-horizons", parent: "lucian-vayn", type: "realm", name: "Library Beyond Horizons",
      image: "img/library-beyond-horizons.jpg",
      tagline: "Vayns Library.",
      summary: "Lucian's library among sky islands, in a world his mind created.",
      body: `The Library Beyond Horizons lies among sky islands, in a world created by [[lucian-vayn]]'s own mind.`,
    },
    {
      id: "aurelia-vayn", parent: "angels", type: "character", name: "Aurelia Vayn",
      image: "img/aurelia-vayn.jpg",
      tagline: "Halo off.",
      summary: "Lucian's younger sister: an angel travelling Earth with her halo hidden.",
      body: `Aurelia is [[lucian-vayn]]'s younger sister, also created before humanity. She can hide her halo, and her youthful look says nothing about her true age.

Her stories follow her travels on Earth: everyday encounters, all while keeping her celestial nature hidden. See [[halo-off]].`,
      facts: { Kind: "Angel", Brother: "[[lucian-vayn]]", Outfits: "Oversized black sweater, black beach outfit with gold stars, travel outfit" },
    },
    {
      id: "michael", parent: "angels", type: "character", name: "Archangel Michael",
      image: "img/michael.jpg",
      summary: "An archangel, vastly stronger than a minor angel such as Lucian.",
      facts: { Kind: "Archangel" },
    },

    {
      id: "local-gods", parent: "cosmology", type: "cosmos", name: "Local Gods",
      image: "img/local-gods.jpg",
      tagline: "Made by faith, kept by community.",
      summary: "Gods born from local faith. They grow stronger through worship, but can never challenge the higher angels.",
      body: `Local gods come from local faith and grow stronger through faith and worship. They can never become powerful enough to challenge the higher angels.

Gods can take part in ordinary life and keep local relationships, shrines and communities. [[oranjii]] is the central example.`,
    },
    {
      id: "oranjii", parent: "local-gods", type: "character", name: "Oranjii",
      image: "img/oranjii.jpg",
      tagline: "Shrine goddess. Pub owner. Menace.",
      summary: "A playful, smug fox goddess who loves humanity, but rarely admits it. Protagonist of Daily Goddess.",
      body: `Oranjii is a local fox and shrine goddess and the protagonist of [[daily-goddess]]. She is playful, mischievous and often smug. She loves humanity but rarely admits it to anyone except [[lucian-vayn]].

She enjoys sports and quiet nights, and she runs her own pub. **Kitsune Brews** is her favourite beer.

Her shrine in [[oranjii-town|Mirrortide]] existed before she did and is almost as old as the city. Who first built it, and how she came to be bound to it, hasn't been revealed.

In a fight she summons a **katana of blue spiritual flame**, which she can summon again if it breaks. Her fighting style includes area and crowd control.`,
      facts: {
        Kind: "Fox goddess",
        Height: "156 cm",
        Look: "Short silver-white hair, orange fox ears, crimson eyes, one orange tail with a white tip",
        Weapon: "Blue-flame katana",
        Home: "[[oranjii-town]]",
        Sister: "[[akane]]",
      },
      related: ["lucian-vayn"],
    },
    {
      id: "akane", parent: "local-gods", type: "character", name: "Akane",
      image: "img/akane.jpg",
      tagline: "The wandering older sister.",
      summary: "Oranjii's older sister: a wandering, teasing fox goddess.",
      body: `Akane is [[oranjii]]'s older sister, a wandering fox goddess. She is taller and more mature than Oranjii, with an indulgent, flirtatious, teasing big-sister presence.

She wears weathered shrine-style layers in white, charcoal and deep red, with torn hems, a patterned haori, ropes, bells, beads and bottle charms.`,
      facts: { Kind: "Fox goddess", Look: "Long orange hair, blue eyes, white fox ears and tail" },
    },
    {
      id: "shizuka", parent: "local-gods", type: "character", name: "Shizuka",
      image: "img/shizuka.jpg",
      summary: "Modest goddess of a shrine near Oranjii's.",
      facts: { Kind: "Shrine goddess" },
    },

    {
      id: "hell", parent: "cosmology", type: "cosmos", name: "Hell",
      theme: "hell",
      image: "img/hell.jpg",
      tagline: "Seven tiers beneath the Fallen.",
      summary: "The infernal hierarchy, from Lucifer down to imps. Demons can't rewrite reality, but their magic is formidable.",
      body: `Hell's hierarchy, from the top down:

1. [[lucifer]], the fallen Archangel
2. Lords of Hell, each tied to one of the seven sins
3. Lower infernal royalty
4. Infernal knights
5. Soul collectors / crossroads demons
6. Normal demons
7. Lesser demons / imps

Demons do **not** have true reality-rewriting authority. Even the Lords of Hell use specialized demonic magic rather than rewriting reality's foundational rules. That magic can still affect outcomes, probability, perception, matter, souls and conditions, and its methods vary by demon type and lineage.

The seven sins tied to the Lords are Pride, Wrath, Greed, Envy, Lust, Gluttony and Sloth.`,
      facts: { Ruler: "[[lucifer]]", Tiers: "7" },
    },
    {
      id: "lucifer", parent: "hell", type: "character", name: "Lucifer",
      image: "img/lucifer.jpg",
      tagline: "The Fallen.",
      summary: "The fallen Archangel at Hell's summit.",
      body: `Lucifer stands at the top of [[hell]]. He is exceptional because he is a fallen archangel, not an ordinary demon who rose through the ranks. No other infernal being inherits his celestial authority.`,
      facts: { Kind: "Fallen Archangel", Rank: "Summit of Hell" },
    },

    {
      id: "anomalies", parent: "cosmology", type: "cosmos", name: "Anomalies",
      theme: "anomaly",
      image: "img/anomalies.jpg",
      tagline: "From outside. Wrong. Killable.",
      summary: "Things from outside TFU, entering through breaches in reality. They don't obey the universe's rules, but they can be defeated.",
      body: `Anomalies come from **outside TFU** and enter through breaches in reality. They do not obey the universe's native rules and can seem alien, illogical or incomprehensible.

Even so, they can be defeated: coming from outside does not make them invincible.

They are different from native species, ordinary magic, local gods, angels, demons and technology. The [[anomaly-division|Anomaly Division]] investigates and classifies them.`,
      related: ["anomaly-division"],
    },

    // =====================================================================
    // LORE TOPICS
    // =====================================================================
    {
      id: "mana", parent: "tfu", type: "topic", name: "Mana & Technology",
      theme: "elven",
      image: "img/mana.jpg",
      tagline: "Every being has mana. Every death returns it.",
      summary: "The mana cycle, mana crystals, magi-tech, solar-system colonies, and why FTL is impossible.",
      body: `**The mana cycle.** Every being has innate mana. When a being dies, its mana returns to the ground, and over hundreds of years it binds into **mana crystals**. Especially large deposits form at ancient battlefields, ritual-killing sites and slaughter sites.

Humans do have mana; what they lack is the natural ability to manipulate it directly.

**Resource economy.**

- Mana crystals are a major export of human nations, which can't use mana the way elves do.
- Elves export resource-rich materials.
- The [[elven-empire|Elven Empire]] runs its magi-tech, skyships and interdimensional infrastructure on mana crystals.
- Northern engineering combines conventional and magical technology, most visibly in the [[landships]].

**Space and dimensions.** Small, self-sufficient colonies exist on planets within the solar system. **Faster-than-light travel is impossible.** Elven interdimensional travel is a separate thing and does not allow FTL space travel.`,
      facts: { "Mana crystals": "Form over centuries from returned mana", FTL: "Impossible" },
    },
    {
      id: "military", parent: "tfu", type: "topic", name: "Armies of the World",
      image: "img/military.jpg", imageWip: true,
      tagline: "Six doctrines, six cartridges.",
      summary: "How the great powers arm themselves: shared vehicle classes and air roles, each faction's standard cartridge, and the old WIU–Elven air war.",
      body: `Each great power fights in its own way. All of them field the same broad classes of equipment, but every faction builds them around its own doctrine.

**Standard infantry ammunition**

- [[wiu-forces|Western Industrial Union]]: 7.5×51 mm IU
- [[northern-forces|Northern Tribes]]: 7.8×54 mm N
- [[elven-forces|Elven Empire]]: 6 mm mana-sheathed crystal dart
- [[imperium-forces|Imperium Austriacum]]: 6.8×47 mm IA
- [[southern-forces|Southern Federation]]: 6.5×40 mm SF
- [[eastern-forces|Eastern Union]]: 6.3×40 mm EU

[[pantheon]] is not a national army: its operatives carry one-off weapons built around their own abilities.

**Ground vehicle classes**

- **Light utility vehicle**: reconnaissance, liaison, patrol and weapons carrier
- **Logistics truck**: cargo, fuel, ammunition, personnel and recovery
- **Armored troop transport**: carrying infantry into battle
- **Light tank**: reconnaissance, infantry support and exploitation
- **Medium tank**: the main armored fighting vehicle
- **Heavy tank**: breakthroughs, defensive assaults and fighting heavy armor

The North's [[landships]] stand above all of these as a strategic class of their own.

**Air force roles**

Light fighters and interceptors, multirole fighters, ground-attack aircraft, heavy fighters and strike aircraft, bombers, transports, reconnaissance and airborne command, and VTOL aircraft and rotorcraft.

**The WIU–Elven air war**

In the great historical conflicts between the [[wiu]] and the [[elven-empire|Elven Empire]], the elves usually held the edge in individual aircraft, mana-assisted maneuverability and vertical operations. The WIU answered with industrial depth: more fighters, dense anti-aircraft defenses, wide radar networks, many airfields, fast replacement of losses and sustained production.

A typical large battle pitted a smaller force of elite Elven fighters and skyships against a much bigger WIU fighter force backed by ground radar and flak. It mirrors the wider contrast between the two: superior magi-tech against relentless industrial replacement.`,
      facts: { "National militaries": "6, plus [[pantheon]]", "Tank classes": "Light, medium, heavy" },
    },
    {
      id: "timeline", parent: "tfu", type: "topic", name: "Timeline",
      image: "img/timeline.jpg", imageWip: true,
      tagline: "Anchors in deep time.",
      summary: "Key moments, from before the first human to the present day.",
      body: `- **Before the first human:** God creates [[lucian-vayn]] and [[aurelia-vayn]].
- **Before ancient human civilizations:** the [[emperor]] already exists.
- **Early elven history:** the separate elven tribes suffer expansion and war. The future Emperor learns from humans and demihumans and unites the elves.
- **The imperial rivalry:** competition with the [[imperium-austriacum]] over territory and resources speeds up unification.
- **Around the Fall of Rome:** [[lillith]] comes into existence.
- **Shortly before the Templars are founded:** [[victoria]] is born.
- **At least 300 years ago:** [[aurelian]] begins his seclusion in his workshop.
- **The present day:** no major international wars; internal feuds in three blocs; covert operations against anomalies; interdimensional elven activity; small solar-system colonies.`,
    },

    // =====================================================================
    // STORIES
    // =====================================================================
    {
      id: "emperors-blade", parent: "tfu", type: "story", name: "Emperor's Blade",
      theme: "elven",
      image: "img/emperors-blade.jpg",
      summary: "Lillith: battle planning, logistics, dimensional warfare, obsessive strategy and personal attachment.",
      facts: { Lead: "[[lillith]]" },
    },
    {
      id: "elven-eagle", parent: "tfu", type: "story", name: "Elven Eagle",
      theme: "elven",
      image: "img/elven-eagle.jpg",
      summary: "Victoria: drama, mystery, action, imperial diplomacy and skyship leadership.",
      body: `A story of drama, mystery and action that follows [[victoria]] through imperial diplomacy and skyship command. It also features [[lillith]], [[aurelian]] and the [[emperor]].`,
      facts: { Lead: "[[victoria]]" },
    },
    {
      id: "anomaly", parent: "tfu", type: "story", name: "Anomaly",
      theme: "anomaly",
      image: "img/anomaly.jpg",
      summary: "Ares and Stella: mystery, horror and action against threats from outside the universe.",
      body: `A mystery, horror and action manga following [[ares]] and [[stella]] of the [[anomaly-division|Anomaly Division]] as they face [[anomalies]], with help that arrives unseen.

[[pantheon|Pantheon]] operatives stay in the shadows. [[mercury]] might save the pair with a single sniper shot against an overwhelming threat, and [[anubis]] is only hinted at by corridors that are already cleared when they arrive.`,
      facts: { Leads: "[[ares]] & [[stella]]", Genre: "Mystery / horror / action" },
    },
    {
      id: "daily-goddess", parent: "tfu", type: "story", name: "Daily Goddess",
      theme: "eastern",
      image: "img/daily-goddess.jpg",
      summary: "Oranjii: everyday divine life, comedy and slice of life in a small coastal town.",
      body: `A slice-of-life comedy about the everyday life of [[oranjii]], her love of humanity, and her local community in [[oranjii-town]]. [[lucian-vayn]] drops by as an occasional guest.`,
      facts: { Lead: "[[oranjii]]", Genre: "Comedy / slice of life" },
    },
    {
      id: "halo-off", parent: "tfu", type: "story", name: "Halo Off",
      image: "img/halo-off.jpg", imageWip: true,
      theme: "cosmos",
      summary: "Aurelia travels Earth with her halo hidden.",
      body: `[[aurelia-vayn]] travels Earth with her halo hidden and meets ordinary people along the way. The first one-shot follows her journey; the next chapter takes her to the beach.

**Chapter 1: Halo Off.** Humans have become interesting again, so Aurelia leaves her brother's library for some field research. [[lucian-vayn]] reminds her of three rules: no miracles in public, no revealing herself, no creating cults. Halo off, she lands in a seaside city, discovers crêpes, chases a cat that ran off with a crying girl's lucky charm, loses to a claw machine, and helps the girl find her courage at a rhythm game before writing the first page of her Earth travel diary.`,
      facts: { Lead: "[[aurelia-vayn]]", Format: "Full-color one-shots", Chapters: "1, read it below" },
      mangaTitle: "Read the manga",
      manga: [
        { title: "Halo Off", dir: "img/manga/halo-off/ch1/", count: 23, thumb: "img/manga/halo-off/ch1/cover-thumb.webp", note: "Cover, 21 pages and the end page" },
      ],
    },
    {
      id: "wandering-knight-story", parent: "tfu", type: "story", name: "Wandering Knight Lucian Vayn",
      theme: "fantasy",
      image: "img/wandering-knight-story.jpg",
      summary: "A black-and-white fantasy manga, set in the TFU Fantasy AU.",
      body: `A separate manga continuity set in [[tfu-fantasy]], following [[wandering-knight]].`,
      facts: { Lead: "[[wandering-knight]]", Continuity: "[[tfu-fantasy]]" },
    },

    // =====================================================================
    // TFU FANTASY AU
    // =====================================================================
    {
      id: "tfu-fantasy", parent: "tfu", type: "continuity", name: "TFU Fantasy",
      theme: "fantasy",
      image: "img/tfu-fantasy.jpg",
      tagline: "The same souls, in another age.",
      summary: "A separate medieval-fantasy reimagining of TFU's factions and characters.",
      body: `TFU Fantasy reimagines the factions and characters in a medieval fantasy world. Guns, computers, modern vehicles and cybernetics give way to runecraft, relics, artificing, enchanted weapons and arcane vessels.

It is **a separate continuity**: nothing here automatically applies to the main universe.

**Reimagined characters**

- **[[lillith]]:** a medieval imperial commander in blackened plate and a crimson coat, still carrying Oathblade.
- **[[victoria]]:** a fantasy sky-fleet officer with the long enchanted bow **Starpiercer**.
- **[[aurelian]]:** an elven artificer with a rune gauntlet.
- **[[stella]]:** a Riftwarden runescribe, occult researcher and arcane analyst.
- **[[eric-berg]]:** a human warrior-king and practical traveling monarch, in steel plate and dark-blue wool and fur, with a battle circlet, wolf and mountain heraldry, and a rune-engraved longsword.`,
    },
    {
      id: "wandering-knight", parent: "tfu-fantasy", type: "character", name: "Lucian, the Wandering Knight",
      image: "img/wandering-knight.jpg",
      tagline: "No king. No banner. No contract.",
      summary: "A roaming swordsman who protects people by his own choice, then moves on.",
      body: `A roaming swordsman, somewhere between a ronin and a last-stand knight. He serves **no king, church, knightly order or mercenary company**, and has no liege, banner or contract. He travels between kingdoms, protects people because he chooses to, and moves on.

His story is lonely and somber: long journeys, interventions he chooses himself, and desperate last stands.

**Dynamic sight.** His eye colors change with what he perceives:

- **Both red:** travel and vigilance; danger, hostile intent, demonic residue.
- **One red, one blue:** engaging with people, or investigating the paranormal.
- **Blue-dominant:** mana, illusions, curses, magical traces, dimensional distortions.
- **Mixed red and blue:** the moment of decision, committing to action.

His journey passes through Greyhaven and **The Village Without Bells**, and a broken gateway connects it to [[lillith]]'s larger imperial and dimensional conflict.`,
      facts: { Weapon: "Two-handed greatsword", Look: "Silver-white hair with red streaks; black layered outfit, silver armor, black cape with gold celestial motifs", Story: "[[wandering-knight-story]]" },
      related: ["lucian-vayn"],
    },
    {
      id: "fantasy-pantheon", parent: "tfu-fantasy", type: "organization", name: "Pantheon (Fantasy)",
      image: "img/fantasy-pantheon.jpg",
      tagline: "Forbidden relics, borrowed divinity.",
      summary: "An elite secret human order enhanced by forbidden relics, alchemy, ancient runes and fragments of divine power.",
      body: `An elite, secret human order enhanced by forbidden relics, alchemy, ancient runes and fragments of divine power. They wear blackened steel, dark travelling cloaks, subtle gold runes, minimal heraldry and masks or symbolic helmets, with practical, battle-scarred gear.

- **[[thor]]:** armored breacher with a rune warhammer.
- **[[mercury]]:** extreme-range ranger with an enchanted bow.
- **[[anubis]]:** hooded, masked shadow with paired short blades and climbing gear.
- **[[artemis]]:** arcane hunter with a hybrid spear-bow and anti-magic relics.`,
      related: ["pantheon"],
    },
    {
      id: "fantasy-creatures", parent: "tfu-fantasy", type: "topic", name: "Creatures of the Fantasy Age",
      image: "img/fantasy-creatures.jpg",
      summary: "The monsters of the Wandering Knight's world.",
      body: `Creature concepts from the fantasy age:

- Lantern Wight
- Church Grim / Black Grim
- Waldschrat
- Rift Kelpie
- Gravehorn Draugr
- Ash-Troll
- Myrkulf
- Hollow Valkyrie
- Kitsunebi Revenant
- Pale Mara
- Rusalka of the Drowned Gate
- Ashen Huldra`,
    },
  ],
};
