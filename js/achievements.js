// --- Achievements: small surprises that turn up while playing ---
// The game never says what's left to find: only earned ones are listed, and
// nothing shows how many there are. Other files report what happened with
// note(event, detail); every rule for what counts lives here.
Game.achievements = (function() {
  const EARNED_KEY = 'sbm-app-achievements';
  const TALLY_KEY = 'sbm-app-tally';
  const { COUNTRIES } = Game.config;
  const { read, write } = Game.setup;

  // Each one's icon is in art-awards.js, under the same id.
  // `together`: earned when all of these are on the board at once.
  // `in`: only counts in this theme.
  // `how` is only shown once the achievement is earned.
  const LIST = [
    { id: 'first-merge', name: 'It Takes Two', how: 'Merge your first pair.' },
    { id: 'chain-4', name: 'Domino Effect', how: 'Set off four merges in a row, each within a second of the last.' },
    { id: 'chain-7', name: 'Interstate Pileup', how: 'Set off seven merges in a row, each within a second of the last.' },
    { id: 'last-one', name: 'Table for One', how: 'Merge down to a single piece after ten or more drops.' },
    { id: 'long-wait', name: 'Long Engagement', how: 'Merge a piece that waited two minutes for its match.' },
    { id: 'instant', name: 'Speed Dating', how: 'Merge a piece within half a second of letting it go.' },
    { id: 'close-shave', name: 'Close Shave', how: 'Merge a pair that was poking over the line.' },
    { id: 'shaken', name: 'Happy Accident', how: 'Get a merge out of a shake.' },
    { id: 'top', name: 'Top of the Ladder', how: 'Reach the biggest piece on a ladder.' },
    { id: 'top-still', name: 'Steady Hands', how: 'Reach the top of a ladder of 11 or more without a single shake.' },
    { id: 'top-fast', name: 'Express Lane', how: 'Reach the top of a ladder in under a minute.' },
    { id: 'mega', name: 'Bigger Than Big', how: 'Merge two of the biggest piece.' },
    { id: 'same-spot', name: 'One-Track Mind', how: 'Drop ten pieces in a row in the same spot.' },
    { id: 'coast', name: 'Coast to Coast', how: 'Drop against one wall, then straight away against the other.' },
    { id: 'crowd', name: 'Standing Room Only', how: 'Have 40 pieces on the board at once.' },
    { id: 'patience', name: 'Fashionably Late', how: 'Wait a full minute between drops.' },
    { id: 'shakes', name: 'Shaken, Not Stirred', how: 'Shake the board ten times in one round.' },
    { id: 'sweep', name: 'Spring Cleaning', how: 'Clear eight or more pieces in one go.' },
    { id: 'thousand', name: 'Nice Round Number', how: 'Land on a score that is an exact thousand.' },
    { id: 'lose-fast', name: 'Well, That Was Quick', how: 'Lose a round in under a minute and a half.' },
    { id: 'lose-close', name: 'So Close', how: 'Lose a round one merge away from the top.' },
    { id: 'again', name: 'Back on the Horse', how: 'Start again within three seconds of losing.' },
    { id: 'four-corners', name: 'Four Corners', how: 'Have Utah, Colorado, Arizona and New Mexico on the board together.', together: ['Utah', 'Colorado', 'Arizona', 'New Mexico'] },
    { id: 'dakotas', name: 'Dakota Reunion', how: 'Have both Dakotas on the board together.', together: ['North Dakota', 'South Dakota'] },
    { id: 'carolinas', name: 'Carolina Duet', how: 'Have both Carolinas on the board together.', together: ['North Carolina', 'South Carolina'] },
    { id: 'brand-new', name: 'Brand New', how: 'Have New Hampshire, New Jersey, New York and New Mexico on the board together.', together: ['New Hampshire', 'New Jersey', 'New York', 'New Mexico'] },
    { id: 'new-england', name: 'Town Meeting', how: 'Have all six New England states on the board together.', together: ['Rhode Island', 'Connecticut', 'New Hampshire', 'Vermont', 'Massachusetts', 'Maine'] },
    { id: 'hawaii', name: 'Aloha', how: 'Get Hawaii onto the board.', together: ['Hawaii'] },
    { id: 'texas', name: 'Yeehaw', how: 'Get Texas onto the board.', together: ['Texas'] },
    // From The Scrambled States of America, by Laurie Keller
    { id: 'love', name: 'Love at First Sight', how: 'Have Nevada and Mississippi on the board together.', together: ['Nevada', 'Mississippi'] },
    { id: 'naughty', name: 'The Naughty States', how: 'Have California, Rhode Island and Alabama on the board together.', together: ['California', 'Rhode Island', 'Alabama'] },
    { id: 'swap', name: 'Trading Places', how: 'Have Kansas and Hawaii on the board together.', together: ['Kansas', 'Hawaii'] },
    { id: 'scrambled', name: 'Scrambled States', how: 'Shake the board with ten different states on it.' },
    { id: 'birthday-guest', name: 'Guest of Honor', how: 'Have a state or province on the board on its own birthday.' },
    { id: 'birthday-all', name: 'Cake for Fifty', how: "Play on every state's birthday." },
    { id: 'jealous', name: 'Rhode Island Is Jealous', how: 'Have Rhode Island and Alaska on the board together.', together: ['Rhode Island', 'Alaska'] },
    { id: 'alabama-5', name: 'Alabama Is Annoyed', how: 'Clear Alabama 5 times. It noticed.', total: 'alabama', goal: 5 },
    { id: 'alabama-10', name: 'Alabama Is Really Annoyed', how: 'Clear Alabama 10 times. Stop that.', total: 'alabama', goal: 10 },
    { id: 'alabama-20', name: 'ALABAMA IS FURIOUS', how: "Clear Alabama 20 times. Now you've done it.", total: 'alabama', goal: 20 },
    { id: 'alabama-50', name: 'Alabama Will Never Forgive You', how: 'Clear Alabama 50 times. And they call it the naughty one.', total: 'alabama', goal: 50 },
    { id: 'jealous-10', name: 'Rhode Island Has Had Enough', how: 'Make Rhode Island jealous of Alaska 10 times.', total: 'jealous', goal: 10 },
    { id: 'alabama-wins', name: 'Alabama Gets Even', how: 'Lose a round with Alabama on the board.' },
    { id: 'alabama-sorry', name: 'Alabama Said Sorry', how: 'After clearing it 50 times, lose a round without clearing Alabama once.' },
    { id: 'twins-day', name: 'Happy Birthday to Both of You', how: 'Play on May 30, a birthday for two.' },
    { id: 'twins-texas', name: 'Player Two', how: 'Have two Texases on the board at once. Twins!' },
    { id: 'the-game', name: 'The Game', how: 'Have Ohio and Michigan on the board together. Keep them apart.', together: ['Ohio', 'Michigan'] },
    { id: 'neighbors', name: 'Know Your Neighbors', how: 'Have Tennessee and all eight states that touch it on the board together.', together: ['Tennessee', 'Kentucky', 'Virginia', 'North Carolina', 'Georgia', 'Alabama', 'Mississippi', 'Arkansas', 'Missouri'] },
    { id: 'only-child', name: 'Only Child', how: 'Have Maine and New Hampshire, the only state it touches, on the board together.', together: ['Maine', 'New Hampshire'] },
    { id: 'spelling', name: 'Spelling Test', how: 'Have Mississippi, Massachusetts and Connecticut on the board together.', together: ['Mississippi', 'Massachusetts', 'Connecticut'] },
    { id: 'directions', name: 'Directionally Challenged', how: 'Have a North, a South, a West and a New state on the board together.' },
    { id: 'palindrome', name: 'Mirror, Mirror', how: 'Land on a score like 12,210: drop the last zero and it reads the same backwards.' },
    { id: 'hot-streak', name: 'Hot Streak', how: 'Beat your own top score three rounds in a row.', total: 'records', goal: 3 },
    { id: 'hands-off', name: 'Hands Off', how: 'Drop 50 pieces in a round without shaking or clearing.' },
    { id: 'by-a-thread', name: 'By a Thread', how: 'Have pieces settle over the line, then get them all back under it.' },
    { id: 'beginners-luck', name: "Beginner's Luck", how: 'Merge the very first two pieces of a round.' },
    { id: 'canada-day', name: 'Oh, Canada', how: 'Drop a piece on Canada Day, July 1.' },
    { id: 'groundhog', name: 'Six More Weeks', how: 'Have Pennsylvania on the board on Groundhog Day, February 2.' },
    { id: 'mardi-gras', name: 'King Cake', how: 'Have Louisiana on the board on Mardi Gras.' },
    { id: 'leap-day', name: 'See You in Four Years', how: 'Drop a piece on Leap Day, February 29.' },
    { id: 'thanksgiving', name: 'Second Helping', how: 'Drop a piece on Thanksgiving.' },
    { id: 'streak-3', name: 'Making It a Habit', how: 'Play three days in a row.', streak: 3 },
    { id: 'streak-7', name: 'Every Day This Week', how: 'Play seven days in a row.', streak: 7 },
    { id: 'streak-30', name: 'Not Missing a Day', how: 'Play 30 days in a row.', streak: 30 },
    { id: 'disney', name: 'Two Magic Kingdoms', how: 'Have California and Florida, homes of the Disney parks, on the board together.', together: ['California', 'Florida'] },
    { id: 'found-10', name: 'Getting Around', how: 'Find ten places in one theme.' },
    { id: 'found-us', name: 'Fifty for Fifty', how: 'Find every U.S. state in one theme.', all: 'us' },
    { id: 'found-mix', name: 'E Pluribus Unum', how: 'Find all 50 states, in any mix of themes.' },
    { id: 'us-passport', name: 'Well Traveled', how: 'Find all 50 states in Passport.', all: 'us', in: 'passport' },
    { id: 'us-plate', name: 'License to Roam', how: 'Find all 50 states in License plates.', all: 'us', in: 'plate' },
    { id: 'us-ribbon', name: 'Best in Show', how: 'Find all 50 states in Fair ribbons.', all: 'us', in: 'ribbon' },
    { id: 'us-patch', name: 'Junior Ranger', how: 'Find all 50 states in Park patches.', all: 'us', in: 'patch' },
    { id: 'us-postcard', name: 'Wish You Were Here', how: 'Find all 50 states in Stamp postcards.', all: 'us', in: 'postcard' },
    { id: 'us-flags', name: 'Flag Day', how: 'Find all 50 states in Flag marbles.', all: 'us', in: 'flags' },
    { id: 'found-canada', name: 'Sea to Sea', how: 'Find every Canadian province and territory in one theme.', all: 'canada' },
    { id: 'found-mexico', name: 'De Norte a Sur', how: 'Find every Mexican state in one theme.', all: 'mexico' },
    { id: 'countries', name: 'Border Hopper', how: 'Play in the U.S., Canada and Mexico.' },
    { id: 'modes', name: 'Tried Everything Once', how: 'Play every mode.' },
    { id: 'looks', name: 'Dress-Up Box', how: 'Drop a piece in every theme.' },
    { id: 'indecisive', name: 'Nothing to Wear', how: 'Change themes six times in ten seconds.' },
    { id: 'clones', name: 'Seeing Double', how: 'Have Chaos copy ten pieces in one round.' },
    { id: 'vanished', name: 'Now You See It', how: 'Lose your biggest piece to Chaos.' },
    { id: 'night', name: 'Night Owl', how: 'Drop a piece between midnight and four in the morning.' },
    { id: 'cards', name: 'Fun at Parties', how: 'Read ten different fact cards.' },
    { id: 'browse', name: 'Window Shopper', how: 'Flip through every theme in the Collection.' },
    { id: 'credits', name: 'Stayed for the Credits', how: 'Give the credits a proper read.' },

    // Milestones: earned when the running total named by `total` gets to `goal`
    { id: 'rounds-10', name: 'Warming Up', how: 'Play 10 rounds.', total: 'rounds', goal: 10 },
    { id: 'rounds-20', name: 'Regular Customer', how: 'Play 20 rounds.', total: 'rounds', goal: 20 },
    { id: 'rounds-50', name: 'Part of the Furniture', how: 'Play 50 rounds.', total: 'rounds', goal: 50 },
    { id: 'rounds-100', name: 'Centurion', how: 'Play 100 rounds.', total: 'rounds', goal: 100 },
    { id: 'rounds-250', name: 'Send Help', how: 'Play 250 rounds.', total: 'rounds', goal: 250 },
    { id: 'drops-100', name: 'Butterfingers', how: 'Drop 100 pieces in all.', total: 'drops', goal: 100 },
    { id: 'drops-1000', name: 'Frequent Flyer', how: 'Drop 1,000 pieces in all.', total: 'drops', goal: 1000 },
    { id: 'drops-5000', name: 'Gravity Still Works', how: 'Drop 5,000 pieces in all.', total: 'drops', goal: 5000 },
    { id: 'drops-10000', name: 'Raining States', how: 'Drop 10,000 pieces in all.', total: 'drops', goal: 10000 },
    { id: 'merges-100', name: 'Better Together', how: 'Make 100 merges in all.', total: 'merges', goal: 100 },
    { id: 'merges-500', name: 'Matchmaker', how: 'Make 500 merges in all.', total: 'merges', goal: 500 },
    { id: 'merges-1000', name: 'Merger Mogul', how: 'Make 1,000 merges in all.', total: 'merges', goal: 1000 },
    { id: 'merges-5000', name: 'Urban Sprawl', how: 'Make 5,000 merges in all.', total: 'merges', goal: 5000 },
    { id: 'shakes-100', name: 'Tremors', how: 'Shake the board 100 times in all.', total: 'shakes', goal: 100 },
    { id: 'losses-1', name: 'You Win Some', how: 'Lose a round.', total: 'losses', goal: 1 },
    { id: 'losses-10', name: 'You Lose Some', how: 'Lose ten rounds.', total: 'losses', goal: 10 },
    { id: 'losses-50', name: 'Good Sport', how: 'Lose 50 rounds and keep coming back.', total: 'losses', goal: 50 },
    { id: 'points-million', name: 'Millionaire', how: 'Score a million points in all.', total: 'points', goal: 1000000 },
    { id: 'days-7', name: 'Week Well Spent', how: 'Play on seven different days.', total: 'days', goal: 7 },
    { id: 'days-30', name: 'Permanent Resident', how: 'Play on 30 different days.', total: 'days', goal: 30 },
    { id: 'score-1000', name: 'Pocket Change', how: 'Score 1,000 in one round.', score: 1000 },
    { id: 'score-10000', name: 'Five Figures', how: 'Score 10,000 in one round.', score: 10000 },
    { id: 'score-25000', name: 'High Roller', how: 'Score 25,000 in one round.', score: 25000 },
    { id: 'score-50000', name: 'Fifty Grand', how: 'Score 50,000 in one round.', score: 50000 },
    { id: 'score-100000', name: 'Six Figures', how: 'Score 100,000 in one round.', score: 100000 },
    // The top of a ladder in each mode: `top-` and the mode's id
    { id: 'top-classic', name: 'Old School', how: 'Reach the top of a ladder in Classic.' },
    { id: 'top-bouncy', name: 'Boing', how: 'Reach the top of a ladder in Bouncy.' },
    { id: 'top-space', name: 'One Giant Leap', how: 'Reach the top of a ladder in Space.' },
    { id: 'top-chaos', name: 'Order From Chaos', how: 'Reach the top of a ladder in Chaos.' },
    { id: 'top-particle', name: 'Good Chemistry', how: 'Reach the top of a ladder in Particle.' },
    { id: 'top-orbit', name: 'Full Circle', how: 'Reach the top of a ladder in Orbit.' },
    { id: 'top-poles', name: 'Opposites Attract', how: 'Reach the top of a ladder in Poles.' },
    // During a round
    { id: 'crowd-75', name: 'Fire Hazard', how: 'Have 75 pieces on the board at once.' },
    { id: 'copycats', name: 'Copycats', how: 'Have five of the same state on the board at once.' },
    { id: 'straight', name: 'Straight Flush', how: 'Have the first eight pieces of a ladder on the board at once.' },
    { id: 'spotless', name: 'Clean Slate', how: 'Clear the last piece off the board after ten or more drops.' },
    { id: 'rain', name: 'Make It Rain', how: 'Drop 25 pieces in ten seconds.' },
    { id: 'long-10', name: 'Lost Track of Time', how: 'Keep one round going for ten minutes.' },
    { id: 'long-30', name: 'Pack a Lunch', how: 'Keep one round going for half an hour.' },
    { id: 'drops-in-200', name: 'In for the Long Haul', how: 'Drop 200 pieces in one round.' },
    { id: 'drops-in-500', name: 'No Off Switch', how: 'Drop 500 pieces in one round.' },
    { id: 'merges-in-100', name: 'Assembly Line', how: 'Make 100 merges in one round.' },
    { id: 'restless', name: 'Commitment Issues', how: 'Start five rounds within a minute.' },
    { id: 'lose-low', name: 'Participation Trophy', how: 'Lose a round with under 1,000 points.' },
    { id: 'sevens', name: 'Lucky Sevens', how: 'Land on a score of 770 or 7,770.' },
    { id: 'pauses', name: 'Hold That Thought', how: 'Open the menu ten times in one round.' },
    { id: 'kansas-out', name: 'Not in Kansas Anymore', how: 'Clear Kansas off the board.' },
    { id: 'houston', name: 'Houston, We Have a Problem', how: 'Get Texas onto the board in Space.' },
    { id: 'north-pole', name: 'The North Pole', how: 'Get Alaska onto the board in Poles.' },
    { id: 'shapes', name: 'Shape Shifter', how: 'Drop all four shapes of Flag marble.' },
    { id: 'quiet', name: 'Silent Movie', how: 'Drop a piece with the sound off.' },
    { id: 'music', name: 'Mood Music', how: 'Drop a piece with the music on.' },
    { id: 'manual', name: 'Reading the Manual', how: 'Open How to play. Nobody ever does.' },
    // Clearing pieces off the board
    { id: 'clears-1', name: "Don't Sweat the Small Stuff", how: 'Clear the smallest pieces off the board.' },
    { id: 'clears-25', name: 'Tidy Up', how: 'Clear pieces off the board 25 times.', total: 'clears', goal: 25 },
    { id: 'clears-100', name: 'Neat Freak', how: 'Clear pieces off the board 100 times.', total: 'clears', goal: 100 },
    { id: 'cleared-500', name: 'Downsizing', how: 'Clear 500 pieces in all.', total: 'cleared', goal: 500 },
    { id: 'clear-one', name: 'Personal Grudge', how: 'Clear the smallest pieces when there is only one of them.' },
    { id: 'clear-three', name: 'Clean Sweep', how: 'Clear the smallest pieces three times in five seconds.' },
    { id: 'clear-card', name: 'Off the Map', how: 'Clear a state from its fact card.' },
    { id: 'clear-line', name: 'Saved by the Broom', how: 'Clear a piece that was poking over the line.' },
    { id: 'clear-top', name: 'What Have You Done', how: 'Clear the biggest piece on the ladder.' },
    { id: 'top-tidy', name: 'No Help Needed', how: 'Reach the top of a ladder of 11 or more without clearing anything.' },
    // Restarting and resuming
    { id: 'restart', name: 'Do-Over', how: 'Restart a round that was still going.' },
    { id: 'restart-empty', name: 'Nothing to Undo', how: 'Restart before dropping a single piece.' },
    { id: 'restart-ahead', name: 'Are You Sure About That?', how: 'Restart a round with 10,000 points on the board.' },
    { id: 'restarts-50', name: 'Take Fifty', how: 'Restart 50 rounds that were still going.', total: 'restarts', goal: 50 },
    { id: 'resume', name: 'Where Were We?', how: 'Go Home, then resume your round.' },
    { id: 'resume-later', name: 'Unfinished Business', how: 'Resume a round you started on another day.' },
    { id: 'resumes-25', name: 'Just Five More Minutes', how: 'Resume a round 25 times.', total: 'resumes', goal: 25 },
    { id: 'resume-top', name: 'Worth the Wait', how: 'Reach the top of a ladder in a round you left and came back to.' },
    // Classic with each shape of Flag marble: `in-` and `top-` with the shape's id
    { id: 'in-hexagon', name: 'Busy Bee', how: 'Drop 50 hexagons in one round of Classic.' },
    { id: 'in-star', name: 'Seeing Stars', how: 'Drop 50 stars in one round of Classic.' },
    { id: 'in-state', name: 'Jigsaw Puzzle', how: 'Drop 50 state shapes in one round of Classic.' },
    { id: 'top-sphere', name: 'Found Your Marbles', how: 'Reach the top of a ladder in Classic with marbles.' },
    { id: 'top-hexagon', name: 'Hex Appeal', how: 'Reach the top of a ladder in Classic with hexagons.' },
    { id: 'top-star', name: 'Star Quality', how: 'Reach the top of a ladder in Classic with stars.' },
    { id: 'top-state', name: 'State of the Union', how: 'Reach the top of a ladder in Classic with state shapes.' },
    { id: 'top-shapes', name: 'In Great Shape', how: 'Reach the top of a ladder in Classic with all four shapes.' },
    // One set for each theme
    { id: 'red-eye', name: 'Red-Eye Flight', how: 'Drop a stamp in Passport after ten at night.' },
    { id: 'layover', name: 'Layover', how: 'Go Home and come back to a round in Passport.' },
    { id: 'cardinals', name: 'Cardinal Rule', how: 'In Passport, have three states whose bird is the cardinal together.' },
    { id: 'plate-game', name: 'The License Plate Game', how: 'In License plates, have ten different places on the board at once.' },
    { id: 'rush-hour', name: 'Rush Hour', how: 'Have 30 plates on the board at once.' },
    { id: 'there-yet', name: 'Are We There Yet?', how: 'Open the menu five times in one round of License plates.' },
    { id: 'state-fair', name: 'Everything on a Stick', how: 'In Fair ribbons, have state fair giants Iowa, Minnesota and Texas together.', together: ['Iowa', 'Minnesota', 'Texas'], in: 'ribbon' },
    { id: 'three-peat', name: 'Three-Peat', how: 'In Fair ribbons, make three merges in a row, a second or less apart.' },
    { id: 'sore-loser', name: 'Honorable Mention', how: 'Lose a round in Fair ribbons.' },
    { id: 'camper', name: 'Happy Camper', how: 'Drop 100 pieces in one round of Park patches.' },
    { id: 'old-faithful', name: 'Old Faithful', how: 'In Park patches, have Wyoming, Montana and Idaho, home of Yellowstone, together.', together: ['Wyoming', 'Montana', 'Idaho'], in: 'patch' },
    { id: 'no-trace', name: 'Leave No Trace', how: 'Clear the last piece off the board in Park patches.' },
    { id: 'return', name: 'Return to Sender', how: 'Clear a postcard from its fact card.' },
    { id: 'snail-mail', name: 'Snail Mail', how: 'Wait 30 seconds between drops in Stamp postcards.' },
    { id: 'bulk-mail', name: 'Bulk Mail', how: 'Drop 20 postcards in ten seconds.' },
    { id: 'spot', name: 'Spot the Difference', how: 'In Flag marbles, have the blue flags of Maine, New Hampshire and Vermont together.', together: ['Maine', 'New Hampshire', 'Vermont'], in: 'flags' },
    { id: 'lone-star', name: 'Lone Star', how: 'Get Texas onto the board as a star.' },
    { id: 'lost-marbles', name: 'Lost Your Marbles', how: 'Lose a round with marbles.' },
    // Leaving it alone. `idle`: this many minutes without touching anything, on
    // the screen or dialog `where` if given. Earned on the first touch after.
    { id: 'idle-1', name: 'Penny for Your Thoughts', how: 'Leave the game alone for a minute.', idle: 1 },
    { id: 'idle-3', name: 'Anybody Home?', how: 'Leave the game alone for three minutes.', idle: 3 },
    { id: 'idle-5', name: 'Snack Run', how: 'Leave the game alone for five minutes.', idle: 5 },
    { id: 'idle-10', name: 'Screen Saver', how: 'Leave the game alone for ten minutes.', idle: 10 },
    { id: 'idle-30', name: 'Gathering Dust', how: 'Leave the game alone for half an hour.', idle: 30 },
    { id: 'idle-60', name: 'Are You Still Playing?', how: 'Leave the game alone for an hour.', idle: 60 },
    { id: 'idle-180', name: 'Legally Abandoned', how: 'Leave the game alone for three hours.', idle: 180 },
    { id: 'idle-home', name: 'Loitering', how: 'Stand around on Home for two minutes.', idle: 2, where: 'home' },
    { id: 'idle-setup', name: 'Decisions, Decisions', how: 'Stare at Setup for two minutes.', idle: 2, where: 'setup' },
    { id: 'idle-collection', name: 'Museum Nap', how: 'Doze off in the Collection for two minutes.', idle: 2, where: 'collection' },
    { id: 'idle-menu', name: 'Long Pause', how: 'Leave the menu open for five minutes.', idle: 5, where: 'pause-modal' },
    // Everything else there is to press
    { id: 'sound-back', name: 'Is This Thing On?', how: 'Turn the sound off, then back on.' },
    { id: 'dj', name: 'Resident DJ', how: 'Switch the sound or music ten times in 15 seconds.' },
    { id: 'quick-change', name: 'Quick Change', how: 'Drop a piece in all six themes in one round.' },
    { id: 'endless-200', name: 'No End in Sight', how: 'Drop 200 pieces in one Endless round.' },
    { id: 'custom', name: 'Hand-Picked', how: 'Play a ladder you picked yourself.' },
    { id: 'big-screen', name: 'Big Screen Debut', how: 'Drop a piece on the TV-size board.' },
    { id: 'by-pad', name: 'Player One', how: 'Drop a piece with a controller.' },
    { id: 'by-touch', name: 'Hands On', how: 'Drop a piece with a finger.' },
    { id: 'by-key', name: 'Space Bar Hero', how: 'Drop a piece with the keyboard.' },
    { id: 'just-looking', name: 'Just Looking', how: 'Open Setup, then leave without starting.' },
    { id: 'abroad', name: 'Armchair Traveler', how: 'Visit all three countries in the Collection.' },
    { id: 'visits-10', name: 'Admiring Your Work', how: 'Visit your achievements ten times.', total: 'visits', goal: 10 },
    { id: 'record', name: 'New High Score', how: 'Finish a round with a new top score.' },
    { id: 'top-five', name: 'Full House', how: 'Fill up the top scores list.' },
    // By the calendar and the clock
    { id: 'early', name: 'Early Bird', how: 'Drop a piece between five and seven in the morning.' },
    { id: 'lunch', name: 'Working Lunch', how: 'Drop a piece between noon and one.' },
    { id: 'monday', name: 'Case of the Mondays', how: 'Drop a piece on a Monday.' },
    { id: 'pi-day', name: 'Slice of Pi', how: 'Drop a piece on March 14.' },
    { id: 'july-4', name: 'Fireworks', how: 'Drop a piece on the Fourth of July.' },
    { id: 'halloween', name: 'Trick or Treat', how: 'Drop a piece on Halloween.' },
    { id: 'new-year', name: 'Fresh Start', how: "Drop a piece on New Year's Day." },
    { id: 'friday-13', name: 'Unlucky for Some', how: 'Drop a piece on a Friday the 13th.' },
    // Good company
    { id: 'tiny', name: 'Small but Mighty', how: 'Have Rhode Island, Delaware and Connecticut on the board together.', together: ['Rhode Island', 'Delaware', 'Connecticut'] },
    { id: 'alaska', name: 'Alaska or Bust', how: 'Get Alaska onto the board.', together: ['Alaska'] },
    { id: 'shipping', name: 'Plus Shipping', how: 'Have Alaska and Hawaii on the board together.', together: ['Alaska', 'Hawaii'] },
    { id: 'virginias', name: 'Family Reunion', how: 'Have Virginia and West Virginia on the board together.', together: ['Virginia', 'West Virginia'] },
    { id: 'pacific', name: 'Pacific Time', how: 'Have Washington, Oregon and California on the board together.', together: ['Washington', 'Oregon', 'California'] },
    { id: 'lakes', name: 'Lake Effect', how: 'Have Michigan, Wisconsin and Minnesota on the board together.', together: ['Michigan', 'Wisconsin', 'Minnesota'] },
    { id: 'square', name: 'Square Dance', how: 'Have Colorado and Wyoming, the two boxiest states, on the board together.', together: ['Colorado', 'Wyoming'] },
    { id: 'surf-turf', name: 'Surf and Turf', how: 'Have Maine lobster and Nebraska beef on the board together.', together: ['Maine', 'Nebraska'] },
    { id: 'potatoes', name: 'Steak and Potatoes', how: 'Have Texas and Idaho on the board together.', together: ['Texas', 'Idaho'] },
    { id: 'cheese', name: 'Cheese Board', how: 'Have Wisconsin and Vermont on the board together.', together: ['Wisconsin', 'Vermont'] },
    { id: 'peaches', name: 'Peach Fight', how: 'Have Georgia and South Carolina on the board together.', together: ['Georgia', 'South Carolina'] },
    { id: 'barbecue', name: 'Barbecue Argument', how: 'Have Texas, Tennessee, Missouri and North Carolina on the board together.', together: ['Texas', 'Tennessee', 'Missouri', 'North Carolina'] },
    { id: 'casino', name: 'The House Always Wins', how: 'Have Nevada and New Jersey on the board together.', together: ['Nevada', 'New Jersey'] },
    { id: 'speed', name: 'Need for Speed', how: 'Have Kentucky and Indiana, for the Derby and the 500, on the board together.', together: ['Kentucky', 'Indiana'] },
    { id: 'flight', name: 'First in Flight Fight', how: 'Have Ohio and North Carolina, who both claim the Wright brothers, on the board together.', together: ['Ohio', 'North Carolina'] },
    { id: 'long-walk', name: 'A Very Long Walk', how: 'Have Georgia and Maine, the two ends of the Appalachian Trail, on the board together.', together: ['Georgia', 'Maine'] },
    { id: 'four-i', name: 'I, I, I, I', how: 'Have Idaho, Illinois, Indiana and Iowa on the board together.', together: ['Idaho', 'Illinois', 'Indiana', 'Iowa'] },
    { id: 'eight-m', name: 'Mmmmmmmm', how: 'Have all eight M states on the board together.', together: ['Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana'] },
    { id: 'route-66', name: 'Get Your Kicks', how: 'Have all eight Route 66 states on the board together.', together: ['Illinois', 'Missouri', 'Kansas', 'Oklahoma', 'Texas', 'New Mexico', 'Arizona', 'California'] },
    { id: 'thirteen', name: 'The Original Thirteen', how: 'Have all thirteen original colonies on the board together.', together: ['New Hampshire', 'Massachusetts', 'Rhode Island', 'Connecticut', 'New York', 'New Jersey', 'Pennsylvania', 'Delaware', 'Maryland', 'Virginia', 'North Carolina', 'South Carolina', 'Georgia'] },
    { id: 'nunavut', name: 'True North', how: 'Get Nunavut onto the board.', together: ['Nunavut'] },
    { id: 'maritimes', name: 'Kitchen Party', how: 'Have the three Maritime provinces on the board together.', together: ['Prince Edward Island', 'Nova Scotia', 'New Brunswick'] },
    { id: 'prairies', name: 'Flat Out', how: 'Have Alberta, Saskatchewan and Manitoba on the board together.', together: ['Alberta', 'Saskatchewan', 'Manitoba'] },
    { id: 'territories', name: 'Bring a Coat', how: 'Have all three Canadian territories on the board together.', together: ['Yukon', 'Northwest Territories', 'Nunavut'] },
    { id: 'chihuahua', name: 'Small Dog, Big State', how: 'Get Chihuahua onto the board.', together: ['Chihuahua'] },
    { id: 'bajas', name: 'Top and Bottom', how: 'Have Baja California and Baja California Sur on the board together.', together: ['Baja California', 'Baja California Sur'] },
    { id: 'peninsula', name: 'Beach Week', how: 'Have Campeche, Yucatán and Quintana Roo on the board together.', together: ['Campeche', 'Yucatán', 'Quintana Roo'] },
    // Collecting
    { id: 'found-25', name: 'Halfway There', how: 'Find 25 places in one theme.' },
    { id: 'rhody', name: 'Little Rhody Everywhere', how: 'Find Rhode Island in all six themes.' },
    { id: 'found-100', name: 'Pack Rat', how: 'Find 100 pieces across all your themes.' },
    { id: 'found-300', name: 'Museum Curator', how: 'Find 300 pieces across all your themes.' },
    { id: 'found-all', name: 'Nothing Left to Find', how: 'Find every last piece in every theme.' },
    { id: 'cards-50', name: 'Walking Encyclopedia', how: 'Read the fact cards of all 50 states.' },
    { id: 'earned-25', name: 'Overachiever', how: 'Earn 25 achievements.', awards: 25 },
    { id: 'earned-50', name: 'Extremely Overachiever', how: 'Earn 50 achievements.', awards: 50 },
    { id: 'earned-100', name: 'Go Outside', how: 'Earn 100 achievements.', awards: 100 },
    { id: 'earned-200', name: 'No, Really, Go Outside', how: 'Earn 200 achievements.', awards: 200 },
    { id: 'earned-300', name: 'The 300 Club', how: 'Earn 300 achievements.', awards: 300 },
    { id: 'earned-400', name: 'Your Thumbs Called', how: 'Earn 400 achievements.', awards: 400 },
    { id: 'earned-500', name: 'Fortune 500', how: 'Earn 500 achievements.', awards: 500 },
    { id: 'earned-600', name: 'Is This Your Job Now?', how: 'Earn 600 achievements.', awards: 600 },
    { id: 'earned-700', name: 'Seventh Heaven', how: 'Earn 700 achievements.', awards: 700 },
    { id: 'earned-all', name: 'Now What?', how: 'Earn every other achievement in the game.' }
  ];

  Object.entries(Game.themeAwards).forEach(([look, list]) => LIST.push(...list.map(a => ({ ...a, in: look }))));

  // Birthdays: playing on the day a state joined the Union
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  Object.entries(Game.stateBirthdays).forEach(([n, date]) => {
    const [month, day] = date.split('/');
    LIST.push({ id: `birthday:${n}`, name: `Happy Birthday, ${n}!`, how: `Play on ${MONTHS[month - 1]} ${day}, the day ${n} joined the Union in ${Game.stateInfo[n].year}.` });
  });

  Object.entries(Game.provinceBirthdays).forEach(([n, [date, year]]) => {
    const [month, day] = date.split('/');
    LIST.push({ id: `birthday:${n}`, name: `Happy Birthday, ${n}!`, how: `Play on ${MONTHS[month - 1]} ${day}, the day ${n} joined Canada in ${year}.` });
  });

  // Discoveries: each state the first time it comes up in play, then the first
  // time in each theme. Ids are find:Ohio and find:Ohio:plate.
  const STATE_FINDS = {
    'Alabama': 'Sweet Home', 'Alaska': 'Baked Alaska', 'Arizona': 'Grand Opening', 'Arkansas': 'Diamond in the Rough',
    'California': 'Gold Rush', 'Colorado': 'Rocky Start', 'Connecticut': 'A Dash of Nutmeg', 'Delaware': 'First in Line',
    'Florida': 'Sunshine State of Mind', 'Georgia': 'Just Peachy', 'Hawaii': 'Hang Loose', 'Idaho': 'Small Potatoes',
    'Illinois': 'Honest Abe', 'Indiana': 'Hoosier There?', 'Iowa': 'Field of Dreams', 'Kansas': 'Yellow Brick Road',
    'Kentucky': "And They're Off", 'Louisiana': 'Let the Good Times Roll', 'Maine': 'Vacationland', 'Maryland': 'Feeling Crabby',
    'Massachusetts': 'Tea Party', 'Michigan': 'High Five', 'Minnesota': 'Land of 10,000 Lakes', 'Mississippi': 'One Mississippi',
    'Missouri': 'Show Me', 'Montana': 'Big Sky', 'Nebraska': 'All Ears', 'Nevada': 'Jackpot',
    'New Hampshire': 'Live Free', 'New Jersey': 'What Exit?', 'New Mexico': 'Red or Green?', 'New York': 'The Big Apple',
    'North Carolina': 'Well-Heeled', 'North Dakota': 'So Far, Fargo', 'Ohio': 'O-H-I-O', 'Oklahoma': 'Sooner or Later',
    'Oregon': 'Oregon Trail Mix', 'Pennsylvania': 'Groundhog Day', 'Rhode Island': 'Little Rhody', 'South Carolina': 'Under the Palmetto',
    'South Dakota': 'Set in Stone', 'Tennessee': 'The Only Ten I See', 'Texas': "Everything's Bigger", 'Utah': 'Beehive Yourself',
    'Vermont': 'Sticky Situation', 'Virginia': 'For Lovers', 'Washington': 'Rain Check', 'West Virginia': 'Country Roads',
    'Wisconsin': 'Say Cheese', 'Wyoming': 'Home on the Range'
  };
  const THEME_FINDS = {
    passport: n => `${n}, Stamped`,
    plate: n => `${n}, Registered`,
    ribbon: n => `${n} Takes a Ribbon`,
    patch: n => `${n}, Sewn On`,
    postcard: n => `Greetings From ${n}`,
    flags: n => `${n}, Flag Raised`
  };
  COUNTRIES.us.names.forEach(n => {
    LIST.push({ id: `find:${n}`, name: STATE_FINDS[n], how: `Discover ${n}.`, isFind: true });
    Game.looks.LOOKS.forEach(l => LIST.push({ id: `find:${n}:${l.id}`, name: THEME_FINDS[l.id](n), how: `Discover ${n} in ${l.name}.`, isFind: true }));
  });

  const earned = read(EARNED_KEY) || {}; // { id: { at, date } }
  // Running totals, kept for good, plus the round on the board under `round`.
  const tally = Object.assign({
    rounds: 0, drops: 0, merges: 0, shakes: 0, losses: 0, points: 0,
    clears: 0, cleared: 0, alabama: 0, jealous: 0, records: 0, streak: null, restarts: 0, resumes: 0, visits: 0,
    modes: {}, countries: {}, looks: {}, shapes: {}, shapeTops: {}, cards: {}, days: {}, abroad: {}, themes: {}, round: null
  }, read(TALLY_KEY));

  // --- Earning ---
  function earn(id, isQuiet = false) {
    if (earned[id]) return;
    earned[id] = { at: Date.now(), date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) };
    write(EARNED_KEY, earned);
    updateCount();
    if (!isQuiet) queue.push(LIST.find(a => a.id === id));
    showNext();
    checkAwards();
  }
  function checkAwards() {
    LIST.forEach(a => { if (a.awards && count() >= a.awards) earn(a.id); });
    if (LIST.every(a => a.id === 'earned-all' || earned[a.id])) earn('earned-all');
  }

  // A round picked up from before these were tracked has an unknown past, so
  // "without a shake" can't be claimed for it.
  function addToRound(key) {
    return round()[key] = (round()[key] || 0) + 1;
  }
  function round() {
    if (!tally.round) tally.round = { shakes: 1 };
    return tally.round;
  }

  // Not worth saving: only matter from one moment to the next.
  let chain = 0, lastMergeAt = -Infinity, lastShakeAt = -Infinity, lastDropAt = null, lostAt = -Infinity;
  let spot = null, spotCount = 0, lastWall = null;
  let lookChanges = [], roundStarts = [], dropTimes = [], postcardTimes = [], clearTimes = [], audioTimes = [];
  let wasSilenced = false;

  // Adds this moment to `times`, keeping only those within the last `ms`
  const recent = (times, ms) => times.filter(t => performance.now() - t < ms).concat(performance.now());
  const theme = () => Game.looks.current().id;
  // The Flag marble shape in play in Classic, or null
  const classicShape = () => Game.state.round.mode === 'classic' && theme() === 'flags' ? Game.looks.bodyShape() : null;
  function addToTheme(key) {
    const totals = tally.themes[theme()] || (tally.themes[theme()] = {});
    totals[key] = (totals[key] || 0) + 1;
  }
  const usesLine = () => Game.state.round.ending === 'lose' && Game.setup.modeOf(Game.state.round.mode).line;

  const engine = Game.physics.engine;
  const simTime = () => engine.timing.timestamp; // stands still while paused
  const pieces = () => Matter.Composite.allBodies(engine.world).filter(b => b.gameTier !== undefined);

  function checkBoard() {
    const onBoard = pieces();
    if (onBoard.length >= 40) earn('crowd');
    if (onBoard.length >= 75) earn('crowd-75');
    const { TIERS, round: setup } = Game.state;
    const perTier = TIERS.map(() => 0);
    onBoard.forEach(b => perTier[b.gameTier]++);
    if (perTier.some(n => n >= 5)) earn('copycats');
    if (TIERS.length >= 8 && perTier.slice(0, 8).every(n => n > 0)) earn('straight');
    const names = new Set(TIERS.filter((t, i) => perTier[i]).map(t => t.name));
    if (setup.mode === 'space' && names.has('Texas')) earn('houston');
    if (setup.mode === 'poles' && names.has('Alaska')) earn('north-pole');
    if (theme() === 'passport' && [...names].filter(n => Game.stateInfo[n] && Game.stateInfo[n].bird.n === 'Northern cardinal').length >= 3) earn('cardinals');
    if (theme() === 'plate' && names.size >= 10) earn('plate-game');
    if (theme() === 'plate' && onBoard.length >= 30) earn('rush-hour');
    if (theme() === 'flags' && Game.looks.bodyShape() === 'star' && names.has('Texas')) earn('lone-star');
    if (birthdayPlaces().some(n => names.has(n))) earn('birthday-guest');
    if (perTier[TIERS.findIndex(t => t.name === 'Texas')] >= 2) earn('twins-texas');
    if (['North ', 'South ', 'West ', 'New '].every(word => [...names].some(n => Game.stateInfo[n] && n.startsWith(word)))) earn('directions');
    const [month, day] = monthAndDay();
    if (month === 2 && day === 2 && names.has('Pennsylvania')) earn('groundhog');
    if (isMardiGras() && names.has('Louisiana')) earn('mardi-gras');
    // Counted once each time they end up together
    const isJealous = names.has('Rhode Island') && names.has('Alaska');
    if (isJealous && !round().isJealous) tally.jealous++;
    round().isJealous = isJealous;
    LIST.forEach(a => {
      if (a.in && a.in !== theme()) return;
      if (a.together && a.together.every(n => names.has(n))) earn(a.id);
      if (a.some && a.of.filter(n => names.has(n)).length >= a.some) earn(a.id);
    });
    checkCollection();
  }

  // Everything that depends only on what's in the Collection. Also checked when
  // the game loads, so a new one of these counts finds from before it existed.
  function checkCollection() {
    const perLook = Game.looks.LOOKS.map(l => Game.setup.foundIn(l.id));
    LIST.forEach(a => {
      const places = a.in ? [Game.setup.foundIn(a.in)] : perLook;
      if (a.all && places.some(found => COUNTRIES[a.all].names.every(n => found[n]))) earn(a.id);
    });
    const sizes = perLook.map(found => Object.keys(found).length);
    if (Math.max(...sizes) >= 10) earn('found-10');
    if (Math.max(...sizes) >= 25) earn('found-25');
    if (perLook.every(f => f['Rhode Island'])) earn('rhody');
    if (COUNTRIES.us.names.every(n => perLook.some(f => f[n]))) earn('found-mix');
    const total = sizes.reduce((sum, n) => sum + n, 0);
    if (total >= 100) earn('found-100');
    if (total >= 300) earn('found-300');
    const everywhere = Object.values(COUNTRIES).flatMap(c => c.names);
    if (total >= everywhere.length * perLook.length) earn('found-all');
    checkAwards();
  }

  const dayKey = date => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
  const today = () => dayKey(new Date());

  function monthAndDay() {
    const now = new Date();
    return [now.getMonth() + 1, now.getDate()];
  }
  function birthdayPlaces() {
    const date = monthAndDay().join('/');
    return Object.keys(Game.stateBirthdays).filter(n => Game.stateBirthdays[n] === date)
      .concat(Object.keys(Game.provinceBirthdays).filter(n => Game.provinceBirthdays[n][0] === date));
  }
  // 47 days before Easter, which moves with the moon (the usual church formula)
  function isMardiGras() {
    const year = new Date().getFullYear();
    const century = Math.floor(year / 100);
    const golden = year % 19;
    const moon = (19 * golden + century - Math.floor(century / 4) - Math.floor((century - Math.floor((century + 8) / 25) + 1) / 3) + 15) % 30;
    const weekday = (32 + 2 * (century % 4) + 2 * Math.floor(year % 100 / 4) - moon - year % 4) % 7;
    const shift = Math.floor((golden + 11 * moon + 22 * weekday) / 451);
    const n = moon + weekday - 7 * shift + 114;
    return new Date(year, Math.floor(n / 31) - 1, n % 31 + 1 - 47).toDateString() === new Date().toDateString();
  }
  // Days played in a row, up to and including today
  function countStreak() {
    if (tally.streak && tally.streak.day === today()) return;
    const now = new Date();
    const yesterday = dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
    const isNextDay = tally.streak && tally.streak.day === yesterday;
    tally.streak = { day: today(), length: isNextDay ? tally.streak.length + 1 : 1 };
    LIST.forEach(a => { if (a.streak && tally.streak.length >= a.streak) earn(a.id); });
  }
  function checkCalendar() {
    const now = new Date();
    const [month, day, hour] = [now.getMonth() + 1, now.getDate(), now.getHours()];
    tally.days[today()] = 1;
    countStreak();
    if (month === 11 && now.getDay() === 4 && day >= 22 && day <= 28) earn('thanksgiving');
    if (hour < 4) earn('night');
    if (hour === 5 || hour === 6) earn('early');
    if (hour === 12) earn('lunch');
    if (now.getDay() === 1) earn('monday');
    if (now.getDay() === 5 && day === 13) earn('friday-13');
    const holiday = { '3/14': 'pi-day', '7/4': 'july-4', '10/31': 'halloween', '1/1': 'new-year', '7/1': 'canada-day', '2/29': 'leap-day', '5/30': 'twins-day' }[`${month}/${day}`];
    if (holiday) earn(holiday);
    birthdayPlaces().forEach(n => earn(`birthday:${n}`));
    if (Object.keys(Game.stateBirthdays).every(n => earned[`birthday:${n}`])) earn('birthday-all');
  }

  // Milestones, checked after every event
  function checkTotals() {
    const totals = Object.assign({}, tally, { days: Object.keys(tally.days).length });
    LIST.forEach(a => {
      const from = a.in ? tally.themes[a.in] || {} : totals;
      if (a.total && from[a.total] >= a.goal) earn(a.id);
    });
  }

  const EVENTS = {
    // A piece came up in play, dropped or merged. Goes by that, not by what's in
    // the Collection, so places found before these existed still get their moment.
    // A state new to you pops up once, not again for the theme.
    encounter({ name }) {
      if (!STATE_FINDS[name]) return;
      const isNew = !earned[`find:${name}`];
      earn(`find:${name}`);
      earn(`find:${name}:${theme()}`, isNew);
    },

    round() {
      if (performance.now() - lostAt < 3000) earn('again');
      lostAt = -Infinity;
      roundStarts = recent(roundStarts, 60000);
      if (roundStarts.length >= 5) earn('restless');
      tally.round = { shakes: 0, clears: 0, day: today() };
      chain = 0;
      lastMergeAt = lastShakeAt = -Infinity;
      lastDropAt = spot = lastWall = null;
      spotCount = 0;
    },

    drop({ x, radius }) {
      const { mode, country, ending } = Game.state.round;
      tally.modes[mode] = tally.countries[country] = tally.looks[Game.looks.current().id] = 1;
      if (Game.setup.MODES.every(m => tally.modes[m.id])) earn('modes');
      if (Object.keys(COUNTRIES).every(c => tally.countries[c])) earn('countries');
      if (Game.looks.LOOKS.every(l => tally.looks[l.id])) earn('looks');
      const { dropCount, gameStartTime } = Game.state;
      tally.drops++;
      addToTheme('drops');
      if (dropCount === 1) tally.rounds++; // a round counts once something's dropped
      if (dropCount >= 200) earn('drops-in-200');
      if (dropCount >= 500) earn('drops-in-500');
      if (dropCount >= 50 && round().shakes === 0 && round().clears === 0) earn('hands-off');
      if (ending === 'endless' && dropCount >= 200) earn('endless-200');
      if (!Game.setup.ladderOf(Game.state.round).names) earn('custom');
      if (Game.physics.WIDTH === Game.config.BIG_BOARD.width) earn('big-screen');
      round().looks = { ...round().looks, [Game.looks.current().id]: 1 };
      if (Game.looks.LOOKS.every(l => round().looks[l.id])) earn('quick-change');
      const minutes = (performance.now() - gameStartTime) / 60000;
      if (minutes >= 10) earn('long-10');
      if (minutes >= 30) earn('long-30');
      if (minutes >= 20 && theme() === 'passport') earn('visa');
      dropTimes = recent(dropTimes, 10000);
      if (dropTimes.length >= 25) earn('rain');
      postcardTimes = theme() === 'postcard' ? recent(postcardTimes, 10000) : [];
      if (postcardTimes.length >= 20) earn('bulk-mail');
      if (theme() === 'patch' && addToRound('patches') >= 100) earn('camper');
      if (theme() === 'passport' && new Date().getHours() >= 22) earn('red-eye');
      if (theme() === 'patch' && new Date().getHours() >= 20) earn('campfire');
      if (Game.looks.current().id === 'flags') tally.shapes[Game.looks.bodyShape()] = 1;
      if (Game.setup.SHAPES.every(s => tally.shapes[s.id])) earn('shapes');
      const shape = classicShape();
      if (shape && addToRound(`${shape}Drops`) >= 50 && shape !== 'sphere') earn(`in-${shape}`);
      if (!Game.audio.isSoundOn()) earn('quiet');
      if (Game.audio.isMusicOn()) earn('music');
      checkCalendar();

      if (lastDropAt !== null && simTime() - lastDropAt >= 60000) {
        earn('patience');
        if (theme() === 'plate') earn('dmv');
      }
      if (theme() === 'postcard' && lastDropAt !== null && simTime() - lastDropAt >= 30000) earn('snail-mail');
      lastDropAt = simTime();

      if (Game.setup.modeOf(mode).drop) {
        spotCount = spot !== null && Math.abs(x - spot) < 3 ? spotCount + 1 : 1;
        spot = x;
        if (spotCount >= 10) earn('same-spot');
        const { clampAimX, WIDTH } = Game.physics;
        const wall = x <= clampAimX(0, radius) + 1 ? 'left' : x >= clampAimX(WIDTH, radius) - 1 ? 'right' : null;
        if (wall && lastWall && wall !== lastWall) earn('coast');
        lastWall = wall;
      }
      checkBoard();
    },

    // pair: the two pieces that merged, already off the board
    merge({ pair, isMega, isTop, points }) {
      const { round: setup, TIERS, dropCount, currentScore, gameStartTime } = Game.state;
      const now = simTime();
      earn('first-merge');
      tally.merges++;
      addToTheme('merges');
      tally.points += points;
      if (addToRound('merges') >= 100) earn('merges-in-100');

      chain = now - lastMergeAt <= 1000 ? chain + 1 : 1;
      lastMergeAt = now;
      if (theme() === 'ribbon' && chain >= 3) earn('three-peat');
      if (theme() === 'ribbon' && chain >= 5) earn('show-off');
      if (theme() === 'plate' && chain >= 4) earn('fender');
      if (chain >= 4) earn('chain-4');
      if (chain >= 7) earn('chain-7');

      const ages = pair.map(b => now - b.spawnTime);
      if (Math.max(...ages) >= 120000) earn('long-wait');
      if (pair.some((b, i) => b.wasDropped && ages[i] <= 500)) {
        earn('instant');
        if (theme() === 'postcard') earn('express-mail');
      }
      if (dropCount === 2 && pair.every(b => b.wasDropped)) earn('beginners-luck');
      if (now - lastShakeAt <= 700) earn('shaken');
      if (usesLine() && pair.some((b, i) => ages[i] > 1200 && b.bounds.min.y < Game.core.LINE_Y)) earn('close-shave');
      if (dropCount >= 10 && pieces().length === 1) earn('last-one');

      if (isMega) earn('mega');
      if (isTop) {
        earn('top');
        earn(`top-${setup.mode}`);
        if (theme() === 'ribbon') earn('champion');
        if (TIERS.length >= 11 && round().shakes === 0) earn('top-still');
        if (TIERS.length >= 11 && round().clears === 0) earn('top-tidy');
        if (round().isResumed) earn('resume-top');
        const shape = classicShape();
        if (shape) {
          earn(`top-${shape}`);
          tally.shapeTops[shape] = 1;
          if (Game.setup.SHAPES.every(s => tally.shapeTops[s.id])) earn('top-shapes');
        }
        if (performance.now() - gameStartTime < 60000) earn('top-fast');
      }
      if (currentScore > 0 && currentScore % 1000 === 0) earn('thousand');
      const digits = String(currentScore).slice(0, -1);
      if (currentScore >= 10000 && currentScore % 10 === 0 && digits === [...digits].reverse().join('')) earn('palindrome');
      if (currentScore === 770 || currentScore === 7770) earn('sevens');
      LIST.forEach(a => { if (a.score && currentScore >= a.score) earn(a.id); });
      checkBoard();
    },

    shake() {
      lastShakeAt = simTime();
      tally.shakes++;
      const names = new Set(pieces().map(b => Game.state.TIERS[b.gameTier].name));
      if (Game.state.round.country === 'us' && names.size >= 10) earn('scrambled');
      if (theme() === 'patch' && addToRound('patchShakes') >= 5) earn('bear-tent');
      if (addToRound('shakes') >= 10 && Game.state.dropCount > 0) earn('shakes');
    },
    // pieces: the ones just cleared, already off the board
    clear({ pieces: cleared, tier, isSmallest }) {
      const { TIERS } = Game.state;
      tally.clears++;
      tally.cleared += cleared.length;
      if (round().clears !== undefined) addToRound('clears'); // else unknown, like shakes
      if (isSmallest) {
        earn('clears-1');
        if (cleared.length === 1) earn('clear-one');
        clearTimes = recent(clearTimes, 5000);
        if (clearTimes.length >= 3) earn('clear-three');
      } else {
        earn('clear-card');
        if (theme() === 'postcard') earn('return');
      }
      if (theme() === 'patch' && pieces().length === 0) earn('no-trace');
      const award = { passport: 'declare', plate: 'revoked', ribbon: 'disqualified', postcard: isSmallest ? 'junk-mail' : null }[theme()];
      if (award) earn(award);
      if (TIERS[tier].name === 'Alabama') {
        tally.alabama++;
        round().hasClearedAlabama = true;
      }
      if (tier === TIERS.length - 1) earn('clear-top');
      if (usesLine() && cleared.some(b => simTime() - b.spawnTime > 1200 && b.bounds.min.y < Game.core.LINE_Y)) earn('clear-line');
      if (cleared.length >= 8) earn('sweep');
      if (TIERS[tier].name === 'Kansas') earn('kansas-out');
      if (Game.state.dropCount >= 10 && pieces().length === 0) earn('spotless');
    },
    lose() {
      const { TIERS, unlockedSet, gameStartTime, currentScore } = Game.state;
      tally.losses++;
      if (pieces().some(b => TIERS[b.gameTier].name === 'Alabama')) earn('alabama-wins');
      if (tally.alabama >= 50 && round().clears !== undefined && !round().hasClearedAlabama && TIERS.some(t => t.name === 'Alabama')) earn('alabama-sorry');
      if (currentScore < 1000) earn('lose-low');
      if (theme() === 'ribbon') earn('sore-loser');
      if (theme() === 'flags' && Game.looks.bodyShape() === 'sphere') earn('lost-marbles');
      lostAt = performance.now();
      if (lostAt - gameStartTime < 90000) earn('lose-fast');
      if (Math.max(...unlockedSet) === TIERS.length - 2) {
        earn('lose-close');
        if (theme() === 'ribbon') earn('runner-up');
      }
    },
    clone() {
      if (addToRound('clones') >= 10) earn('clones');
    },
    vanish({ tier }) {
      if (tier >= 3 && pieces().every(b => b.gameTier < tier)) earn('vanished');
    },
    look() {
      lookChanges = recent(lookChanges, 10000);
      if (lookChanges.length >= 6) earn('indecisive');
    },
    card({ name }) {
      tally.cards[name] = 1;
      if (Object.keys(tally.cards).length >= 10) earn('cards');
      if (COUNTRIES.us.names.every(n => tally.cards[n])) earn('cards-50');
    },
    pause() {
      if (addToRound('pauses') >= 10) earn('pauses');
      if (theme() === 'plate' && addToRound('platePauses') >= 5) earn('there-yet');
    },
    // A round that was still going
    restart() {
      const { dropCount, currentScore } = Game.state;
      if (dropCount === 0) return earn('restart-empty');
      earn('restart');
      tally.restarts++;
      if (currentScore >= 10000) earn('restart-ahead');
    },
    resume() {
      earn('resume');
      if (theme() === 'passport') earn('layover');
      tally.resumes++;
      round().isResumed = true;
      if (round().day && round().day !== today()) earn('resume-later');
    },
    rescued() { earn('by-a-thread'); },
    banked({ isRecord, isFull }) {
      tally.records = isRecord ? tally.records + 1 : 0; // in a row
      if (isRecord) earn('record');
      if (isFull) earn('top-five');
    },
    audio({ isSound, isOn }) {
      audioTimes = recent(audioTimes, 15000);
      if (audioTimes.length >= 10) earn('dj');
      if (!isSound) return;
      if (isOn && wasSilenced) earn('sound-back');
      wasSilenced = !isOn;
    },
    fire({ source }) {
      const award = { gamepad: 'by-pad', touch: 'by-touch', mouse: null }[source];
      if (award !== null) earn(award || 'by-key');
    },
    leftSetup() { earn('just-looking'); },
    abroad({ country }) {
      tally.abroad[country] = 1;
      if (Object.keys(COUNTRIES).every(c => tally.abroad[c])) earn('abroad');
    },
    visit() { tally.visits++; },
    // Back after `minutes` of nothing. Only the longest one gets a pop-up.
    back({ minutes, where }) {
      LIST.filter(a => a.idle && !a.where && minutes >= a.idle).reverse().forEach((a, i) => earn(a.id, i > 0));
      LIST.forEach(a => { if (a.where && a.where === where && minutes >= a.idle) earn(a.id); });
    },
    manual() { earn('manual'); },
    browsedAll() { earn('browse'); },
    readCredits() { earn('credits'); }
  };

  function note(event, detail) {
    EVENTS[event](detail);
    checkTotals();
    write(TALLY_KEY, tally);
  }

  // --- Leaving it alone ---
  // Any touch, key or button calls this. Time with the page hidden doesn't count.
  let lastActiveAt = performance.now();
  function noteActive() {
    const minutes = (performance.now() - lastActiveAt) / 60000;
    lastActiveAt = performance.now();
    if (minutes < 1 || document.hidden) return;
    const dialog = document.querySelector('.modal.on');
    note('back', { minutes, where: dialog ? dialog.id : Game.state.screen });
  }
  ['pointerdown', 'keydown', 'wheel'].forEach(type => window.addEventListener(type, noteActive, { capture: true, passive: true }));
  // Browsers also send a move when the page changes under a still mouse
  window.addEventListener('pointermove', e => { if (e.movementX || e.movementY) noteActive(); }, true);
  document.addEventListener('visibilitychange', () => { lastActiveAt = performance.now(); });

  // --- The pop-up: one at a time, and never over anything ---
  // Home and the game leave room for it at the top. Everywhere else, and while
  // a dialog is open, it waits until you're back.
  const popup = document.getElementById('award');
  const queue = [];
  let current = null, shownAt = 0, timer = 0;

  function hasRoom() {
    return ['home', 'game'].includes(Game.state.screen) && !document.querySelector('.modal.on');
  }

  function showNext() {
    if (current || !queue.length || !hasRoom()) return;
    clearTimeout(timer);
    current = queue.shift();
    shownAt = performance.now();
    popup.innerHTML = `${Game.artAwards.html(current.id)}<div><small>Achievement</small> <b>${current.name}</b><span>${current.how}</span></div>`;
    popup.classList.add('on');
    Game.audio.playAward();
    timer = setTimeout(hide, queue.length > 1 ? 2200 : 4200); // move along when several are waiting
  }

  function hide() {
    clearTimeout(timer);
    popup.classList.remove('on');
    current = null;
    timer = setTimeout(showNext, 350);
  }

  // Called when the screen changes or a dialog opens or closes. One cut off
  // before it could be read goes back in line.
  function updatePopup() {
    if (current && !hasRoom()) {
      if (performance.now() - shownAt < 1500) queue.unshift(current);
      hide();
    } else showNext();
  }

  // --- The page and the counters that lead to it ---
  const count = () => LIST.filter(a => earned[a.id]).length;

  function updateCount() {
    const n = count();
    document.querySelectorAll('[data-award-count]').forEach(el => { el.textContent = n; });
    document.getElementById('game-awards').setAttribute('aria-label', `Achievements, ${n} earned`);
  }

  function render() {
    const n = count();
    const grid = document.getElementById('awards-grid');
    const finds = document.getElementById('awards-finds');
    const mine = LIST.filter(a => earned[a.id]).sort((a, b) => earned[b.id].at - earned[a.id].at);
    const html = list => list.map(a => `
      <li class="award-item">${Game.artAwards.html(a.id)}<div><h3>${a.name}</h3><p>${a.how}</p><small>${earned[a.id].date}</small></div></li>`).join('');
    document.getElementById('awards-title').textContent = n ? `Achievements: ${n} earned` : 'Achievements';
    grid.innerHTML = html(mine.filter(a => !a.isFind));
    finds.innerHTML = html(mine.filter(a => a.isFind));
    grid.hidden = !grid.children.length;
    finds.hidden = document.getElementById('awards-finds-title').hidden = !finds.children.length;
    document.getElementById('awards-note').textContent = n === 0
      ? 'None yet.'
      : n === LIST.length ? "That's every last one of them." : '';
  }

  updateCount();

  return { LIST, earned, note, noteActive, checkCollection, render, updatePopup };
})();
