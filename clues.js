// Clues are short paraphrases of facts found in "Insight on the Scriptures"
// (https://www.jw.org/en/library/books/Insight-on-the-Scriptures/). Each clue links to its source entry.
const BASE = "https://www.jw.org/en/library/books/Insight-on-the-Scriptures/";
const src = (slug, title) => ({ url: BASE + slug + "/", title });

const CATEGORIES = [
  {
    name: "Moses & Aaron",
    clues: [
      { clue: "Moses' older brother, he served as spokesman for him before Pharaoh.", response: "Who is Aaron?", source: src("Aaron", "Aaron") },
      { clue: "Moses was hidden by his mother for this long before being placed in a papyrus ark among the Nile reeds.", response: "What is three months?", source: src("Moses", "Moses") },
      { clue: "After fleeing Egypt, Moses spent this many years in Midian.", response: "What is 40 years?", source: src("Moses", "Moses") },
      { clue: "Moses was this age at his death, still with full vigor and alertness.", response: "What is 120?", source: src("Moses", "Moses") },
      { clue: "Aaron died in 1474 B.C.E. at this age.", response: "What is 123 years?", source: src("Aaron", "Aaron") },
    ],
  },
  {
    name: "Noah & the Flood",
    clues: [
      { clue: "Noah's father, who said his son would bring comfort from the pain of the cursed ground.", response: "Who is Lamech?", source: src("Noah", "Noah") },
      { clue: "The ark was this many cubits long.", response: "What is 300?", source: src("Ark", "Ark") },
      { clue: "Inside the ark, two added floors gave this many decks.", response: "What is three?", source: src("Ark", "Ark") },
      { clue: "Noah's first son, probably this one, was born in 2470 B.C.E.", response: "Who is Japheth?", source: src("Noah", "Noah") },
      { clue: "Counting from Adam through Seth, Noah was this place in line.", response: "What is tenth?", source: src("Noah", "Noah") },
    ],
  },
  {
    name: "Kings of Israel",
    clues: [
      { clue: "The Philistine giant from Gath who was killed by David.", response: "Who is Goliath?", source: src("Goliath", "Goliath") },
      { clue: "Goliath's height, in meters, was about this much (six cubits and a span).", response: "What is 2.9 meters?", source: src("Goliath", "Goliath") },
      { clue: "This town, about 9 km from Jerusalem, was David's hometown.", response: "What is Bethlehem?", source: src("David", "David") },
      { clue: "Through Nathan, Jehovah gave Solomon this other name, meaning \"Beloved of Jah.\"", response: "What is Jedidiah?", source: src("Solomon", "Solomon") },
      { clue: "Building Solomon's temple took this long.", response: "What is seven and a half years?", source: src("Solomon", "Solomon") },
    ],
  },
  {
    name: "Prophets",
    clues: [
      { clue: "Jonah went to this seaport to board a ship bound for Tarshish.", response: "What is Joppa?", source: src("Jonah", "Jonah") },
      { clue: "At the torrent valley of Cherith, these birds brought Elijah food.", response: "What are ravens?", source: src("Elijah", "Elijah") },
      { clue: "Tarshish, where Jonah tried to flee, is generally associated with this country.", response: "What is Spain?", source: src("Jonah", "Jonah") },
      { clue: "Jezebel, who influenced Ahab to promote Baal worship, was the daughter of this Sidonian king.", response: "Who is Ethbaal?", source: src("Elijah", "Elijah") },
      { clue: "Elijah called for a test on this mountain, facing this many prophets of Baal.", response: "What is Mount Carmel, 450?", source: src("Elijah", "Elijah") },
    ],
  },
  {
    name: "Places & Peoples",
    clues: [
      { clue: "Abraham was a native of this Chaldean city in the land of Shinar.", response: "What is Ur?", source: src("Abraham", "Abraham") },
      { clue: "In the Hebrew Scriptures, Egypt is usually called by this name.", response: "What is Mizraim?", source: src("Egypt-Egyptian", "Egypt, Egyptian") },
      { clue: "The meaning of the name Babylon.", response: "What is Confusion?", source: src("Babylon", "Babylon") },
      { clue: "Jerusalem became Israel's capital in this year B.C.E.", response: "What is 1070?", source: src("Jerusalem", "Jerusalem") },
      { clue: "The earliest recorded name of Jerusalem, found in Genesis 14:18.", response: "What is Salem?", source: src("Jerusalem", "Jerusalem") },
    ],
  },
  {
    name: "Faithful Ones",
    clues: [
      { clue: "Paul was born in this prominent city of Cilicia.", response: "What is Tarsus?", source: src("Paul", "Paul") },
      { clue: "Paul probably learned this trade from his father.", response: "What is tentmaking?", source: src("Paul", "Paul") },
      { clue: "At Jerusalem, Paul was instructed by this learned Pharisee.", response: "Who is Gamaliel?", source: src("Paul", "Paul") },
      { clue: "Esther's guardian and older cousin.", response: "Who is Mordecai?", source: src("Esther", "Esther") },
      { clue: "After this Persian king deposed Queen Vashti, Esther was chosen as queen.", response: "Who is Ahasuerus (Xerxes I)?", source: src("Esther", "Esther") },
    ],
  },
];

// Illustrations from jw.org "My Book of Bible Stories" (hotlinked from jw.org's image CDN).
// One pool per category (same order as CATEGORIES); a random one is shown on each clue card.
const IMG_CDN = "https://cms-imgp.jw-cdn.org/img/p/";
const STORY_BASE = "https://www.jw.org/en/library/books/bible-stories/";
const im = (id, path, title) => ({ url: `${IMG_CDN}${id}/univ/art/${id}_univ_lsr_md.jpg`, page: STORY_BASE + path + "/", title });
const IMAGES = [
  [ im(1101978081, "2/baby-moses", "How Baby Moses Was Saved"), im(1101978082, "2/moses-egypt", "Why Moses Ran Away"),
    im(1101978083, "2/the-burning-bush", "The Burning Bush"), im(1101978084, "2/moses-and-aaron", "Moses and Aaron See Pharaoh"),
    im(1101978085, "2/10-plagues", "The 10 Plagues"), im(1101978086, "2/moses-red-sea", "Crossing the Red Sea"),
    im(1101978089, "3/ten-commandments", "Jehovah Gives His Laws"), im(1101978093, "3/aarons-rod", "Aaron's Rod Grows Flowers") ],
  [ im(1101978061, "1/noahs-ark", "Noah Builds an Ark"), im(1101978062, "1/the-great-flood", "The Great Flood"),
    im(1101978064, "2/the-first-rainbow", "The First Rainbow"), im(1101978060, "1/giants-in-the-earth", "Giants in the Earth") ],
  [ im(1101978113, "4/david-and-goliath", "David and Goliath"), im(1101978111, "4/king-saul", "Saul, Israel's First King"),
    im(1101978112, "4/david-king-of-israel", "God Chooses David"), im(1101978118, "4/king-solomon", "Wise King Solomon"),
    im(1101978119, "4/solomons-temple", "Solomon Builds the Temple"), im(1101978116, "4/david-becomes-king", "David Is Made King") ],
  [ im(1101978125, "4/jonah-big-fish", "Jonah and the Big Fish"), im(1101978123, "4/prophet-elijah", "Elijah"),
    im(1101978121, "4/jezebel-ahab", "Jezebel, a Wicked Queen"), im(1101978129, "4/prophet-jeremiah", "A Man Who Is Not Afraid"),
    im(1101978126, "4/isaiah-prophecy", "God Promises a Paradise") ],
  [ im(1101978066, "2/abraham-friend-of-god", "Abraham, a Friend of God"), im(1101978065, "2/tower-of-babel", "Men Build a Big Tower"),
    im(1101978080, "2/israelites-in-egypt", "A Bad King Rules Egypt"), im(1101978100, "3/walls-of-jericho", "The Walls of Jericho"),
    im(1101978131, "4/jerusalem-temple", "Jerusalem Is Destroyed"), im(1101978130, "4/king-nebuchadnezzar", "Four Boys in Babylon") ],
  [ im(1101978166, "7/road-to-damascus", "On the Road to Damascus"), im(1101978171, "7/paul-in-rome", "Paul in Rome"),
    im(1101978170, "7/paul-shipwrecked", "Shipwrecked on an Island"), im(1101978138, "5/queen-esther", "Mordecai and Esther"),
    im(1101978135, "5/daniel-lions-den", "Daniel in the Lions' Pit"), im(1101978105, "3/ruth-and-naomi", "Ruth and Naomi") ],
];
