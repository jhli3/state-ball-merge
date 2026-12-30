# State Ball Merge: credits and sources

Everything used in the game and in the prototype it came from (as of Dec 28, 2026). Keep this file and the Credits screen in `index.html` current: update both whenever a new font, library, dataset, image or reference comes in.

## Game
- **State Ball Merge**, made by Jen for her brothers. Original game: https://jhli3.github.io/state-ball-merge/

## Original art and sound (made for this project, nothing to credit outside)
- All piece art is drawn in code: Passport stamps, license plates, fair ribbons, park patches, stamp postcards, backgrounds, paper grain. Five postcard stamps are based on photos, listed under "Stamp postcards". Flag images are listed under "Flags, outlines and music".
- All achievement badges are drawn in code (`js/art-awards.js`), using the state outlines listed under "Flags, outlines and music".
- All sounds are synthesized live with the Web Audio API. No recordings or sound files.

## Design references (conventions only, no artwork copied)
U.S. stamp designs from 1978 on are copyrighted, so these were used only to learn the general format: frame, state name, central picture, number. No stamp art was traced or copied.
- **1982 State Birds and Flowers stamp set** (USPS), 50 stamps painted by Arthur Singer (birds) and Alan Singer (flowers). Reference for pairing each state's bird and flower. Source: Mystic Stamp Company, https://www.mysticstamp.com/1953-2002-1982-20c-state-birds--flowers/
- **U.S. statehood commemorative stamps** (USPS), which usually show a state landmark. General reference for adding the capitol. Example: Colorado statehood stamp release, https://about.usps.com/newsroom/national-releases/2026/0124-usps-issues-new-stamp-celebrating-150-years-of-colorado-statehood.htm

- **U.S. license plates** (License plates look): each state's current standard passenger plate, used for its colors, layout, slogan and the kind of graphic it carries (anchor and waves, tree, rainbow, flag, rock profile, pine and star, state outline). Source: Wikipedia, "United States license plate designs and serial formats", https://en.wikipedia.org/wiki/United_States_license_plate_designs_and_serial_formats. Some states claim copyright or trademark on plate artwork, so every graphic is redrawn in simplified form, not traced. Slogans are short state phrases. State flags drawn on plates (Maryland, South Carolina) are simplified versions of public state symbols. Left out on purpose: Wyoming's bucking horse and rider (a state trademark) and New Mexico's Zia sun (sacred to Zia Pueblo). Where a plate has no slogan of its own, the state's nickname is printed instead (marked `nick` in `js/art-plates.js`).

- **U.S. fair ribbon colors** (Fair ribbons look): placing colors (1st blue, 2nd red, 3rd white, 4th yellow, 5th pink) and champion rosettes (grand champion purple and gold, reserve purple and rose). Sources: Trophy Central, "Blue Ribbon Brilliance", https://www.trophycentral.com/blog-blue-ribbon-brilliance.html ; Purdue Extension, Floyd County 4-H ribbon placing, https://www.extension.purdue.edu/county/floyd/4h/ribbon-placing.pdf . Green for honorable mention is a common convention; "Best in show", "Sweepstakes", "Hall of fame" and "Supreme champion" awards in the game are made up. Rosettes are drawn from scratch, after reference photos Jen shared (a State Fair of Texas rosette and a set of Kentucky fair ribbons) for the one-color fluted rosette, two streamers and gold stamping. Those photos are reference only and are not in the game. The gold badge on each rosette is an original emblem, not an official state seal; see "Fair ribbon badges" below.

- **The Scrambled States of America**, by Laurie Keller (Henry Holt, 1998): a few achievements nod to its story. No text or art from the book is used, and the achievement icons are original.

## State facts
| Data | Source |
|---|---|
| State birds | Wikipedia, "List of U.S. state birds": https://en.wikipedia.org/wiki/List_of_U.S._state_birds and https://simple.wikipedia.org/wiki/List_of_U.S._state_birds |
| Connecticut state bird (American robin) | Connecticut State Library / CT.gov, "The State Bird": https://portal.ct.gov/about/state-symbols/the-state-bird |
| State flowers | Wikipedia, "List of U.S. state and territory flowers": https://en.wikipedia.org/wiki/List_of_U.S._state_and_territory_flowers |
| Statehood years (plate numbers) and dates (birthday achievements) | Wikipedia, "List of U.S. states by date of admission to the Union": https://en.wikipedia.org/wiki/List_of_U.S._states_by_date_of_admission_to_the_Union |
| Dates the provinces and territories joined Canada (birthday achievements) | Wikipedia, "Provinces and territories of Canada": https://en.wikipedia.org/wiki/Provinces_and_territories_of_Canada |
| State nicknames | Wikipedia, "List of U.S. state and territory nicknames": https://en.wikipedia.org/wiki/List_of_U.S._state_and_territory_nicknames |
| State mottos | Wikipedia, "List of U.S. state and territory mottos": https://en.wikipedia.org/wiki/List_of_U.S._state_and_territory_mottos. Two are not official: Washington's "Al-ki", and Georgia's, which comes from its seal. |
| State capitals | Wikipedia, "List of capitals in the United States": https://en.wikipedia.org/wiki/List_of_capitals_in_the_United_States |
| Capitol building names | Wikipedia, "List of state and territorial capitols in the United States": https://en.wikipedia.org/wiki/List_of_state_and_territorial_capitols_in_the_United_States |

**Not yet sourced, check before shipping:** how each capitol looks (dome color and style), for all 50 states. These came from general knowledge, not a source I read. State government sites are the best place to check.

The fun facts (`js/state-facts.js`) were checked against Wikipedia on December 29, 2026. Each state's sources are under [Fun facts](#fun-facts). Records and "most" claims can go out of date.

Wikipedia text is CC BY-SA 4.0. Facts themselves aren't copyrighted, but crediting Wikipedia is good practice.

## Fonts (all from Google Fonts, SIL Open Font License 1.1)
Designers as listed on each font's Google Fonts page; confirm there before printing the credits.
| Font | Where it's used | Designer |
|---|---|---|
| Zilla Slab | Passport titles and stamp lettering | Typotheque, for Mozilla |
| IBM Plex Sans Condensed | Passport interface | Mike Abbink, Bold Monday, for IBM |
| Oswald | License plate lettering | Vernon Adams |
| Overpass | License plate interface | Delve Withrington, for Red Hat |
| Rye | Fair ribbon titles | Nicole Fally |
| Nunito | Flag marbles and fair ribbon interface | Vernon Adams |
| Ultra, Alfa Slab One, Lato, Work Sans | Fair ribbons studio options | Astigmatic; JM Solé; Łukasz Dziedzic; Wei Huang |
| Patua One | Park patch titles | LatinoType |
| Karla | Park patch interface | Jonathan Pinhorn |
| Bodoni Moda, Libre Franklin, Courier Prime, Archivo Narrow, Inter | Passport look studio only (options not chosen) | Owen Earl; Impallari Type; Alan Dague-Greene; Omnibus-Type; Rasmus Andersson |
| Special Elite | Stamp postcard titles and lettering | Astigmatic |
| Libre Caslon Text | Stamp postcard interface | Impallari Type |
| Baloo 2 | Flag marbles titles | Ek Type |
| Fredoka | Ideas page only | Milena Brandão |

## Code
- **Matter.js** 0.19.0, physics engine, MIT License, by Liam Brummitt: https://brm.io/matter-js/ (loaded from cdnjs)

- **poly-decomp** 0.3.0, splits state outlines into convex parts for the physics, MIT License, by Stefan Hedman: https://github.com/schteppe/poly-decomp.js (loaded from jsDelivr)

## Flags, outlines and music
- **Flag images** (`assets/`): Wikimedia Commons, fetched by `download-flags.js`, which lists the exact file for each place. Checked on Commons on December 29, 2026: 94 of the 95 are public domain. Mississippi's is copyrighted but free to use, no credit required: designed by Rocky Vaughn, Sue Anna Joe, Dominique Pugh, Clay Moss, Kara Giles and Micah Whitson, https://commons.wikimedia.org/wiki/File:Flag_of_Mississippi.svg. Most also carry Commons' "insignia" note: separate from copyright, some places have rules about using official symbols.
- **State and province outlines** (`js/state-shapes.js`): simplified by `download-state-shapes.js` from
  - U.S.: `us-states.json` from D3 by Michael Bostock, BSD 3-Clause License (notice at the end of this file), https://github.com/d3/d3. Downloaded through PublicaMundi MappingAPI, https://github.com/PublicaMundi/MappingAPI, which has no license of its own.
  - Canada and Mexico: Natural Earth 5.1.2, public domain, https://www.naturalearthdata.com/
- **Ambient music:** synthesized live in code (`js/audio.js`), nothing to credit outside.

## Art details per look

### Fair ribbon badges
Each ribbon's gold badge shows one symbol taken from that state's seal plus its motto, redrawn simply as original art. They are not the official seals (Maine, for example, bars commercial use of its seal or any copy without the governor's written permission).
- Seal symbols: Stacker, "State seals, decoded" — https://stacker.com/stories/news/state-seals-decoded-motifs-symbolize-each-state-across-america
- Checked against each seal's own Wikipedia page where Stacker was vague (Pennsylvania's plow, Wyoming's lamps, Idaho's elk, Minnesota's current loon seal, and others)
- Seal-use laws checked: Maine 1 M.R.S. §204 (https://legislature.maine.gov/legis/statutes/1/title1sec204.html), Vermont 13 V.S.A. §1904a (https://legislature.vermont.gov/statutes/section/13/045/01904a)
- Massachusetts: seal is under review for replacement, so the badge uses only its star and no motto.

### Park patches look
Each patch shows an original stitched scene of a place the state is known for. No real patch art is copied, and the National Park Service arrowhead shape is avoided because it is a registered emblem.
- Patch construction (twill, full vs. partial embroidery, merrowed vs. hot-cut edge): A-B Emblem, "Parts of a patch" — https://custompatches.abemblem.com/parts-of-a-patch/
- Park patch history and typical scenery: The Dyrt, history of national park patches — https://thedyrt.com/magazine/lifestyle/national-park-patches-history/
- Scene places: every place name and the state it is in was checked against its Wikipedia article (for example https://en.wikipedia.org/wiki/Indiana_Dunes_National_Park). The place for each state is listed in `js/art-patches.js`. The scenes themselves are simple drawings from general knowledge, not from a photo. Two are general scenes, not one place: South Carolina's palmetto and crescent, and Maine's rocky coast. Not checked: Hawaii's volcano and palms.

### Stamp postcards
Each card shows a rubber stamp of a place in the state. No photo is shown in the game.
- **45 stamps are original drawings** made from general knowledge, with no photo behind them: every state except the 5 below. Their places were checked against Wikipedia and are listed in `js/art-postcards.js`.
- **5 stamps are simplified, recolored drawings of these Wikimedia Commons photos.** Four are CC BY, which asks for the credit below; Maryland's is CC0.
- Redrawn Dec 29, 2026: the prototype's New Hampshire, Vermont, Massachusetts, Hawaii, West Virginia, South Carolina and Maine stamps were based on CC BY-SA photos. They were replaced with new drawings that show a different scene or viewpoint, so no stamp is based on a share-alike photo.

| State | Place | Photo (Wikimedia Commons file) | Author | License |
|---|---|---|---|---|
| RI | Claiborne Pell (Newport) Bridge | Claiborne_Pell_Bridge_-_Newport_RI_(41825019750).jpg | FaceMePLS | CC BY 2.0 |
| DE | Cape Henlopen fire control towers | Fire_Control_Towers_-_Cape_Henlopen_State_Park_(52528724378).jpg | Andrew Parlette | CC BY 2.0 |
| CT | State Capitol, Hartford | Connecticut_State_Capitol,_Hartford.jpg | jglazer75 | CC BY 2.0 |
| NJ | Delaware Water Gap (from Mount Minsi, PA side) | Delaware_Water_Gap.jpg | Nicholas (Flickr), uploaded by CPacker | CC BY 2.0 |
| MD | Annapolis harbor | Annapolis_harbor.jpg | Bernini123 | CC0 |

File pages: https://commons.wikimedia.org/wiki/File:<file name>. Licenses: CC BY 2.0 https://creativecommons.org/licenses/by/2.0/, CC0 https://creativecommons.org/publicdomain/zero/1.0/.
Checked Dec 29, 2026: author and license match each file's Commons page, and each stamp was compared with its photo. Full statehood dates are from the Wikipedia admission list already cited above.

## Achievements
Birds, flowers, seal symbols, plates and places in the theme achievements come from the sources above. The rest were checked against Wikipedia on December 29, 2026:
- Roads and trails: [Interstate 95](https://en.wikipedia.org/wiki/Interstate_95), [Interstate 90](https://en.wikipedia.org/wiki/Interstate_90), [U.S. Route 66](https://en.wikipedia.org/wiki/U.S._Route_66), [Appalachian Trail](https://en.wikipedia.org/wiki/Appalachian_Trail), [Speed limits in the United States](https://en.wikipedia.org/wiki/Speed_limits_in_the_United_States)
- Borders and places: [Tennessee](https://en.wikipedia.org/wiki/Tennessee), [Maine](https://en.wikipedia.org/wiki/Maine), [Four Corners](https://en.wikipedia.org/wiki/Four_Corners), [Yellowstone National Park](https://en.wikipedia.org/wiki/Yellowstone_National_Park), [The Maritimes](https://en.wikipedia.org/wiki/Maritimes)
- Days: [Groundhog Day](https://en.wikipedia.org/wiki/Groundhog_Day), [Mardi Gras](https://en.wikipedia.org/wiki/Mardi_Gras), [Thanksgiving](https://en.wikipedia.org/wiki/Thanksgiving_(United_States)), [Canada Day](https://en.wikipedia.org/wiki/Canada_Day). Mardi Gras is worked out with the Anonymous Gregorian algorithm in [Date of Easter](https://en.wikipedia.org/wiki/Date_of_Easter).
- Other: [Michigan–Ohio State football rivalry](https://en.wikipedia.org/wiki/Michigan%E2%80%93Ohio_State_football_rivalry), [Flag of Ohio](https://en.wikipedia.org/wiki/Flag_of_Ohio), [State fair](https://en.wikipedia.org/wiki/State_fair) (Minnesota and Texas)

**Not sourced, from general knowledge:** the food pairings and rivalries (cheese, barbecue, lobster and beef, peaches, king cake), the Iowa State Fair, the casino, racing and Disney pairs, and what's on each state flag.

## Fun facts

Wikipedia pages, in theme order: License plates, Fair ribbons, Park patches, Stamp postcards, Flag marbles. The Passport facts are the original one-liners, checked against each state's own page, its capitol's page, its license plate page and the lists above.

- **Rhode Island**: [Slater Mill](https://en.wikipedia.org/wiki/Slater_Mill); [Coffee milk](https://en.wikipedia.org/wiki/Coffee_milk); [Mohegan Bluffs](https://en.wikipedia.org/wiki/Mohegan_Bluffs); [The Breakers](https://en.wikipedia.org/wiki/The_Breakers); [Flag of Rhode Island](https://en.wikipedia.org/wiki/Flag_of_Rhode_Island)
- **Delaware**: [Vehicle registration plates of Delaware](https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Delaware); [Cecile Steele](https://en.wikipedia.org/wiki/Cecile_Steele); [Atlantic horseshoe crab](https://en.wikipedia.org/wiki/Atlantic_horseshoe_crab); [Fort Miles](https://en.wikipedia.org/wiki/Fort_Miles); [Flag of Delaware](https://en.wikipedia.org/wiki/Flag_of_Delaware)
- **Connecticut**: [Speed limit](https://en.wikipedia.org/wiki/Speed_limit); [Louis' Lunch](https://en.wikipedia.org/wiki/Louis%27_Lunch); [Dinosaur State Park and Arboretum](https://en.wikipedia.org/wiki/Dinosaur_State_Park_and_Arboretum); [Mark Twain House](https://en.wikipedia.org/wiki/Mark_Twain_House); [Flag of Connecticut](https://en.wikipedia.org/wiki/Flag_of_Connecticut)
- **New Jersey**: [Drive-in theater](https://en.wikipedia.org/wiki/Drive-in_theater); [Elizabeth Coleman White](https://en.wikipedia.org/wiki/Elizabeth_Coleman_White); [Pine Barrens (New Jersey)](https://en.wikipedia.org/wiki/Pine_Barrens_%28New_Jersey%29); [Monopoly (game)](https://en.wikipedia.org/wiki/Monopoly_%28game%29); [Flag of New Jersey](https://en.wikipedia.org/wiki/Flag_of_New_Jersey)
- **New Hampshire**: [Mount Washington Auto Road](https://en.wikipedia.org/wiki/Mount_Washington_Auto_Road); [List of U.S. state foods](https://en.wikipedia.org/wiki/List_of_U.S._state_foods); [Mount Washington](https://en.wikipedia.org/wiki/Mount_Washington); [Old Man of the Mountain](https://en.wikipedia.org/wiki/Old_Man_of_the_Mountain); [Flag of New Hampshire](https://en.wikipedia.org/wiki/Flag_of_New_Hampshire)
- **Vermont**: [Billboard](https://en.wikipedia.org/wiki/Billboard); [Maple syrup](https://en.wikipedia.org/wiki/Maple_syrup); [Long Trail](https://en.wikipedia.org/wiki/Long_Trail); [Ben & Jerry's](https://en.wikipedia.org/wiki/Ben_%26_Jerry%27s); [Vermont Republic](https://en.wikipedia.org/wiki/Vermont_Republic)
- **Massachusetts**: [Tremont Street subway](https://en.wikipedia.org/wiki/Tremont_Street_subway); [Chocolate chip cookie](https://en.wikipedia.org/wiki/Chocolate_chip_cookie); [Cape Cod National Seashore](https://en.wikipedia.org/wiki/Cape_Cod_National_Seashore); [Basketball](https://en.wikipedia.org/wiki/Basketball); [Flag of Massachusetts](https://en.wikipedia.org/wiki/Flag_of_Massachusetts)
- **Hawaii**: [Interstate H-1](https://en.wikipedia.org/wiki/Interstate_H-1); [Kona coffee](https://en.wikipedia.org/wiki/Kona_coffee); [Mauna Kea](https://en.wikipedia.org/wiki/Mauna_Kea); [ʻIolani Palace](https://en.wikipedia.org/wiki/%CA%BBIolani_Palace); [Flag of Hawaii](https://en.wikipedia.org/wiki/Flag_of_Hawaii)
- **Maryland**: [National Road](https://en.wikipedia.org/wiki/National_Road); [Smith Island cake](https://en.wikipedia.org/wiki/Smith_Island_cake); [Assateague Island](https://en.wikipedia.org/wiki/Assateague_Island); [Fort McHenry](https://en.wikipedia.org/wiki/Fort_McHenry); [Flag of Maryland](https://en.wikipedia.org/wiki/Flag_of_Maryland)
- **West Virginia**: [New River Gorge Bridge](https://en.wikipedia.org/wiki/New_River_Gorge_Bridge); [Golden Delicious](https://en.wikipedia.org/wiki/Golden_Delicious); [New River Gorge National Park and Preserve](https://en.wikipedia.org/wiki/New_River_Gorge_National_Park_and_Preserve); [International Mother's Day Shrine](https://en.wikipedia.org/wiki/International_Mother%27s_Day_Shrine); [Flag of West Virginia](https://en.wikipedia.org/wiki/Flag_of_West_Virginia)
- **South Carolina**: [Best Friend of Charleston](https://en.wikipedia.org/wiki/Best_Friend_of_Charleston); [Charleston Tea Garden](https://en.wikipedia.org/wiki/Charleston_Tea_Garden); [Congaree National Park](https://en.wikipedia.org/wiki/Congaree_National_Park); [Angel Oak](https://en.wikipedia.org/wiki/Angel_Oak); [Flag of South Carolina](https://en.wikipedia.org/wiki/Flag_of_South_Carolina)
- **Maine**: [Chester Greenwood](https://en.wikipedia.org/wiki/Chester_Greenwood); [Maine](https://en.wikipedia.org/wiki/Maine); [Acadia National Park](https://en.wikipedia.org/wiki/Acadia_National_Park); [Portland Head Light](https://en.wikipedia.org/wiki/Portland_Head_Light); [Flag of Maine](https://en.wikipedia.org/wiki/Flag_of_Maine)
- **Indiana**: [Indianapolis 500](https://en.wikipedia.org/wiki/Indianapolis_500); [Orville Redenbacher](https://en.wikipedia.org/wiki/Orville_Redenbacher); [Indiana Dunes National Park](https://en.wikipedia.org/wiki/Indiana_Dunes_National_Park); [Santa Claus, Indiana](https://en.wikipedia.org/wiki/Santa_Claus,_Indiana); [Flag of Indiana](https://en.wikipedia.org/wiki/Flag_of_Indiana)
- **Kentucky**: [Bowling Green Assembly Plant](https://en.wikipedia.org/wiki/Bowling_Green_Assembly_Plant); [Colonel Sanders](https://en.wikipedia.org/wiki/Colonel_Sanders); [Mammoth Cave National Park](https://en.wikipedia.org/wiki/Mammoth_Cave_National_Park); [Kentucky Derby](https://en.wikipedia.org/wiki/Kentucky_Derby); [Flag of Kentucky](https://en.wikipedia.org/wiki/Flag_of_Kentucky)
- **Tennessee**: [Tow truck](https://en.wikipedia.org/wiki/Tow_truck); [Goo Goo Cluster](https://en.wikipedia.org/wiki/Goo_Goo_Cluster); [Great Smoky Mountains National Park](https://en.wikipedia.org/wiki/Great_Smoky_Mountains_National_Park); [Parthenon (Nashville)](https://en.wikipedia.org/wiki/Parthenon_%28Nashville%29); [Flag of Tennessee](https://en.wikipedia.org/wiki/Flag_of_Tennessee)
- **Virginia**: [Chesapeake Bay Bridge–Tunnel](https://en.wikipedia.org/wiki/Chesapeake_Bay_Bridge%E2%80%93Tunnel); [Round barn](https://en.wikipedia.org/wiki/Round_barn); [Great Stalacpipe Organ](https://en.wikipedia.org/wiki/Great_Stalacpipe_Organ); [List of presidents of the United States by home state](https://en.wikipedia.org/wiki/List_of_presidents_of_the_United_States_by_home_state); [Flag and seal of Virginia](https://en.wikipedia.org/wiki/Flag_and_seal_of_Virginia)
- **Ohio**: [Traffic light](https://en.wikipedia.org/wiki/Traffic_light); [Reynoldsburg, Ohio](https://en.wikipedia.org/wiki/Reynoldsburg,_Ohio); [Kelleys Island, Ohio](https://en.wikipedia.org/wiki/Kelleys_Island,_Ohio); [Rock and Roll Hall of Fame](https://en.wikipedia.org/wiki/Rock_and_Roll_Hall_of_Fame); [Flag of Ohio](https://en.wikipedia.org/wiki/Flag_of_Ohio)
- **Pennsylvania**: [Pennsylvania Turnpike](https://en.wikipedia.org/wiki/Pennsylvania_Turnpike); [Hershey, Pennsylvania](https://en.wikipedia.org/wiki/Hershey,_Pennsylvania); [Punxsutawney Phil](https://en.wikipedia.org/wiki/Punxsutawney_Phil); [Independence Hall](https://en.wikipedia.org/wiki/Independence_Hall); [Flag of Pennsylvania](https://en.wikipedia.org/wiki/Flag_of_Pennsylvania)
- **Mississippi**: [James Hardy (surgeon)](https://en.wikipedia.org/wiki/James_Hardy_%28surgeon%29); [Belzoni, Mississippi](https://en.wikipedia.org/wiki/Belzoni,_Mississippi); [Teddy bear](https://en.wikipedia.org/wiki/Teddy_bear); [Elvis Presley Birthplace](https://en.wikipedia.org/wiki/Elvis_Presley_Birthplace); [Flag of Mississippi](https://en.wikipedia.org/wiki/Flag_of_Mississippi)
- **Louisiana**: [Lake Pontchartrain Causeway](https://en.wikipedia.org/wiki/Lake_Pontchartrain_Causeway); [Tabasco sauce](https://en.wikipedia.org/wiki/Tabasco_sauce); [Atchafalaya Basin](https://en.wikipedia.org/wiki/Atchafalaya_Basin); [St. Charles Streetcar Line](https://en.wikipedia.org/wiki/St._Charles_Streetcar_Line); [Flag of Louisiana](https://en.wikipedia.org/wiki/Flag_of_Louisiana)
- **Alabama**: [Mary Anderson (inventor)](https://en.wikipedia.org/wiki/Mary_Anderson_%28inventor%29); [Boll Weevil Monument](https://en.wikipedia.org/wiki/Boll_Weevil_Monument); [Little River Canyon National Preserve](https://en.wikipedia.org/wiki/Little_River_Canyon_National_Preserve); [Saturn V](https://en.wikipedia.org/wiki/Saturn_V); [Mardi Gras in Mobile, Alabama](https://en.wikipedia.org/wiki/Mardi_Gras_in_Mobile,_Alabama)
- **Arkansas**: [Walmart](https://en.wikipedia.org/wiki/Walmart); [Arkansas](https://en.wikipedia.org/wiki/Arkansas); [Crater of Diamonds State Park](https://en.wikipedia.org/wiki/Crater_of_Diamonds_State_Park); [Hot Springs National Park](https://en.wikipedia.org/wiki/Hot_Springs_National_Park); [Flag of Arkansas](https://en.wikipedia.org/wiki/Flag_of_Arkansas)
- **North Carolina**: [Pepsi](https://en.wikipedia.org/wiki/Pepsi); [North Carolina](https://en.wikipedia.org/wiki/North_Carolina); [Mount Mitchell](https://en.wikipedia.org/wiki/Mount_Mitchell); [Biltmore Estate](https://en.wikipedia.org/wiki/Biltmore_Estate); [Flag of North Carolina](https://en.wikipedia.org/wiki/Flag_of_North_Carolina)
- **New York**: [Vehicle registration plates of New York](https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_New_York); [Buffalo wing](https://en.wikipedia.org/wiki/Buffalo_wing); [Adirondack Park](https://en.wikipedia.org/wiki/Adirondack_Park); [Statue of Liberty](https://en.wikipedia.org/wiki/Statue_of_Liberty); [Erie Canal](https://en.wikipedia.org/wiki/Erie_Canal)
- **Iowa**: [Iowa 80](https://en.wikipedia.org/wiki/Iowa_80); [Iowa State Fair](https://en.wikipedia.org/wiki/Iowa_State_Fair); [Effigy Mounds National Monument](https://en.wikipedia.org/wiki/Effigy_Mounds_National_Monument); [American Gothic](https://en.wikipedia.org/wiki/American_Gothic); [Iowa](https://en.wikipedia.org/wiki/Iowa)
- **Illinois**: [U.S. Route 66](https://en.wikipedia.org/wiki/U.S._Route_66); [Morton, Illinois](https://en.wikipedia.org/wiki/Morton,_Illinois); [Monks Mound](https://en.wikipedia.org/wiki/Monks_Mound); [Chicago River](https://en.wikipedia.org/wiki/Chicago_River); [Flag of Illinois](https://en.wikipedia.org/wiki/Flag_of_Illinois)
- **Wisconsin**: [Harley-Davidson](https://en.wikipedia.org/wiki/Harley-Davidson); [Limburger](https://en.wikipedia.org/wiki/Limburger); [Apostle Islands National Lakeshore](https://en.wikipedia.org/wiki/Apostle_Islands_National_Lakeshore); [House on the Rock](https://en.wikipedia.org/wiki/House_on_the_Rock); [Wisconsin](https://en.wikipedia.org/wiki/Wisconsin)
- **Florida**: [Daytona Beach and Road Course](https://en.wikipedia.org/wiki/Daytona_Beach_and_Road_Course); [Key lime pie](https://en.wikipedia.org/wiki/Key_lime_pie); [American crocodile](https://en.wikipedia.org/wiki/American_crocodile); [St. Augustine, Florida](https://en.wikipedia.org/wiki/St._Augustine,_Florida); [Flag of Florida](https://en.wikipedia.org/wiki/Flag_of_Florida)
- **Missouri**: [Interstate Highway System](https://en.wikipedia.org/wiki/Interstate_Highway_System); [Ice cream cone](https://en.wikipedia.org/wiki/Ice_cream_cone); [Missouri](https://en.wikipedia.org/wiki/Missouri); [Gateway Arch](https://en.wikipedia.org/wiki/Gateway_Arch); [Flag of Missouri](https://en.wikipedia.org/wiki/Flag_of_Missouri)
- **Oklahoma**: [Parking meter](https://en.wikipedia.org/wiki/Parking_meter); [List of Oklahoma state symbols](https://en.wikipedia.org/wiki/List_of_Oklahoma_state_symbols); [Great Salt Plains State Park](https://en.wikipedia.org/wiki/Great_Salt_Plains_State_Park); [Blue Whale of Catoosa](https://en.wikipedia.org/wiki/Blue_Whale_of_Catoosa); [Flag of Oklahoma](https://en.wikipedia.org/wiki/Flag_of_Oklahoma)
- **Washington**: [Evergreen Point Floating Bridge](https://en.wikipedia.org/wiki/Evergreen_Point_Floating_Bridge); [Washington (state)](https://en.wikipedia.org/wiki/Washington_%28state%29); [Mount St. Helens](https://en.wikipedia.org/wiki/Mount_St._Helens); [Space Needle](https://en.wikipedia.org/wiki/Space_Needle); [Flag of Washington](https://en.wikipedia.org/wiki/Flag_of_Washington)
- **Georgia**: [Coca-Cola](https://en.wikipedia.org/wiki/Coca-Cola); [Vidalia onion](https://en.wikipedia.org/wiki/Vidalia_onion); [Okefenokee Swamp](https://en.wikipedia.org/wiki/Okefenokee_Swamp); [Squares of Savannah, Georgia](https://en.wikipedia.org/wiki/Squares_of_Savannah,_Georgia); [Flag of Georgia (U.S. state)](https://en.wikipedia.org/wiki/Flag_of_Georgia_%28U.S._state%29)
- **Michigan**: [M-1 (Michigan highway)](https://en.wikipedia.org/wiki/M-1_%28Michigan_highway%29); [Battle Creek, Michigan](https://en.wikipedia.org/wiki/Battle_Creek,_Michigan); [Michigan](https://en.wikipedia.org/wiki/Michigan); [Mackinac Island](https://en.wikipedia.org/wiki/Mackinac_Island); [Flag of Michigan](https://en.wikipedia.org/wiki/Flag_of_Michigan)
- **North Dakota**: [Rugby, North Dakota](https://en.wikipedia.org/wiki/Rugby,_North_Dakota); [North Dakota](https://en.wikipedia.org/wiki/North_Dakota); [Theodore Roosevelt National Park](https://en.wikipedia.org/wiki/Theodore_Roosevelt_National_Park); [World's Largest Buffalo](https://en.wikipedia.org/wiki/World%27s_Largest_Buffalo); [Flag of North Dakota](https://en.wikipedia.org/wiki/Flag_of_North_Dakota)
- **South Dakota**: [Sturgis Motorcycle Rally](https://en.wikipedia.org/wiki/Sturgis_Motorcycle_Rally); [Corn Palace](https://en.wikipedia.org/wiki/Corn_Palace); [Sue (dinosaur)](https://en.wikipedia.org/wiki/Sue_%28dinosaur%29); [Mount Rushmore](https://en.wikipedia.org/wiki/Mount_Rushmore); [Flag of South Dakota](https://en.wikipedia.org/wiki/Flag_of_South_Dakota)
- **Nebraska**: [Carhenge](https://en.wikipedia.org/wiki/Carhenge); [Kool-Aid](https://en.wikipedia.org/wiki/Kool-Aid); [Sandhill crane](https://en.wikipedia.org/wiki/Sandhill_crane); [Chimney Rock National Historic Site](https://en.wikipedia.org/wiki/Chimney_Rock_National_Historic_Site); [Flag of Nebraska](https://en.wikipedia.org/wiki/Flag_of_Nebraska)
- **Kansas**: [Amelia Earhart](https://en.wikipedia.org/wiki/Amelia_Earhart); [Pizza Hut](https://en.wikipedia.org/wiki/Pizza_Hut); [Tallgrass Prairie National Preserve](https://en.wikipedia.org/wiki/Tallgrass_Prairie_National_Preserve); [Cawker City, Kansas](https://en.wikipedia.org/wiki/Cawker_City,_Kansas); [Flag of Kansas](https://en.wikipedia.org/wiki/Flag_of_Kansas)
- **Idaho**: [Arco, Idaho](https://en.wikipedia.org/wiki/Arco,_Idaho); [Idaho](https://en.wikipedia.org/wiki/Idaho); [Hells Canyon](https://en.wikipedia.org/wiki/Hells_Canyon); [Shoshone Falls](https://en.wikipedia.org/wiki/Shoshone_Falls); [Emma Edwards Green](https://en.wikipedia.org/wiki/Emma_Edwards_Green)
- **Utah**: [Craig Breedlove](https://en.wikipedia.org/wiki/Craig_Breedlove); [Jell-O](https://en.wikipedia.org/wiki/Jell-O); [Arches National Park](https://en.wikipedia.org/wiki/Arches_National_Park); [Great Salt Lake](https://en.wikipedia.org/wiki/Great_Salt_Lake); [Flag of Utah](https://en.wikipedia.org/wiki/Flag_of_Utah)
- **Minnesota**: [Rollerblade](https://en.wikipedia.org/wiki/Rollerblade); [Honeycrisp](https://en.wikipedia.org/wiki/Honeycrisp); [Lake Itasca](https://en.wikipedia.org/wiki/Lake_Itasca); [Mall of America](https://en.wikipedia.org/wiki/Mall_of_America); [Flag of Minnesota](https://en.wikipedia.org/wiki/Flag_of_Minnesota)
- **Wyoming**: [Bucking Horse and Rider](https://en.wikipedia.org/wiki/Bucking_Horse_and_Rider); [Jackalope](https://en.wikipedia.org/wiki/Jackalope); [Yellowstone National Park](https://en.wikipedia.org/wiki/Yellowstone_National_Park); [Devils Tower](https://en.wikipedia.org/wiki/Devils_Tower); [Wyoming](https://en.wikipedia.org/wiki/Wyoming)
- **Oregon**: [Filling station](https://en.wikipedia.org/wiki/Filling_station); [Hazelnut](https://en.wikipedia.org/wiki/Hazelnut); [Crater Lake](https://en.wikipedia.org/wiki/Crater_Lake); [Mill Ends Park](https://en.wikipedia.org/wiki/Mill_Ends_Park); [Flag of Oregon](https://en.wikipedia.org/wiki/Flag_of_Oregon)
- **Colorado**: [Mount Blue Sky Scenic Byway](https://en.wikipedia.org/wiki/Mount_Blue_Sky_Scenic_Byway); [Cheeseburger](https://en.wikipedia.org/wiki/Cheeseburger); [Great Sand Dunes National Park and Preserve](https://en.wikipedia.org/wiki/Great_Sand_Dunes_National_Park_and_Preserve); [Cliff Palace](https://en.wikipedia.org/wiki/Cliff_Palace); [Flag of Colorado](https://en.wikipedia.org/wiki/Flag_of_Colorado)
- **Nevada**: [U.S. Route 50 in Nevada](https://en.wikipedia.org/wiki/U.S._Route_50_in_Nevada); [Buffet](https://en.wikipedia.org/wiki/Buffet); [Prometheus (tree)](https://en.wikipedia.org/wiki/Prometheus_%28tree%29); [Welcome to Fabulous Las Vegas sign](https://en.wikipedia.org/wiki/Welcome_to_Fabulous_Las_Vegas_sign); [Nevada](https://en.wikipedia.org/wiki/Nevada)
- **Arizona**: [London Bridge (Lake Havasu City)](https://en.wikipedia.org/wiki/London_Bridge_%28Lake_Havasu_City%29); [Chimichanga](https://en.wikipedia.org/wiki/Chimichanga); [Grand Canyon](https://en.wikipedia.org/wiki/Grand_Canyon); [Meteor Crater](https://en.wikipedia.org/wiki/Meteor_Crater); [Flag of Arizona](https://en.wikipedia.org/wiki/Flag_of_Arizona)
- **New Mexico**: [Truth or Consequences, New Mexico](https://en.wikipedia.org/wiki/Truth_or_Consequences,_New_Mexico); [New Mexican cuisine](https://en.wikipedia.org/wiki/New_Mexican_cuisine); [White Sands National Park](https://en.wikipedia.org/wiki/White_Sands_National_Park); [Santa Fe, New Mexico](https://en.wikipedia.org/wiki/Santa_Fe,_New_Mexico); [Albuquerque International Balloon Fiesta](https://en.wikipedia.org/wiki/Albuquerque_International_Balloon_Fiesta)
- **Montana**: [Speed limits in the United States](https://en.wikipedia.org/wiki/Speed_limits_in_the_United_States); [Montana](https://en.wikipedia.org/wiki/Montana); [Triple Divide Peak (Montana)](https://en.wikipedia.org/wiki/Triple_Divide_Peak_%28Montana%29); [Battle of the Little Bighorn](https://en.wikipedia.org/wiki/Battle_of_the_Little_Bighorn); [Loma, Montana](https://en.wikipedia.org/wiki/Loma,_Montana)
- **California**: [Arroyo Seco Parkway](https://en.wikipedia.org/wiki/Arroyo_Seco_Parkway); [Almond](https://en.wikipedia.org/wiki/Almond); [Hyperion (tree)](https://en.wikipedia.org/wiki/Hyperion_%28tree%29); [Golden Gate Bridge](https://en.wikipedia.org/wiki/Golden_Gate_Bridge); [Flag of California](https://en.wikipedia.org/wiki/Flag_of_California)
- **Texas**: [Texas State Highway 130](https://en.wikipedia.org/wiki/Texas_State_Highway_130); [Dr Pepper](https://en.wikipedia.org/wiki/Dr_Pepper); [Bracken Cave](https://en.wikipedia.org/wiki/Bracken_Cave); [Battle of the Alamo](https://en.wikipedia.org/wiki/Battle_of_the_Alamo); [Republic of Texas](https://en.wikipedia.org/wiki/Republic_of_Texas)
- **Alaska**: [Juneau, Alaska](https://en.wikipedia.org/wiki/Juneau,_Alaska); [Alaska State Fair](https://en.wikipedia.org/wiki/Alaska_State_Fair); [Denali](https://en.wikipedia.org/wiki/Denali); [Alaska Purchase](https://en.wikipedia.org/wiki/Alaska_Purchase); [Flag of Alaska](https://en.wikipedia.org/wiki/Flag_of_Alaska)

## D3 license
For the U.S. state outlines.

```
Copyright (c) 2012, Michael Bostock
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

* The name Michael Bostock may not be used to endorse or promote products
  derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL MICHAEL BOSTOCK BE LIABLE FOR ANY DIRECT,
INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING,
BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING
NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE,
EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```
