// Six facts per state, one for each theme (keyed by look id), shown on its card.
// Roughly: passport is the state itself; plate is roads, travel and things
// invented there; ribbon is food and farms; patch is nature; postcard is places
// to see; flags is its flag and history. Sources are listed in CREDITS.md.
Game.stateFacts = {
  "Rhode Island": {
    passport: "It is the smallest state by area.",
    plate: "Slater Mill in Pawtucket, opened in 1793, helped start America's Industrial Revolution.",
    ribbon: "Coffee milk has been its official state drink since 1993.",
    patch: "The Mohegan Bluffs on Block Island rise about 150 feet above the sea.",
    postcard: "The Breakers, the Vanderbilts' summer \"cottage\" in Newport, has 70 rooms.",
    flags: "The golden anchor on its flag is a symbol of hope, the state motto."
  },
  "Delaware": {
    passport: "It was the first state to ratify the Constitution, in 1787.",
    plate: "A Delaware license plate with just the number 6 sold for $675,000 in 2008.",
    ribbon: "America's broiler chicken business began here in 1923, when Cecile Steele raised 500 chicks.",
    patch: "Every year, more Atlantic horseshoe crabs gather in Delaware Bay than anywhere else.",
    postcard: "Concrete towers along its beaches watched for enemy ships during World War II.",
    flags: "The date on its flag, December 7, 1787, is the day it ratified the Constitution."
  },
  "Connecticut": {
    passport: "Its nickname comes from the Fundamental Orders of 1639, often called an early written constitution.",
    plate: "In 1901 it became the first state to set a speed limit for cars.",
    ribbon: "Louis' Lunch in New Haven says it served the first hamburger, in 1900.",
    patch: "Dinosaur State Park in Rocky Hill protects hundreds of real dinosaur footprints.",
    postcard: "Mark Twain lived in Hartford from 1874 to 1891.",
    flags: "Its flag shows three grapevines on a white shield."
  },
  "New Jersey": {
    passport: "It is the most densely populated state.",
    plate: "The first drive-in movie theater opened near Camden in 1933.",
    ribbon: "In 1916, a farm at Whitesbog sold the first crop of blueberries ever grown on purpose.",
    patch: "The Pine Barrens cover more than a million acres of forest.",
    postcard: "The street names in the American Monopoly game come from Atlantic City.",
    flags: "The buff color of its flag comes from the uniforms of its Revolutionary War soldiers."
  },
  "New Hampshire": {
    passport: "It holds the first presidential primary every election cycle.",
    plate: "The Mount Washington Auto Road opened in 1861, long before there were autos.",
    ribbon: "The pumpkin is its official state fruit.",
    patch: "A 231 mile per hour wind blew across Mount Washington in 1934.",
    postcard: "The Old Man of the Mountain, a rock face on a cliff, collapsed in 2003.",
    flags: "The ship on its flag is the Raleigh, one of the first ships of the American navy."
  },
  "Vermont": {
    passport: "Montpelier is the least populous state capital.",
    plate: "Billboards have been banned along its roads since 1968.",
    ribbon: "It makes more maple syrup than any other state.",
    patch: "The Long Trail is the oldest long-distance hiking trail in the country.",
    postcard: "Ben & Jerry's began in an old Burlington gas station in 1978.",
    flags: "It ran itself as an independent republic from 1777 to 1791."
  },
  "Massachusetts": {
    passport: "Boston Latin School, founded in 1635, is the oldest public school in the country.",
    plate: "The country's first subway opened in Boston in 1897.",
    ribbon: "The chocolate chip cookie was invented at the Toll House Inn in Whitman in the 1930s.",
    patch: "Cape Cod National Seashore protects about 40 miles of beach.",
    postcard: "Basketball was invented in Springfield in 1891, using peach baskets.",
    flags: "Until 1971, the back of its flag showed a green pine tree."
  },
  "Hawaii": {
    passport: "It is the only state made entirely of islands.",
    plate: "It has Interstate highways, even though none of them can reach another state.",
    ribbon: "Kona coffee grows on the slopes of two volcanoes, Hualalai and Mauna Loa.",
    patch: "Measured from its base on the ocean floor, Mauna Kea is taller than Mount Everest.",
    postcard: "Iolani Palace in Honolulu is the only royal palace in the country.",
    flags: "It has the only state flag with a British Union Jack on it."
  },
  "Maryland": {
    passport: "Annapolis served as the national capital in 1783 and 1784.",
    plate: "The National Road, the first big highway built by the federal government, began in Cumberland in 1811.",
    ribbon: "Its official dessert, Smith Island cake, is a stack of very thin layers.",
    patch: "Wild horses roam the beaches of Assateague Island.",
    postcard: "Fort McHenry's flag inspired \"The Star-Spangled Banner\" in 1814.",
    flags: "The patterns on its flag are the family arms of the Calverts and Crosslands."
  },
  "West Virginia": {
    passport: "It became a state in 1863 by splitting from Virginia during the Civil War.",
    plate: "For 26 years, the New River Gorge Bridge was the world's longest single-span arch bridge.",
    ribbon: "The Golden Delicious apple was discovered in Clay County.",
    patch: "New River Gorge became a national park in 2020.",
    postcard: "The first official Mother's Day service was held in Grafton in 1908.",
    flags: "The two people on its flag are a farmer and a miner."
  },
  "South Carolina": {
    passport: "The palmetto on its flag honors a palmetto-log fort that held off British ships in 1776.",
    plate: "The Best Friend of Charleston, from 1830, is considered the first train engine built in America for paying customers.",
    ribbon: "A farm on Wadmalaw Island is one of the few places in the country that grows tea.",
    patch: "Congaree National Park protects the largest old-growth bottomland hardwood forest left in the country.",
    postcard: "The shade of the Angel Oak on Johns Island covers 17,200 square feet.",
    flags: "The crescent on its flag comes from the emblem Revolutionary War soldiers wore on their caps."
  },
  "Maine": {
    passport: "It is the only state whose name has one syllable.",
    plate: "Chester Greenwood of Farmington invented earmuffs when he was 15.",
    ribbon: "It catches more lobster than any other state.",
    patch: "Acadia was the first national park east of the Mississippi River.",
    postcard: "Portland Head Light, first lit in 1791, is its oldest lighthouse.",
    flags: "Its 1901 flag was just a pine tree and a blue star."
  },
  "Indiana": {
    passport: "People from here are officially called Hoosiers.",
    plate: "The first Indianapolis 500 was run in 1911.",
    ribbon: "Popcorn king Orville Redenbacher was born in Brazil. Brazil, Indiana, that is.",
    patch: "Indiana Dunes, on Lake Michigan, became a national park in 2019.",
    postcard: "A town named Santa Claus gets thousands of Christmas letters every year.",
    flags: "The 19 stars on its flag mark it as the 19th state."
  },
  "Kentucky": {
    passport: "It started the state bird tradition by choosing the cardinal in 1926.",
    plate: "Every Corvette since 1981 has been built in Bowling Green.",
    ribbon: "Colonel Sanders started serving his fried chicken at a gas station in Corbin.",
    patch: "Mammoth Cave is the longest known cave system in the world.",
    postcard: "The Kentucky Derby has been run every year since 1875.",
    flags: "The two friends on its flag are a frontiersman and a statesman."
  },
  "Tennessee": {
    passport: "It has one state cultivated flower and two state wildflowers.",
    plate: "The tow truck was invented in Chattanooga in 1916.",
    ribbon: "The Goo Goo Cluster, made in Nashville since 1912, was the first combination candy bar.",
    patch: "Great Smoky Mountains is the most visited national park in the country.",
    postcard: "Nashville has a full-size copy of the Parthenon.",
    flags: "The three stars on its flag stand for East, Middle and West Tennessee."
  },
  "Virginia": {
    passport: "Its capitol is the second oldest still in use.",
    plate: "The Chesapeake Bay Bridge-Tunnel carries cars over and under the water for 17.6 miles.",
    ribbon: "George Washington designed a 16-sided barn for threshing wheat.",
    patch: "Luray Caverns has an organ that makes music by tapping stalactites.",
    postcard: "Eight presidents were born here, more than in any other state.",
    flags: "Its flag shows the figure of Virtue standing over a defeated tyrant."
  },
  "Ohio": {
    passport: "The Wright brothers were from here.",
    plate: "An early electric traffic light went up in Cleveland in 1914.",
    ribbon: "Reynoldsburg calls itself the birthplace of the tomato.",
    patch: "Glaciers carved giant grooves into the limestone on Kelleys Island.",
    postcard: "The Rock and Roll Hall of Fame opened its Cleveland museum in 1995.",
    flags: "It has the only state flag that isn't a rectangle."
  },
  "Pennsylvania": {
    passport: "It never picked a state bird. The ruffed grouse is its state game bird.",
    plate: "The Pennsylvania Turnpike opened in 1940 as the country's first long-distance superhighway.",
    ribbon: "The streetlights in Hershey are shaped like Hershey's Kisses.",
    patch: "Punxsutawney has been asking a groundhog about the weather since 1887.",
    postcard: "The Declaration of Independence and the Constitution were both signed in Independence Hall.",
    flags: "Its coat of arms shows a ship, a plow and three bundles of wheat."
  },
  "Mississippi": {
    passport: "Its license plates once called it the birthplace of America's music.",
    plate: "Doctors in Jackson performed the first human lung transplant in 1963.",
    ribbon: "Belzoni was named the Farm-Raised Catfish Capital of the World in 1976.",
    patch: "The teddy bear is named for Theodore Roosevelt, who refused to shoot a tied-up bear here in 1902.",
    postcard: "Elvis Presley was born in a small shotgun house in Tupelo.",
    flags: "Its magnolia flag became official in 2021."
  },
  "Louisiana": {
    passport: "It has the tallest state capitol, at 450 feet.",
    plate: "The Lake Pontchartrain Causeway is the world's longest continuous bridge over water, at nearly 24 miles.",
    ribbon: "Tabasco sauce has been made on Avery Island since 1868.",
    patch: "The Atchafalaya Basin is the largest river swamp in the country.",
    postcard: "New Orleans has the oldest streetcar line still running, open since 1835.",
    flags: "The mother pelican on its flag feeds her chicks with her own blood, from an old legend."
  },
  "Alabama": {
    passport: "Yellowhammer is another name for the northern flicker.",
    plate: "Mary Anderson, from Alabama, patented a windshield wiper in 1903.",
    ribbon: "The town of Enterprise built a monument to an insect, the boll weevil.",
    patch: "Little River runs for most of its length along the top of Lookout Mountain.",
    postcard: "The Saturn V Moon rocket was developed in Huntsville.",
    flags: "Mobile celebrated Mardi Gras in 1703, before New Orleans existed."
  },
  "Arkansas": {
    passport: "Its capitol took more than 14 years to build. It was finished in 1915.",
    plate: "The first Walmart opened in Rogers in 1962.",
    ribbon: "It grows more rice than any other state.",
    patch: "At Crater of Diamonds State Park, you can keep any diamond you dig up.",
    postcard: "The government set aside its hot springs in 1832, 40 years before Yellowstone.",
    flags: "The shape on its flag is a diamond because diamonds were found here."
  },
  "North Carolina": {
    passport: "The first airplane flight took off near Kitty Hawk.",
    plate: "Pepsi was invented in a New Bern drugstore in 1893.",
    ribbon: "It grows more sweet potatoes than any other state.",
    patch: "Mount Mitchell, at 6,684 feet, is the highest peak east of the Mississippi.",
    postcard: "Biltmore, in Asheville, is the largest privately owned house in the country.",
    flags: "Its flag has two dates on it, both from before the Declaration of Independence."
  },
  "New York": {
    passport: "Its capitol took 32 years to build, from 1867 to 1899.",
    plate: "In 1901 it was the first state to make drivers register their cars. People made their own plates.",
    ribbon: "Buffalo's Anchor Bar says it made the first Buffalo wings in 1964.",
    patch: "Adirondack Park, at about 6 million acres, is the largest park in the lower 48 states.",
    postcard: "The Statue of Liberty arrived from France in pieces, packed in more than 200 crates.",
    flags: "The Erie Canal, finished in 1825, linked the Hudson River to the Great Lakes."
  },
  "Iowa": {
    passport: "It became a state on December 28, 1846.",
    plate: "Iowa 80, in Walcott, calls itself the World's Largest Truckstop.",
    ribbon: "The Iowa State Fair has displayed a cow made of butter since 1911.",
    patch: "Effigy Mounds protects more than 200 ancient mounds, many shaped like bears and birds.",
    postcard: "The house in the painting American Gothic is real, and it's in Eldon.",
    flags: "It is the only state whose east and west borders are almost entirely rivers."
  },
  "Illinois": {
    passport: "At 361 feet, its domed capitol is taller than the one in Washington, D.C.",
    plate: "Route 66 started in Chicago.",
    ribbon: "Morton calls itself the Pumpkin Capital of the World.",
    patch: "Monks Mound at Cahokia is the largest ancient earthwork north of Mexico.",
    postcard: "Chicago dyes its river bright green for St. Patrick's Day.",
    flags: "Its name was added to its flag because people serving in the Vietnam War didn't recognize it."
  },
  "Wisconsin": {
    passport: "Its license plates say America's Dairyland.",
    plate: "Harley-Davidson built its early motorcycles in a backyard shed in Milwaukee.",
    ribbon: "All the Limburger cheese made in the country comes from one factory in Monroe.",
    patch: "The Apostle Islands lakeshore includes 21 islands in Lake Superior.",
    postcard: "The House on the Rock has a carousel with 269 animals, and not one is a horse.",
    flags: "The badger on its flag honors early miners, who dug homes into the hillsides."
  },
  "Florida": {
    passport: "It has the newest state capitol, finished in 1977.",
    plate: "Before Daytona had a speedway, cars raced right on the beach.",
    ribbon: "Key lime pie is its official state pie.",
    patch: "It is the only state where American alligators and American crocodiles live side by side.",
    postcard: "St. Augustine, founded in 1565, is the oldest European-founded city in the country.",
    flags: "The story goes that the red X was added to its flag in 1900 so it would not look like a white flag of truce."
  },
  "Missouri": {
    passport: "Its license plates say Show-Me State.",
    plate: "It says the first contracts to build the Interstate highways were signed here, in 1956.",
    ribbon: "The ice cream cone became famous at the 1904 World's Fair in St. Louis.",
    patch: "It is nicknamed the Cave State because it has thousands of caves.",
    postcard: "The Gateway Arch is 630 feet tall and exactly as wide.",
    flags: "The 24 stars on its flag mark it as the 24th state."
  },
  "Oklahoma": {
    passport: "Its capitol went without a dome until 2002.",
    plate: "The first parking meter was installed in Oklahoma City in 1935.",
    ribbon: "It has an official state meal, with fried okra, cornbread and chicken fried steak.",
    patch: "At Great Salt Plains, you can dig for crystals with an hourglass shape inside.",
    postcard: "The Blue Whale of Catoosa on Route 66 was built as an anniversary gift.",
    flags: "Its flag shows an Osage shield with eagle feathers, crossed by a peace pipe and an olive branch."
  },
  "Washington": {
    passport: "It was the last of four states to join in November 1889.",
    plate: "The world's longest floating bridge crosses Lake Washington near Seattle.",
    ribbon: "It grows more apples than any other state.",
    patch: "Mount St. Helens lost about 1,300 feet of its top when it erupted in 1980.",
    postcard: "The Space Needle was built for the 1962 World's Fair.",
    flags: "It has the only state flag with a green background."
  },
  "Georgia": {
    passport: "It was the fourth state to ratify the Constitution.",
    plate: "Coca-Cola was first sold in Atlanta in 1886.",
    ribbon: "By law, a Vidalia onion has to be grown in one of about 20 Georgia counties.",
    patch: "The Okefenokee is the largest blackwater swamp in North America.",
    postcard: "Savannah's historic district is laid out around 22 park-like squares.",
    flags: "The ring of 13 stars on its flag stands for the original 13 colonies."
  },
  "Michigan": {
    passport: "Its state wildflower is the dwarf lake iris.",
    plate: "A mile of Detroit's Woodward Avenue was paved with concrete in 1909, a first for a highway.",
    ribbon: "Battle Creek, home of Kellogg's, is nicknamed Cereal City.",
    patch: "Nowhere in the state is more than 85 miles from one of the Great Lakes.",
    postcard: "Cars have been banned on Mackinac Island since 1898.",
    flags: "Its flag shows an elk, a moose and a bald eagle."
  },
  "North Dakota": {
    passport: "It joined on the same day as South Dakota: November 2, 1889.",
    plate: "A stone tower in Rugby marks the center of North America.",
    ribbon: "It makes more honey than any other state.",
    patch: "Theodore Roosevelt National Park is the only national park named for one person.",
    postcard: "A 26-foot-tall concrete buffalo stands over Jamestown.",
    flags: "Its flag is nearly a copy of one carried by its soldiers in the Philippines."
  },
  "South Dakota": {
    passport: "Its state bird, the ring-necked pheasant, is one of only two that aren't native to the United States.",
    plate: "The Sturgis Motorcycle Rally has roared into town since 1938.",
    ribbon: "The Corn Palace in Mitchell gets new murals made of corn.",
    patch: "Sue, one of the most complete T. rex skeletons ever found, was dug up here in 1990.",
    postcard: "Each face on Mount Rushmore is 60 feet tall.",
    flags: "Its flag said The Sunshine State until 1992, when it became The Mount Rushmore State."
  },
  "Nebraska": {
    passport: "It has the second-tallest state capitol, at 400 feet.",
    plate: "Carhenge, near Alliance, copies Stonehenge with old cars painted gray.",
    ribbon: "Kool-Aid was invented in Hastings in 1927.",
    patch: "The Platte River valley is the most important rest stop for migrating lesser sandhill cranes.",
    postcard: "Chimney Rock told Oregon Trail travelers they were on the right path.",
    flags: "In 2017 its flag flew upside down at the capitol for ten days before anyone noticed."
  },
  "Kansas": {
    passport: "Its capitol took 37 years to build, from 1866 to 1903.",
    plate: "Amelia Earhart, the first woman to fly solo across the Atlantic, was born in Atchison.",
    ribbon: "Two brothers started Pizza Hut in Wichita in 1958.",
    patch: "Most of the tallgrass prairie left in America is in the Flint Hills.",
    postcard: "Cawker City has a giant ball of twine that visitors keep adding to.",
    flags: "The 34 stars on its flag mark it as the 34th state."
  },
  "Idaho": {
    passport: "Its license plates say Famous Potatoes.",
    plate: "In 1955, Arco became the first town lit only by nuclear power. It lasted about an hour.",
    ribbon: "It grows about a third of the country's potatoes.",
    patch: "Hells Canyon is the deepest river gorge in North America, deeper than the Grand Canyon.",
    postcard: "Shoshone Falls drops 212 feet, farther than Niagara Falls.",
    flags: "Its state seal is the only one designed by a woman, Emma Edwards Green."
  },
  "Utah": {
    passport: "The first transcontinental railroad was joined here with a golden spike.",
    plate: "In 1965, a jet car went over 600 miles per hour on the Bonneville Salt Flats.",
    ribbon: "In 2001, its Senate named Jell-O a favorite snack food of Utah.",
    patch: "Arches National Park has more than 2,000 natural stone arches.",
    postcard: "The Great Salt Lake is the largest saltwater lake in the Western Hemisphere.",
    flags: "Its beehive flag became the official state flag in 2024."
  },
  "Minnesota": {
    passport: "Its license plates say 10,000 Lakes.",
    plate: "Rollerblade got its start in a family's basement in Minneapolis.",
    ribbon: "The Honeycrisp apple was developed at the University of Minnesota.",
    patch: "You can walk across the Mississippi River on rocks where it begins, at Lake Itasca.",
    postcard: "The Mall of America has a theme park inside it.",
    flags: "Its new flag, with an eight-pointed star, first flew in 2024."
  },
  "Wyoming": {
    passport: "It is also called the Cowboy State.",
    plate: "A cowboy on a bucking horse has been on its license plates since 1936.",
    ribbon: "Douglas calls itself the home of the jackalope, a rabbit with antlers that isn't real.",
    patch: "Yellowstone became the first national park in 1872.",
    postcard: "Devils Tower became the first national monument in 1906.",
    flags: "In 1869 it became the first place in the country to give women the full right to vote."
  },
  "Oregon": {
    passport: "It became a state on Valentine's Day in 1859.",
    plate: "Until 2023, most drivers here weren't allowed to pump their own gas.",
    ribbon: "It grows nearly all of the country's hazelnuts.",
    patch: "Crater Lake, inside an old volcano, is the deepest lake in the country.",
    postcard: "Mill Ends Park in Portland, just two feet across, is the country's smallest city park.",
    flags: "It has the only state flag with different pictures on each side. The back has a beaver."
  },
  "Colorado": {
    passport: "A step at its capitol is engraved \"One Mile Above Sea Level.\"",
    plate: "The road up Mount Blue Sky is the highest paved road in North America.",
    ribbon: "A Denver drive-in trademarked the word cheeseburger in 1935.",
    patch: "Great Sand Dunes has the tallest sand dunes in North America.",
    postcard: "Cliff Palace at Mesa Verde is the largest cliff dwelling in North America.",
    flags: "The gold circle on its flag stands for the sunshine."
  },
  "Nevada": {
    passport: "It is called Battle Born because it joined during the Civil War.",
    plate: "Its part of U.S. Route 50 is called the Loneliest Road in America.",
    ribbon: "The all-you-can-eat buffet got its start in Las Vegas in 1946.",
    patch: "A bristlecone pine cut down here in 1964 was nearly 5,000 years old.",
    postcard: "The \"Welcome to Fabulous Las Vegas\" sign has stood since 1959.",
    flags: "In 1864 it sent its whole state constitution to Washington by telegraph."
  },
  "Arizona": {
    passport: "It became a state on Valentine's Day in 1912.",
    plate: "London Bridge was taken apart, shipped here and rebuilt in Lake Havasu City in 1971.",
    ribbon: "A Tucson restaurant says it invented the chimichanga by accident.",
    patch: "The Grand Canyon is 277 miles long and about a mile deep.",
    postcard: "Meteor Crater is about three quarters of a mile wide.",
    flags: "The copper star on its flag stands for its copper mines."
  },
  "New Mexico": {
    passport: "It has the only round state capitol.",
    plate: "The town of Truth or Consequences renamed itself after a radio show in 1950.",
    ribbon: "Its official state question is \"Red or green?\" It's about chile.",
    patch: "White Sands is the largest gypsum dune field in the world.",
    postcard: "Santa Fe is the highest state capital in the country.",
    flags: "Albuquerque hosts the world's largest hot air balloon festival."
  },
  "Montana": {
    passport: "It was one of four states to join in November 1889.",
    plate: "From 1995 to 1999, its highways had no set daytime speed limit.",
    ribbon: "Nelson Story brought the first Texas longhorn cattle here in 1866.",
    patch: "Rain on Triple Divide Peak can flow to the Pacific, the Atlantic or Hudson Bay.",
    postcard: "The Battle of the Little Bighorn was fought here in 1876.",
    flags: "In 1972, the temperature in Loma rose 103 degrees in a single day."
  },
  "California": {
    passport: "It became a state in 1850 without being an organized territory first.",
    plate: "The Arroyo Seco Parkway, opened in 1940, was the first freeway in the West.",
    ribbon: "It grows about 80 percent of the world's almonds.",
    patch: "The world's tallest known living tree is a redwood here named Hyperion.",
    postcard: "The Golden Gate Bridge's color is called International Orange.",
    flags: "The bear on its flag was modeled on a real grizzly named Monarch."
  },
  "Texas": {
    passport: "It has the largest state capitol.",
    plate: "One of its toll roads has an 85 mile per hour speed limit, the highest in the country.",
    ribbon: "Dr Pepper was created in a Waco drugstore in 1885.",
    patch: "Bracken Cave is the summer home of the world's largest bat colony, with millions of bats.",
    postcard: "The siege of the Alamo lasted 13 days in 1836.",
    flags: "It was its own country, the Republic of Texas, for almost ten years."
  },
  "Alaska": {
    passport: "It became the 49th state on January 3, 1959.",
    plate: "No roads lead to Juneau, its capital. You get there by boat or plane.",
    ribbon: "Long summer days grow giant cabbages for its state fair. One weighed 138 pounds.",
    patch: "Denali is the highest mountain in North America, at 20,310 feet.",
    postcard: "The United States bought it from Russia in 1867 for $7.2 million.",
    flags: "Its flag was designed by a schoolboy named Benny Benson."
  }
};
