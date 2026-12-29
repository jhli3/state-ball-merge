// --- Achievements that belong to one theme ---
// Each theme has 20 of its own: these, plus the few in achievements.js. They
// play on what the theme shows for each state: Passport's birds and flowers,
// the plates' slogans and statehood years, the symbols on the ribbons, and the
// places on the patches and postcards. Icons are in art-awards.js.
//
// `together`: all of these on the board at once. `some` and `of`: that many of
// them at once. `total` and `goal`: a running total in this theme. With none of
// those, achievements.js has the rule.
Game.themeAwards = {
  passport: [
    { id: 'mockingbirds', name: 'Mockingbird Lane', how: 'In Passport, have three mockingbird states together.', some: 3, of: ['Tennessee', 'Mississippi', 'Arkansas', 'Florida', 'Texas'] },
    { id: 'meadowlarks', name: 'Dawn Chorus', how: 'In Passport, have three western meadowlark states together.', some: 3, of: ['North Dakota', 'Nebraska', 'Kansas', 'Wyoming', 'Oregon', 'Montana'] },
    { id: 'robins', name: 'Round Robin', how: 'In Passport, have the robins of Connecticut, Wisconsin and Michigan together.', together: ['Connecticut', 'Wisconsin', 'Michigan'] },
    { id: 'chickadees', name: 'Chick-a-Dee-Dee', how: 'In Passport, have the chickadees of Maine and Massachusetts together.', together: ['Maine', 'Massachusetts'] },
    { id: 'bluebirds', name: 'Bluebirds of Happiness', how: 'In Passport, have three bluebird states together.', some: 3, of: ['New York', 'Missouri', 'Idaho', 'Nevada'] },
    { id: 'violets', name: 'Shrinking Violets', how: 'In Passport, have the violets of Rhode Island, New Jersey and Illinois together.', together: ['Rhode Island', 'New Jersey', 'Illinois'] },
    { id: 'roses', name: 'Stop and Smell the Roses', how: 'In Passport, have three states with a rose together.', some: 3, of: ['New York', 'Iowa', 'Georgia', 'Oklahoma', 'North Dakota'] },
    { id: 'magnolias', name: 'Steel Magnolias', how: 'In Passport, have the magnolias of Mississippi and Louisiana together.', together: ['Mississippi', 'Louisiana'] },
    { id: 'dogwoods', name: 'Every Dogwood Has Its Day', how: 'In Passport, have the dogwoods of Virginia and North Carolina together.', together: ['Virginia', 'North Carolina'] },
    { id: 'poultry', name: 'Which Came First?', how: 'In Passport, have the chickens of Rhode Island and Delaware together.', together: ['Rhode Island', 'Delaware'] },
    { id: 'roadrunner', name: 'Beep Beep', how: "In Passport, get New Mexico's roadrunner onto the board.", together: ['New Mexico'] },
    { id: 'apples', name: 'Apple of My Eye', how: 'In Passport, have the apple blossoms of Arkansas and Michigan together.', together: ['Arkansas', 'Michigan'] },
    { id: 'goldfinches', name: 'Stay Gold', how: 'In Passport, have the goldfinches of New Jersey, Iowa and Washington together.', together: ['New Jersey', 'Iowa', 'Washington'] },
    { id: 'loon', name: 'Loony Tune', how: "In Passport, get Minnesota's loon onto the board.", together: ['Minnesota'] },
    { id: 'declare', name: 'Nothing to Declare', how: 'Clear pieces off the board in Passport.' },
    { id: 'visa', name: 'Overstayed Your Visa', how: 'Keep one round of Passport going for 20 minutes.' },
    { id: 'passport-500', name: 'Frequent Stamper', how: 'Drop 500 stamps in Passport.', total: 'drops', goal: 500 }
  ],
  plate: [
    { id: 'potato-plate', name: 'Famous Potatoes', how: "In License plates, get Idaho's plate onto the board.", together: ['Idaho'] },
    { id: 'motorcade', name: 'Presidential Motorcade', how: 'In License plates, have Lincoln and Mount Rushmore together: Illinois and South Dakota.', together: ['Illinois', 'South Dakota'] },
    { id: 'star-plates', name: 'Star Treatment', how: 'In License plates, have three plates with stars on them together.', some: 3, of: ['Louisiana', 'Oklahoma', 'Texas', 'Tennessee', 'Kansas'] },
    { id: 'i-95', name: 'Stuck on I-95', how: 'In License plates, have five states on Interstate 95 together.', some: 5, of: ['Maine', 'New Hampshire', 'Massachusetts', 'Rhode Island', 'Connecticut', 'New York', 'New Jersey', 'Pennsylvania', 'Delaware', 'Maryland', 'Virginia', 'North Carolina', 'South Carolina', 'Georgia', 'Florida'] },
    { id: 'i-90', name: 'End to End', how: 'In License plates, have Washington and Massachusetts, the two ends of I-90, together.', together: ['Washington', 'Massachusetts'] },
    { id: 'turnpikes', name: 'Exact Change', how: 'In License plates, have New Jersey and Pennsylvania and their turnpikes together.', together: ['New Jersey', 'Pennsylvania'] },
    { id: 'lead-foot', name: 'Lead Foot', how: 'In License plates, have Montana and Texas and their long, fast roads together.', together: ['Montana', 'Texas'] },
    { id: 'snowbirds', name: 'Snowbirds', how: 'In License plates, have New York and Florida together.', together: ['New York', 'Florida'] },
    { id: 'mountain-plates', name: 'Mountain Pass', how: 'In License plates, have three plates with mountains on them together.', some: 3, of: ['Colorado', 'Idaho', 'Nevada', 'Washington'] },
    { id: 'class-1889', name: 'Class of 1889', how: 'In License plates, have three of the four states from 1889 together.', some: 3, of: ['North Dakota', 'South Dakota', 'Montana', 'Washington'] },
    { id: 'class-1787', name: 'Early Registration', how: 'In License plates, have the first three states, all from 1787, together.', together: ['Delaware', 'Pennsylvania', 'New Jersey'] },
    { id: 'class-1912', name: 'Twin Registration', how: 'In License plates, have New Mexico and Arizona, both from 1912, together.', together: ['New Mexico', 'Arizona'] },
    { id: 'fruit-stand', name: 'Fruit Stand', how: "In License plates, have Florida's oranges and Georgia's peach together.", together: ['Florida', 'Georgia'] },
    { id: 'fender', name: 'Fender Bender', how: 'In License plates, make four merges in a row, a second or less apart.' },
    { id: 'dmv', name: 'Now Serving Number 99', how: 'In License plates, wait a full minute between drops.' },
    { id: 'revoked', name: 'License Revoked', how: 'Clear plates off the board in License plates.' },
    { id: 'plate-500', name: 'High Mileage', how: 'Drop 500 plates in License plates.', total: 'drops', goal: 500 }
  ],
  ribbon: [
    { id: 'plows', name: 'Plow Through', how: 'In Fair ribbons, have the plows of New Jersey and Pennsylvania together.', together: ['New Jersey', 'Pennsylvania'] },
    { id: 'eagles', name: 'Eagle Eyes', how: 'In Fair ribbons, have two of the three states with an eagle together.', some: 2, of: ['Mississippi', 'Illinois', 'New Mexico'] },
    { id: 'elks', name: 'Elks Lodge', how: 'In Fair ribbons, have the elk of Michigan and Idaho together.', together: ['Michigan', 'Idaho'] },
    { id: 'star-ribbons', name: 'All-Star Lineup', how: 'In Fair ribbons, have three ribbons with a star together.', some: 3, of: ['Massachusetts', 'Maine', 'Oklahoma', 'Kansas', 'Texas'] },
    { id: 'wheat', name: 'Amber Waves', how: 'In Fair ribbons, have the wheat of Delaware, Ohio and North Dakota together.', together: ['Delaware', 'Ohio', 'North Dakota'] },
    { id: 'miners', name: 'Dig In', how: "In Fair ribbons, have Nevada's ore cart and Arizona's pick and shovel together.", together: ['Nevada', 'Arizona'] },
    { id: 'palms', name: 'Palm Reader', how: 'In Fair ribbons, have the palms of South Carolina and Florida together.', together: ['South Carolina', 'Florida'] },
    { id: 'ships', name: 'Shipshape', how: "In Fair ribbons, have Rhode Island's anchor and New Hampshire's ship together.", together: ['Rhode Island', 'New Hampshire'] },
    { id: 'beehive', name: 'Spelling Bee', how: "In Fair ribbons, get Utah's beehive onto the board.", together: ['Utah'] },
    { id: 'petting-zoo', name: 'Not a Petting Zoo', how: 'In Fair ribbons, have the animals of Indiana, Wisconsin and Missouri together.', together: ['Indiana', 'Wisconsin', 'Missouri'] },
    { id: 'swords', name: 'Check Your Weapons', how: "In Fair ribbons, have Virginia's spears and Arkansas's sword together.", together: ['Virginia', 'Arkansas'] },
    { id: 'suns', name: 'Rise and Shine', how: 'In Fair ribbons, have the suns of Hawaii and New York together.', together: ['Hawaii', 'New York'] },
    { id: 'champion', name: 'Grand Champion', how: 'Reach the top of a ladder in Fair ribbons.' },
    { id: 'runner-up', name: 'First Runner-Up', how: 'In Fair ribbons, lose a round one merge away from the top.' },
    { id: 'disqualified', name: 'Disqualified', how: 'Clear ribbons off the board in Fair ribbons.' },
    { id: 'show-off', name: 'Showing Off', how: 'In Fair ribbons, make five merges in a row, a second or less apart.' },
    { id: 'ribbon-500', name: 'Running Out of Wall', how: 'Make 500 merges in Fair ribbons.', total: 'merges', goal: 500 }
  ],
  patch: [
    { id: 'patch-lights', name: 'Leave a Light On', how: 'In Park patches, have the lighthouses of Maine and North Carolina together.', together: ['Maine', 'North Carolina'] },
    { id: 'waterfalls', name: 'Chasing Waterfalls', how: 'In Park patches, have the waterfalls of Ohio and New York together.', together: ['Ohio', 'New York'] },
    { id: 'canoes', name: 'Up the Creek', how: 'In Park patches, have the canoes of Arkansas and Minnesota together.', together: ['Arkansas', 'Minnesota'] },
    { id: 'desert', name: 'Drink More Water', how: 'In Park patches, have three desert states together.', some: 3, of: ['Arizona', 'Nevada', 'New Mexico', 'Utah'] },
    { id: 'peaks', name: 'Peak Performance', how: 'In Park patches, have the peaks of Washington, Alaska and Colorado together.', together: ['Washington', 'Alaska', 'Colorado'] },
    { id: 'swamps', name: 'Swamp Things', how: 'In Park patches, have the swamps of Louisiana, Florida and Georgia together.', together: ['Louisiana', 'Florida', 'Georgia'] },
    { id: 'caves', name: 'Mind Your Head', how: 'In Park patches, have the caves of Kentucky and Wisconsin together.', together: ['Kentucky', 'Wisconsin'] },
    { id: 'whale', name: 'Thar She Blows', how: "In Park patches, get Massachusetts's whale onto the board.", together: ['Massachusetts'] },
    { id: 'wildlife', name: 'Do Not Feed the Wildlife', how: "In Park patches, have Florida's alligator and Oklahoma's bison together.", together: ['Florida', 'Oklahoma'] },
    { id: 'dunes', name: 'Sand in Everything', how: 'In Park patches, have the dunes of Delaware, Indiana and New Mexico together.', together: ['Delaware', 'Indiana', 'New Mexico'] },
    { id: 'arches', name: 'Arch Rivals', how: 'In Park patches, have the arches of Utah, Virginia and Missouri together.', together: ['Utah', 'Virginia', 'Missouri'] },
    { id: 'park-pass', name: 'Annual Park Pass', how: 'In Park patches, have five states whose patch shows a national park together.', some: 5, of: ['Kentucky', 'Tennessee', 'Florida', 'North Dakota', 'South Dakota', 'Wyoming', 'Utah', 'Oregon', 'Arizona', 'New Mexico', 'Montana', 'California', 'Texas', 'Washington', 'Alaska'] },
    { id: 'smokies', name: "Where There's Smoke", how: 'In Park patches, get the Great Smoky Mountains of Tennessee onto the board.', together: ['Tennessee'] },
    { id: 'bigfoot', name: 'Bigfoot Sighting', how: 'In Park patches, have Washington and Oregon together. Did you see that?', together: ['Washington', 'Oregon'] },
    { id: 'campfire', name: 'Campfire Stories', how: 'Drop a patch in Park patches after eight at night.' },
    { id: 'bear-tent', name: 'Bear in the Tent', how: 'In Park patches, shake the board five times in one round.' },
    { id: 'patch-500', name: 'Thru-Hiker', how: 'Drop 500 patches in Park patches.', total: 'drops', goal: 500 }
  ],
  postcard: [
    { id: 'card-lights', name: 'Lighthouse Keeper', how: 'In Stamp postcards, have three lighthouse postcards together.', some: 3, of: ['Maine', 'Wisconsin', 'Florida', 'Michigan'] },
    { id: 'bridges', name: 'A Bridge Too Far', how: 'In Stamp postcards, have three bridge postcards together.', some: 3, of: ['Rhode Island', 'Vermont', 'West Virginia', 'Ohio', 'New York', 'Minnesota', 'California'] },
    { id: 'chapels', name: 'Sunday Best', how: "In Stamp postcards, have Louisiana's cathedral and Arkansas's chapel together.", together: ['Louisiana', 'Arkansas'] },
    { id: 'roadside', name: 'Roadside Attractions', how: 'In Stamp postcards, have the oddities of Nebraska and both Dakotas together.', together: ['North Dakota', 'South Dakota', 'Nebraska'] },
    { id: 'derby', name: 'Hold Your Horses', how: "In Stamp postcards, get Kentucky's Churchill Downs onto the board.", together: ['Kentucky'] },
    { id: 'space-race', name: 'Space Race', how: "In Stamp postcards, have Alabama's rocket and Washington's Space Needle together.", together: ['Alabama', 'Washington'] },
    { id: 'water-feature', name: 'Water Features', how: "In Stamp postcards, have Georgia's fountain, Idaho's falls and Nevada's dam together.", together: ['Georgia', 'Idaho', 'Nevada'] },
    { id: 'all-aboard', name: 'All Aboard', how: 'In Stamp postcards, have two of the three railroad postcards together.', some: 2, of: ['New Hampshire', 'Utah', 'Missouri'] },
    { id: 'gothic', name: 'Hold the Pitchfork', how: "In Stamp postcards, get Iowa's American Gothic house onto the board.", together: ['Iowa'] },
    { id: 'alamo', name: 'Remember the Alamo', how: "In Stamp postcards, get Texas's Alamo onto the board.", together: ['Texas'] },
    { id: 'field-trip', name: 'Class Field Trip', how: 'In Stamp postcards, have Philadelphia and Boston: Pennsylvania and Massachusetts.', together: ['Pennsylvania', 'Massachusetts'] },
    { id: 'up-and-away', name: 'Up, Up and Away', how: "In Stamp postcards, have New Mexico's balloons and North Carolina's flyers.", together: ['New Mexico', 'North Carolina'] },
    { id: 'columns', name: 'Wrong Athens', how: 'In Stamp postcards, have the Greek columns of Tennessee and Mississippi together.', together: ['Tennessee', 'Mississippi'] },
    { id: 'elevator', name: 'Elevator Pitch', how: 'In Stamp postcards, have the Willis Tower and Space Needle: Illinois and Washington.', together: ['Illinois', 'Washington'] },
    { id: 'express-mail', name: 'Express Mail', how: 'In Stamp postcards, merge a piece within half a second of letting it go.' },
    { id: 'junk-mail', name: 'Junk Mail', how: 'In Stamp postcards, clear the smallest pieces.' },
    { id: 'postcard-500', name: 'Out of Stamps', how: 'Drop 500 postcards in Stamp postcards.', total: 'drops', goal: 500 }
  ],
  flags: [
    { id: 'bear-flag', name: 'Bear With Me', how: "In Flag marbles, get California's bear onto the board.", together: ['California'] },
    { id: 'union-jack', name: 'Mind the Gap', how: "In Flag marbles, get Hawaii's Union Jack onto the board.", together: ['Hawaii'] },
    { id: 'bird-flags', name: 'For the Birds', how: 'In Flag marbles, have the bird flags of Louisiana, Iowa and Illinois together.', together: ['Louisiana', 'Iowa', 'Illinois'] },
    { id: 'star-map', name: 'Star Map', how: 'In Flag marbles, have the starry flags of Alaska, Indiana and Tennessee together.', together: ['Alaska', 'Indiana', 'Tennessee'] },
    { id: 'saltires', name: 'X Marks the Spot', how: 'In Flag marbles, have the red crosses of Alabama and Florida together.', together: ['Alabama', 'Florida'] },
    { id: 'checkered', name: 'Checkered Past', how: "In Flag marbles, get Maryland's flag onto the board.", together: ['Maryland'] },
    { id: 'pennant', name: 'Odd One Out', how: "In Flag marbles, get Ohio, the only flag that isn't a rectangle, onto the board.", together: ['Ohio'] },
    { id: 'flags-500', name: 'Bag of Marbles', how: 'Drop 500 pieces in Flag marbles.', total: 'drops', goal: 500 }
  ]
};
