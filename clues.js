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
