// Facts and Passport piece recipes for every U.S. state, keyed by name.
//
// Text (nick, capital, year) feeds the fact cards; the facts are in state-facts.js. `frame`/`ink` are the
// stamp's frame and lettering colors, and bird/flower/capitol pick a drawing
// template (`k`) plus its colors in art-passport.js; `n` is the printed name.
// `motto` and `ribbon` (one color per state, all different) dress the Fair
// ribbons and Park patches looks; every ribbon color keeps its lettering at
// 4.5:1 or better. The first 12 rows are Jen's originals from the Dec 28
// design handoff. Sources for every column are listed in CREDITS.md. Provinces
// and Mexican states have no row here: their stamps show the flag instead.
Game.stateInfo = {
  "Rhode Island": {
    abbr: 'RI', nick: "Ocean State", capital: "Providence", year: 1790,
    motto: "Hope", ribbon: '#27567f',
    frame: '#2e5a87', ink: '#fbf5e6',
    bird: { k: "hen", n: "Rhode Island Red", body: "#8a2b17", tail: "#2a1510" },
    flower: { k: "violet", n: "Violet" },
    capitol: { k: "dome", c: "#efe8da", n: "State House, white marble dome" }
  },
  "Delaware": {
    abbr: 'DE', nick: "First State", capital: "Dover", year: 1787,
    motto: "Liberty and independence", ribbon: '#973224',
    frame: '#b4572e', ink: '#fbf5e6',
    bird: { k: "hen", n: "Blue Hen chicken", body: "#5b6b82", tail: "#2b3444" },
    flower: { k: "blossom", n: "Peach blossom" },
    capitol: { k: "brick", c: "#efe8da", n: "Legislative Hall, red brick" }
  },
  "Connecticut": {
    abbr: 'CT', nick: "Constitution State", capital: "Hartford", year: 1788,
    motto: "Qui transtulit sustinet", ribbon: '#863284',
    frame: '#7d4a8a', ink: '#fbf5e6',
    bird: { k: "song", n: "American robin", head: "#3b3b3b", back: "#6b6258", belly: "#d9622b", wing: "#59524a", beak: "#e0a82e" },
    flower: { k: "laurel", n: "Mountain laurel" },
    capitol: { k: "gothic", c: "#d4a72c", n: "State Capitol, gold dome" }
  },
  "New Jersey": {
    abbr: 'NJ', nick: "Garden State", capital: "Trenton", year: 1787,
    motto: "Liberty and prosperity", ribbon: '#e8bf2c',
    frame: '#c9a227', ink: '#1d2a3a',
    bird: { k: "song", n: "Eastern goldfinch", head: "#f2c81c", back: "#f2c81c", belly: "#f6d84a", wing: "#1b1b1b", beak: "#e8a06a", cap: "#1b1b1b", bar: 1 },
    flower: { k: "violet", n: "Violet" },
    capitol: { k: "dome", c: "#d4a72c", n: "State House, gold dome" }
  },
  "New Hampshire": {
    abbr: 'NH', nick: "Granite State", capital: "Concord", year: 1788,
    motto: "Live free or die", ribbon: '#644296',
    frame: '#6b4c9a', ink: '#fbf5e6',
    bird: { k: "song", n: "Purple finch", head: "#b0306a", back: "#8a5560", belly: "#e9c7d3", wing: "#7a4a58", beak: "#c9b8a8" },
    flower: { k: "lilac", n: "Purple lilac" },
    capitol: { k: "dome", c: "#d4a72c", n: "State House, gold dome" }
  },
  "Vermont": {
    abbr: 'VT', nick: "Green Mountain State", capital: "Montpelier", year: 1791,
    motto: "Freedom and unity", ribbon: '#315e23',
    frame: '#4f8a3a', ink: '#fbf5e6',
    bird: { k: "song", n: "Hermit thrush", head: "#8a6a4a", back: "#8a6a4a", belly: "#f3ece0", wing: "#7a5c3e", beak: "#3b3b3b", tail: "#a5532e", spots: 1 },
    flower: { k: "clover", n: "Red clover" },
    capitol: { k: "dome", c: "#d4a72c", n: "State House, gold dome" }
  },
  "Massachusetts": {
    abbr: 'MA', nick: "Bay State", capital: "Boston", year: 1788,
    motto: "", ribbon: '#a51d4a',
    frame: '#8c1c2b', ink: '#fbf5e6',
    bird: { k: "song", n: "Black-capped chickadee", head: "#f3f0ea", back: "#8c8c8c", belly: "#d8c8a8", wing: "#6e6e6e", beak: "#2b2b2b", cap: "#1b1b1b", bib: 1 },
    flower: { k: "mayflower", n: "Mayflower" },
    capitol: { k: "dome", c: "#d4a72c", n: "State House, gold dome" }
  },
  "Hawaii": {
    abbr: 'HI', nick: "Aloha State", capital: "Honolulu", year: 1959,
    motto: "Ua mau ke ea o ka aina i ka pono", ribbon: '#e88a1c',
    frame: '#d96a1f', ink: '#fbf5e6',
    bird: { k: "goose", n: "Nene (Hawaiian goose)" },
    flower: { k: "hibiscus", n: "Yellow hibiscus" },
    capitol: { k: "modern", c: "#efe8da", n: "State Capitol, open-air, no dome" }
  },
  "Maryland": {
    abbr: 'MD', nick: "Old Line State", capital: "Annapolis", year: 1788,
    motto: "Fatti maschi, parole femine", ribbon: '#262626',
    frame: '#2b2b2b', ink: '#e8c35a',
    bird: { k: "song", n: "Baltimore oriole", head: "#1b1b1b", back: "#1b1b1b", belly: "#f07c1a", wing: "#1b1b1b", beak: "#9aa0a7", bar: 1 },
    flower: { k: "daisy", n: "Black-eyed Susan" },
    capitol: { k: "dome", c: "#f3efe6", n: "State House, wooden dome" }
  },
  "West Virginia": {
    abbr: 'WV', nick: "Mountain State", capital: "Charleston", year: 1863,
    motto: "Montani semper liberi", ribbon: '#135d63',
    frame: '#1f6b5c', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern cardinal", head: "#c8102e", back: "#b0142a", belly: "#d42a3a", wing: "#9e1226", beak: "#f08a3a", crest: 1, mask: 1 },
    flower: { k: "rhodo", n: "Rhododendron" },
    capitol: { k: "dome", c: "#d4a72c", n: "State Capitol, gold dome" }
  },
  "South Carolina": {
    abbr: 'SC', nick: "Palmetto State", capital: "Columbia", year: 1788,
    motto: "Dum spiro spero", ribbon: '#2a2a80',
    frame: '#21355f', ink: '#fbf5e6',
    bird: { k: "song", n: "Carolina wren", head: "#9a5a2e", back: "#9a5a2e", belly: "#e3b77c", wing: "#86502a", beak: "#5a4a3a", brow: 1, cock: 1 },
    flower: { k: "trumpet", n: "Yellow jessamine" },
    capitol: { k: "dome", c: "#6fa08f", n: "State House, copper dome" }
  },
  "Maine": {
    abbr: 'ME', nick: "Pine Tree State", capital: "Augusta", year: 1820,
    motto: "Dirigo", ribbon: '#1f5e46',
    frame: '#1f4a3a', ink: '#fbf5e6',
    bird: { k: "song", n: "Black-capped chickadee", head: "#f3f0ea", back: "#8c8c8c", belly: "#d8c8a8", wing: "#6e6e6e", beak: "#2b2b2b", cap: "#1b1b1b", bib: 1 },
    flower: { k: "pine", n: "White pine cone and tassel" },
    capitol: { k: "dome", c: "#6fa08f", n: "State House, copper dome" }
  },
  "Indiana": {
    abbr: 'IN', nick: "Hoosier State", capital: "Indianapolis", year: 1816,
    motto: "Crossroads of America", ribbon: '#88a2dd',
    frame: '#1f4e8c', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern cardinal", head: "#c8102e", back: "#b0142a", belly: "#d42a3a", wing: "#9e1226", beak: "#f08a3a", crest: 1, mask: 1 },
    flower: { k: "bloom", n: "Peony", petals: 9, rings: 3, c: "#e58ab0", c2: "#f3b6cd", eye: "#f2c81c" },
    capitol: { k: "dome", c: "#6fa08f", n: "Statehouse, copper dome" }
  },
  "Kentucky": {
    abbr: 'KY', nick: "Bluegrass State", capital: "Frankfort", year: 1792,
    motto: "United we stand, divided we fall", ribbon: '#dc7ee7',
    frame: '#3b4f9e', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern cardinal", head: "#c8102e", back: "#b0142a", belly: "#d42a3a", wing: "#9e1226", beak: "#f08a3a", crest: 1, mask: 1 },
    flower: { k: "spike", n: "Goldenrod", c: "#f0b81c", c2: "#f7d04a", plume: 1 },
    capitol: { k: "dome", c: "#c9ccc8", n: "State Capitol, stone dome" }
  },
  "Tennessee": {
    abbr: 'TN', nick: "Volunteer State", capital: "Nashville", year: 1796,
    motto: "Agriculture and commerce", ribbon: '#814d18',
    frame: '#b0481a', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern mockingbird", head: "#9a9da0", back: "#8b8f93", belly: "#ece8e0", wing: "#55595e", beak: "#2b2b2b", bar: 1, long: 1.3 },
    flower: { k: "iris", n: "Iris", c: "#6b4fb0", c2: "#8f74cc" },
    capitol: { k: "lantern", c: "#efe8da", n: "State Capitol, tower and no dome" }
  },
  "Virginia": {
    abbr: 'VA', nick: "Old Dominion", capital: "Richmond", year: 1788,
    motto: "Sic semper tyrannis", ribbon: '#671e4a',
    frame: '#5a2a6e', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern cardinal", head: "#c8102e", back: "#b0142a", belly: "#d42a3a", wing: "#9e1226", beak: "#f08a3a", crest: 1, mask: 1 },
    flower: { k: "spray", n: "American dogwood", petals: 4, c: "#fdf3ee", eye: "#a9b84a", big: 1 },
    capitol: { k: "temple", c: "#f3efe6", n: "State Capitol, columns and no dome" }
  },
  "Ohio": {
    abbr: 'OH', nick: "Buckeye State", capital: "Columbus", year: 1803,
    motto: "With God, all things are possible", ribbon: '#ea9090',
    frame: '#a3242f', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern cardinal", head: "#c8102e", back: "#b0142a", belly: "#d42a3a", wing: "#9e1226", beak: "#f08a3a", crest: 1, mask: 1 },
    flower: { k: "bloom", n: "Scarlet carnation", petals: 11, rings: 3, c: "#c8102e", c2: "#e2384a", frill: 1 },
    capitol: { k: "drum", c: "#e6dcc6", n: "Statehouse, flat drum and no dome" }
  },
  "Pennsylvania": {
    abbr: 'PA', nick: "Keystone State", capital: "Harrisburg", year: 1787,
    motto: "Virtue, liberty, and independence", ribbon: '#0b1f3c',
    frame: '#17406d', ink: '#fbf5e6',
    bird: { k: "fowl", n: "Ruffed grouse (game bird)", body: "#9a6e42", belly: "#d9c09a", tail: "#7a5230", head: "#9a6e42", fan: 1, crest: 1, bars: 1 },
    flower: { k: "laurel", n: "Mountain laurel" },
    capitol: { k: "dome", c: "#4f8f7a", n: "State Capitol, green tile dome" }
  },
  "Mississippi": {
    abbr: 'MS', nick: "Magnolia State", capital: "Jackson", year: 1817,
    motto: "Virtute et armis", ribbon: '#afbaab',
    frame: '#8a3a5c', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern mockingbird", head: "#9a9da0", back: "#8b8f93", belly: "#ece8e0", wing: "#55595e", beak: "#2b2b2b", bar: 1, long: 1.3 },
    flower: { k: "bloom", n: "Magnolia", petals: 7, rings: 2, c: "#fdf8ee", c2: "#f3ead8", eye: "#d8b04a", leaves: "#2f5a3a" },
    capitol: { k: "dome", c: "#d8d4c8", n: "State Capitol, stone dome" }
  },
  "Louisiana": {
    abbr: 'LA', nick: "Pelican State", capital: "Baton Rouge", year: 1812,
    motto: "Union, justice, confidence", ribbon: '#29d6b4',
    frame: '#14606e', ink: '#fbf5e6',
    bird: { k: "pelican", n: "Brown pelican" },
    flower: { k: "bloom", n: "Magnolia", petals: 7, rings: 2, c: "#fdf8ee", c2: "#f3ead8", eye: "#d8b04a", leaves: "#2f5a3a" },
    capitol: { k: "tower", c: "#efe7d6", n: "State Capitol, 450-foot tower" }
  },
  "Alabama": {
    abbr: 'AL', nick: "Yellowhammer State", capital: "Montgomery", year: 1819,
    motto: "Audemus jura nostra defendere", ribbon: '#611fa3',
    frame: '#7e1f3f', ink: '#fbf5e6',
    bird: { k: "song", n: "Yellowhammer", head: "#b99a78", back: "#a5835c", belly: "#efdcb4", wing: "#8a6a45", beak: "#4a4a4a", spots: 1, tail: "#e0b020", cap: "#8f9498", nape: "#c8102e" },
    flower: { k: "bloom", n: "Camellia", petals: 7, rings: 3, c: "#d6335c", c2: "#e8607f", eye: "#f2c81c", leaves: "#2f5a3a" },
    capitol: { k: "dome", c: "#f6f2ea", n: "State Capitol, white dome" }
  },
  "Arkansas": {
    abbr: 'AR', nick: "Natural State", capital: "Little Rock", year: 1836,
    motto: "Regnat populus", ribbon: '#8ab24c',
    frame: '#4a6b1f', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern mockingbird", head: "#9a9da0", back: "#8b8f93", belly: "#ece8e0", wing: "#55595e", beak: "#2b2b2b", bar: 1, long: 1.3 },
    flower: { k: "spray", n: "Apple blossom", petals: 5, c: "#fbe3ea", eye: "#e0a030" },
    capitol: { k: "dome", c: "#ebe3d0", n: "State Capitol, limestone dome" }
  },
  "North Carolina": {
    abbr: 'NC', nick: "Tar Heel State", capital: "Raleigh", year: 1789,
    motto: "Esse quam videri", ribbon: '#29b4d6',
    frame: '#2a6f97', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern cardinal", head: "#c8102e", back: "#b0142a", belly: "#d42a3a", wing: "#9e1226", beak: "#f08a3a", crest: 1, mask: 1 },
    flower: { k: "spray", n: "Flowering dogwood", petals: 4, c: "#fdf3ee", eye: "#a9b84a", big: 1 },
    capitol: { k: "dome", c: "#7fae9c", n: "State Capitol, small copper dome" }
  },
  "New York": {
    abbr: 'NY', nick: "Empire State", capital: "Albany", year: 1788,
    motto: "Excelsior", ribbon: '#1f54a3',
    frame: '#27306b', ink: '#fbf5e6',
    bird: { k: "song", n: "Eastern bluebird", head: "#2f6fc0", back: "#2f6fc0", belly: "#d0703a", wing: "#2458a0", beak: "#2b2b2b" },
    flower: { k: "bloom", n: "Rose", petals: 6, rings: 4, c: "#c21f3a", c2: "#dc4258", leaves: "#3a6a3a" },
    capitol: { k: "chateau", c: "#e6dcc6", n: "State Capitol, red roofs and no dome" }
  },
  "Iowa": {
    abbr: 'IA', nick: "Hawkeye State", capital: "Des Moines", year: 1846,
    motto: "Our liberties we prize and our rights we will maintain", ribbon: '#e0ab5c',
    frame: '#d9b23a', ink: '#1d2a3a',
    bird: { k: "song", n: "Eastern goldfinch", head: "#f2c81c", back: "#f2c81c", belly: "#f6d84a", wing: "#1b1b1b", beak: "#e8a06a", cap: "#1b1b1b", bar: 1 },
    flower: { k: "bloom", n: "Wild rose", petals: 5, rings: 1, c: "#ee8fb0", eye: "#f2c81c", leaves: "#3f7a3a" },
    capitol: { k: "dome", c: "#d4a72c", n: "State Capitol, gold dome" }
  },
  "Illinois": {
    abbr: 'IL', nick: "Prairie State", capital: "Springfield", year: 1818,
    motto: "State sovereignty, national union", ribbon: '#cb94d1',
    frame: '#6a2c91', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern cardinal", head: "#c8102e", back: "#b0142a", belly: "#d42a3a", wing: "#9e1226", beak: "#f08a3a", crest: 1, mask: 1 },
    flower: { k: "violet", n: "Violet" },
    capitol: { k: "dome", c: "#b9bfc4", n: "State Capitol, silver dome" }
  },
  "Wisconsin": {
    abbr: 'WI', nick: "Badger State", capital: "Madison", year: 1848,
    motto: "Forward", ribbon: '#4d210f',
    frame: '#6f3b1d', ink: '#fbf5e6',
    bird: { k: "song", n: "American robin", head: "#3b3b3b", back: "#6b6258", belly: "#d9622b", wing: "#59524a", beak: "#e0a82e" },
    flower: { k: "violet", n: "Wood violet" },
    capitol: { k: "dome", c: "#f3efe6", n: "State Capitol, white granite dome" }
  },
  "Florida": {
    abbr: 'FL', nick: "Sunshine State", capital: "Tallahassee", year: 1845,
    motto: "In God we trust", ribbon: '#5e5e12',
    frame: '#e58a2b', ink: '#1d2a3a',
    bird: { k: "song", n: "Northern mockingbird", head: "#9a9da0", back: "#8b8f93", belly: "#ece8e0", wing: "#55595e", beak: "#2b2b2b", bar: 1, long: 1.3 },
    flower: { k: "spray", n: "Orange blossom", petals: 5, c: "#ffffff", eye: "#f2b01c" },
    capitol: { k: "tower", c: "#eef0ee", n: "State Capitol, 322-foot tower" }
  },
  "Missouri": {
    abbr: 'MO', nick: "Show-Me State", capital: "Jefferson City", year: 1821,
    motto: "Salus populi suprema lex esto", ribbon: '#5a4e5f',
    frame: '#345a8a', ink: '#fbf5e6',
    bird: { k: "song", n: "Eastern bluebird", head: "#2f6fc0", back: "#2f6fc0", belly: "#d0703a", wing: "#2458a0", beak: "#2b2b2b" },
    flower: { k: "spray", n: "Hawthorn", petals: 5, c: "#fdf6f2", eye: "#d0506a" },
    capitol: { k: "dome", c: "#e6e2d6", n: "State Capitol, stone dome" }
  },
  "Oklahoma": {
    abbr: 'OK', nick: "Sooner State", capital: "Oklahoma City", year: 1907,
    motto: "Labor omnia vincit", ribbon: '#d7ada2',
    frame: '#b03a1a', ink: '#fbf5e6',
    bird: { k: "song", n: "Scissor-tailed flycatcher", head: "#d5d9dc", back: "#c4c9cd", belly: "#f3c2ac", wing: "#3a3a3a", beak: "#2b2b2b", long: 2.4, fork: 1 },
    flower: { k: "bloom", n: "Oklahoma rose", petals: 6, rings: 4, c: "#8a1026", c2: "#a82038", leaves: "#3a6a3a" },
    capitol: { k: "dome", c: "#e3dccb", n: "State Capitol, stone dome" }
  },
  "Washington": {
    abbr: 'WA', nick: "Evergreen State", capital: "Olympia", year: 1889,
    motto: "Al-ki", ribbon: '#79af7e',
    frame: '#1f5a34', ink: '#fbf5e6',
    bird: { k: "song", n: "Willow goldfinch", head: "#f2c81c", back: "#f2c81c", belly: "#f6d84a", wing: "#1b1b1b", beak: "#e8a06a", cap: "#1b1b1b", bar: 1 },
    flower: { k: "rhodo", n: "Coast rhododendron" },
    capitol: { k: "dome", c: "#e6dfcf", n: "Legislative Building, stone dome" }
  },
  "Georgia": {
    abbr: 'GA', nick: "Peach State", capital: "Atlanta", year: 1788,
    motto: "Wisdom, justice, moderation", ribbon: '#cedd4b',
    frame: '#e0866a', ink: '#1d2a3a',
    bird: { k: "song", n: "Brown thrasher", head: "#a8562a", back: "#a8562a", belly: "#f3e6cc", wing: "#8f4622", beak: "#3b3b3b", spots: 1, long: 1.5 },
    flower: { k: "bloom", n: "Cherokee rose", petals: 5, rings: 1, c: "#fffdf6", eye: "#e8b020", leaves: "#3f7a3a" },
    capitol: { k: "dome", c: "#d4a72c", n: "State Capitol, gold dome" }
  },
  "Michigan": {
    abbr: 'MI', nick: "Great Lakes State", capital: "Lansing", year: 1837,
    motto: "Si quaeris peninsulam amoenam circumspice", ribbon: '#290b3c',
    frame: '#0f5c8a', ink: '#fbf5e6',
    bird: { k: "song", n: "American robin", head: "#3b3b3b", back: "#6b6258", belly: "#d9622b", wing: "#59524a", beak: "#e0a82e" },
    flower: { k: "spray", n: "Apple blossom", petals: 5, c: "#fbe3ea", eye: "#e0a030" },
    capitol: { k: "dome", c: "#f0ece0", n: "State Capitol, white dome" }
  },
  "North Dakota": {
    abbr: 'ND', nick: "Peace Garden State", capital: "Bismarck", year: 1889,
    motto: "Liberty and union, now and forever, one and inseparable", ribbon: '#49ca56',
    frame: '#7a6a1f', ink: '#fbf5e6',
    bird: { k: "song", n: "Western meadowlark", head: "#a58a5e", back: "#9a7d50", belly: "#f4cf2a", wing: "#7d6440", beak: "#6a5a48", brow: 1, vee: 1 },
    flower: { k: "bloom", n: "Wild prairie rose", petals: 5, rings: 1, c: "#ee7fa4", eye: "#f2c81c", leaves: "#3f7a3a" },
    capitol: { k: "tower", c: "#e9e4d6", n: "State Capitol, office tower and no dome" }
  },
  "South Dakota": {
    abbr: 'SD', nick: "Mount Rushmore State", capital: "Pierre", year: 1889,
    motto: "Under God the people rule", ribbon: '#a31f6e',
    frame: '#8c2f16', ink: '#fbf5e6',
    bird: { k: "fowl", n: "Ring-necked pheasant", body: "#b0642a", belly: "#8a4420", tail: "#a5793e", head: "#1f6a4a", ring: 1, face: "#c8102e", long: 1, bars: 1 },
    flower: { k: "cup", n: "Pasque flower", c: "#9a7fc4", c2: "#b9a2da", eye: "#f2c81c" },
    capitol: { k: "dome", c: "#5a5348", n: "State Capitol, dark copper dome" }
  },
  "Nebraska": {
    abbr: 'NE', nick: "Cornhusker State", capital: "Lincoln", year: 1867,
    motto: "Equality before the law", ribbon: '#ead890',
    frame: '#c98a1a', ink: '#1d2a3a',
    bird: { k: "song", n: "Western meadowlark", head: "#a58a5e", back: "#9a7d50", belly: "#f4cf2a", wing: "#7d6440", beak: "#6a5a48", brow: 1, vee: 1 },
    flower: { k: "spike", n: "Goldenrod", c: "#f0b81c", c2: "#f7d04a", plume: 1 },
    capitol: { k: "tower", c: "#d4a72c", n: "State Capitol, tower with a gold dome" }
  },
  "Kansas": {
    abbr: 'KS', nick: "Sunflower State", capital: "Topeka", year: 1861,
    motto: "Ad astra per aspera", ribbon: '#294bd6',
    frame: '#3d6fb3', ink: '#fbf5e6',
    bird: { k: "song", n: "Western meadowlark", head: "#a58a5e", back: "#9a7d50", belly: "#f4cf2a", wing: "#7d6440", beak: "#6a5a48", brow: 1, vee: 1 },
    flower: { k: "daisy", n: "Sunflower" },
    capitol: { k: "dome", c: "#6fa08f", n: "State Capitol, copper dome" }
  },
  "Idaho": {
    abbr: 'ID', nick: "Gem State", capital: "Boise", year: 1890,
    motto: "Esto perpetua", ribbon: '#605439',
    frame: '#7b2f86', ink: '#fbf5e6',
    bird: { k: "song", n: "Mountain bluebird", head: "#5aa9de", back: "#4a9ad4", belly: "#cfe6f3", wing: "#3a80b8", beak: "#2b2b2b" },
    flower: { k: "spray", n: "Syringa (mock orange)", petals: 4, c: "#fffdf6", eye: "#f2c81c" },
    capitol: { k: "dome", c: "#ebe5d6", n: "State Capitol, sandstone dome" }
  },
  "Utah": {
    abbr: 'UT', nick: "Beehive State", capital: "Salt Lake City", year: 1896,
    motto: "Industry", ribbon: '#883a42',
    frame: '#a9501f', ink: '#fbf5e6',
    bird: { k: "gull", n: "California gull" },
    flower: { k: "bloom", n: "Sego lily", petals: 3, rings: 1, c: "#fdf8ee", eye: "#e8b020", spot: "#8a2040" },
    capitol: { k: "dome", c: "#9aa79a", n: "State Capitol, copper dome" }
  },
  "Minnesota": {
    abbr: 'MN', nick: "North Star State", capital: "Saint Paul", year: 1858,
    motto: "L'Étoile du Nord", ribbon: '#90eaea',
    frame: '#12466b', ink: '#fbf5e6',
    bird: { k: "loon", n: "Common loon" },
    flower: { k: "slipper", n: "Pink and white lady's slipper" },
    capitol: { k: "dome", c: "#f6f2ea", n: "State Capitol, white marble dome" }
  },
  "Wyoming": {
    abbr: 'WY', nick: "Equality State", capital: "Cheyenne", year: 1890,
    motto: "Equal rights", ribbon: '#aca0b1',
    frame: '#5b4a2f', ink: '#fbf5e6',
    bird: { k: "song", n: "Western meadowlark", head: "#a58a5e", back: "#9a7d50", belly: "#f4cf2a", wing: "#7d6440", beak: "#6a5a48", brow: 1, vee: 1 },
    flower: { k: "spike", n: "Indian paintbrush", c: "#d8341f", c2: "#f0683a", brush: 1 },
    capitol: { k: "dome", c: "#d4a72c", n: "State Capitol, gold dome" }
  },
  "Oregon": {
    abbr: 'OR', nick: "Beaver State", capital: "Salem", year: 1859,
    motto: "Alis volat propriis", ribbon: '#103710',
    frame: '#2e6b4f', ink: '#fbf5e6',
    bird: { k: "song", n: "Western meadowlark", head: "#a58a5e", back: "#9a7d50", belly: "#f4cf2a", wing: "#7d6440", beak: "#6a5a48", brow: 1, vee: 1 },
    flower: { k: "grape", n: "Oregon grape" },
    capitol: { k: "drum", c: "#d4a72c", n: "State Capitol, tower with a gold statue" }
  },
  "Colorado": {
    abbr: 'CO', nick: "Centennial State", capital: "Denver", year: 1876,
    motto: "Nil sine numine", ribbon: '#6b4979',
    frame: '#3e57a8', ink: '#fbf5e6',
    bird: { k: "song", n: "Lark bunting", head: "#1f1f22", back: "#242428", belly: "#2e2e33", wing: "#17171a", beak: "#a9b4be", patch: 1 },
    flower: { k: "columbine", n: "Colorado blue columbine" },
    capitol: { k: "dome", c: "#d4a72c", n: "State Capitol, gold dome" }
  },
  "Nevada": {
    abbr: 'NV', nick: "Silver State", capital: "Carson City", year: 1864,
    motto: "All for our country", ribbon: '#90ea99',
    frame: '#5f6b78', ink: '#fbf5e6',
    bird: { k: "song", n: "Mountain bluebird", head: "#5aa9de", back: "#4a9ad4", belly: "#cfe6f3", wing: "#3a80b8", beak: "#2b2b2b" },
    flower: { k: "spike", n: "Sagebrush", c: "#c9c46a", c2: "#a8b48a", shrub: 1 },
    capitol: { k: "dome", c: "#c4cbd1", n: "State Capitol, silver dome" }
  },
  "Arizona": {
    abbr: 'AZ', nick: "Grand Canyon State", capital: "Phoenix", year: 1912,
    motto: "Ditat Deus", ribbon: '#d39369',
    frame: '#a8442c', ink: '#fbf5e6',
    bird: { k: "song", n: "Cactus wren", head: "#7a5236", back: "#8f6a48", belly: "#efdcc0", wing: "#6e4c32", beak: "#4a4a4a", brow: 1, cock: 1, spots: 1 },
    flower: { k: "saguaro", n: "Saguaro cactus blossom" },
    capitol: { k: "dome", c: "#b8693a", n: "State Capitol, copper dome" }
  },
  "New Mexico": {
    abbr: 'NM', nick: "Land of Enchantment", capital: "Santa Fe", year: 1912,
    motto: "Crescit eundo", ribbon: '#b6a935',
    frame: '#e3b23c', ink: '#1d2a3a',
    bird: { k: "runner", n: "Greater roadrunner" },
    flower: { k: "spike", n: "Yucca flower", c: "#fbf6e2", c2: "#ece4c0", bells: 1 },
    capitol: { k: "round", c: "#c79a6a", n: "State Capitol, round with no dome" }
  },
  "Montana": {
    abbr: 'MT', nick: "Treasure State", capital: "Helena", year: 1889,
    motto: "Oro y plata", ribbon: '#223d4f',
    frame: '#2b5f86', ink: '#fbf5e6',
    bird: { k: "song", n: "Western meadowlark", head: "#a58a5e", back: "#9a7d50", belly: "#f4cf2a", wing: "#7d6440", beak: "#6a5a48", brow: 1, vee: 1 },
    flower: { k: "bloom", n: "Bitterroot", petals: 13, rings: 1, c: "#ee9fc0", eye: "#f7e6ee", thin: 1, low: 1 },
    capitol: { k: "dome", c: "#b8693a", n: "State Capitol, copper dome" }
  },
  "California": {
    abbr: 'CA', nick: "Golden State", capital: "Sacramento", year: 1850,
    motto: "Eureka", ribbon: '#7fd629',
    frame: '#c79a12', ink: '#1d2a3a',
    bird: { k: "fowl", n: "California quail", body: "#6d7f8e", belly: "#c9b48c", tail: "#5a6876", head: "#2b2b2b", plume: 1, scale: 1 },
    flower: { k: "cup", n: "California poppy", c: "#f08a1c", c2: "#f8a83a", eye: "#d86a10" },
    capitol: { k: "dome", c: "#f6f2ea", n: "State Capitol, white dome" }
  },
  "Texas": {
    abbr: 'TX', nick: "Lone Star State", capital: "Austin", year: 1845,
    motto: "Friendship", ribbon: '#4b29d6',
    frame: '#1c3f7c', ink: '#fbf5e6',
    bird: { k: "song", n: "Northern mockingbird", head: "#9a9da0", back: "#8b8f93", belly: "#ece8e0", wing: "#55595e", beak: "#2b2b2b", bar: 1, long: 1.3 },
    flower: { k: "spike", n: "Bluebonnet", c: "#2f55b8", c2: "#5478d4", tip: "#f6f2ea" },
    capitol: { k: "dome", c: "#c98a72", n: "State Capitol, red granite dome" }
  },
  "Alaska": {
    abbr: 'AK', nick: "Last Frontier", capital: "Juneau", year: 1959,
    motto: "North to the future", ribbon: '#37101c',
    frame: '#0f3a4f', ink: '#fbf5e6',
    bird: { k: "fowl", n: "Willow ptarmigan", body: "#a5592e", belly: "#f6f2ea", tail: "#3a3a3a", head: "#a5592e", face: "#c8102e", feet: 1 },
    flower: { k: "spray", n: "Forget-me-not", petals: 5, c: "#5a9ae0", eye: "#f2c81c" },
    capitol: { k: "block", c: "#d8cdb8", n: "State Capitol, office building with no dome" }
  }
};

// The day each state joined the Union, month/day: when it ratified the
// Constitution for the first 13, its admission for the rest. The year is above.
Game.stateBirthdays = {
  'Delaware': '12/7', 'Pennsylvania': '12/12', 'New Jersey': '12/18', 'Georgia': '1/2', 'Connecticut': '1/9',
  'Massachusetts': '2/6', 'Maryland': '4/28', 'South Carolina': '5/23', 'New Hampshire': '6/21', 'Virginia': '6/25',
  'New York': '7/26', 'North Carolina': '11/21', 'Rhode Island': '5/29', 'Vermont': '3/4', 'Kentucky': '6/1',
  'Tennessee': '6/1', 'Ohio': '3/1', 'Louisiana': '4/30', 'Indiana': '12/11', 'Mississippi': '12/10',
  'Illinois': '12/3', 'Alabama': '12/14', 'Maine': '3/15', 'Missouri': '8/10', 'Arkansas': '6/15',
  'Michigan': '1/26', 'Florida': '3/3', 'Texas': '12/29', 'Iowa': '12/28', 'Wisconsin': '5/29',
  'California': '9/9', 'Minnesota': '5/11', 'Oregon': '2/14', 'Kansas': '1/29', 'West Virginia': '6/20',
  'Nevada': '10/31', 'Nebraska': '3/1', 'Colorado': '8/1', 'North Dakota': '11/2', 'South Dakota': '11/2',
  'Montana': '11/8', 'Washington': '11/11', 'Idaho': '7/3', 'Wyoming': '7/10', 'Utah': '1/4',
  'Oklahoma': '11/16', 'New Mexico': '1/6', 'Arizona': '2/14', 'Alaska': '1/3', 'Hawaii': '8/21'
};

// The day each province and territory joined Canada: [month/day, year]
Game.provinceBirthdays = {
  'Ontario': ['7/1', 1867], 'Quebec': ['7/1', 1867], 'Nova Scotia': ['7/1', 1867], 'New Brunswick': ['7/1', 1867],
  'Manitoba': ['7/15', 1870], 'Northwest Territories': ['7/15', 1870], 'British Columbia': ['7/20', 1871],
  'Prince Edward Island': ['7/1', 1873], 'Yukon': ['6/13', 1898], 'Alberta': ['9/1', 1905], 'Saskatchewan': ['9/1', 1905],
  'Newfoundland and Labrador': ['3/31', 1949], 'Nunavut': ['4/1', 1999]
};
