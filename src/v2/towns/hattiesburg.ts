// Hattiesburg content for storefront v2 ("shop by place"). Moved verbatim from src/v2/data.ts.
// Every history line here is sourced; sources are listed on each place page and in /about.
import { FREE_SHIP, HOLIDAY_CUTOFF, type Place, type Pair, type Faq, type TownContent, type Blank } from '../shared';
import productImages from '../product-images.json';
import opaqueImages from '../opaque-images.json';

const PLACES: Place[] = [
  {
    slug: 'beverly-drive-in',
    name: 'Beverly Drive-In Theatre',
    short: 'Beverly Drive-In',
    era: '1948–2005',
    line: 'Double features under the pines on Highway 49.',
    story: [
      'The Beverly Drive-In Theatre opened on May\u00a029, 1948, and ran until 1987. It reopened in 2001; Hurricane Katrina badly damaged it in 2005 and it never recovered.',
      'The Beverly was listed on the National Register of Historic Places in 2008. A fire destroyed what was left in 2010, and the site is now the Village at the Beverly apartments.',
      // [Q181] Wikipedia: Beverly Drive-In Theatre (read 2026-12-11 in the built-in browser; cites the NRHP registration form and Cinema Treasures)
      'The main screen measured 105 by 75 feet, with paved parking for 500 cars, and the back of the screen tower carried the Beverly name in neon with a moon and shooting stars. The original owners built their home beneath the main screen, and the theatre was named for one of their daughters. A second screen, 80 by 40 feet, was added in March 1979.',
      // [Q307] Hattiesburg American clippings with the pairs sources: a submitted photo stamped April 17, 1960, and the story beside it (after 2001)
      'In April 1960 the Beverly opened a putting course in front of the screen tower; a photo stamped April 17, 1960, shows customers playing it under the lights two days after it opened. After the 2001 reopening, a Hattiesburg American story counted the Beverly as one of only four drive-ins still operating in Mississippi, with those in Iuka, Guntown and Pontotoc.',
      'By 2005 the Beverly was the oldest drive-in still operating in Mississippi. In 2007 the Mississippi Heritage Trust named it one of the ten most endangered historic places in the state.',
      'Our lettering is redrawn from the theatre\'s marquee script.',
    ],
    facts: [
      { k: 'Opened', v: 'May 29, 1948' },
      { k: 'Main screen', v: '105 × 75 ft, 500 cars' },
      { k: 'Putting course', v: 'April 1960' },
      { k: 'Second screen', v: 'March 1979' },
      { k: 'National Register', v: '2008' },
      { k: 'Today', v: 'Village at the Beverly apartments' },
    ],
    sources: [
      { label: 'Wikipedia: Beverly Drive-In Theatre', url: 'https://en.wikipedia.org/wiki/Beverly_Drive-In_Theatre' },
      { label: 'Mississippi Dept. of Archives and History, historic resources database' },
      { label: 'National Park Service, National Register record 08000761 (5320 U.S. Hwy 49 S.)', url: 'https://npgallery.nps.gov/AssetDetail/NRIS/08000761' },
      { label: 'Hattiesburg American: putting-course photo, April 17, 1960, and a story on the 2001 reopening' },
      { label: 'MultifamilyBiz, May 25, 2016: the Village at the Beverly apartments open on the site', url: 'https://www.multifamilybiz.com/news/6946/site_of_former_drivein_theater_becomes_apartment_c' },
    ],
    seoTitle: 'Beverly Drive-In Theatre, Hattiesburg (1948–2005)',
    seoDescription: 'The Beverly Drive-In Theatre, 5320 U.S. Hwy 49 S., Hattiesburg: opened May 29, 1948, closed after Katrina in 2005. Our tee is redrawn from its marquee script.',
    prefixes: ['beverly-drive-in'],
    tile: 'beverly-drive-in', tone: '#14171c', ink: '#f4ecdd',
  },
  {
    slug: 'cloverleaf-mall',
    name: 'Cloverleaf Mall',
    short: 'Cloverleaf Mall',
    era: 'Opened 1974',
    line: 'Records at Camelot, jeans at Britches.',
    seoTitle: 'Cloverleaf Mall, Hattiesburg MS: Stores, Food Court, Cinema',
    // GSC 28 days to Dec 21: 'cloverleaf center' 0/1 pos 10, 'cloverleaf center photos' 0/1 pos 6 (Q354)
    seoDescription: 'Cloverleaf Mall, now Cloverleaf Center: Hattiesburg\'s first enclosed mall (1974). Sears, Penney\'s, Waldoff\'s, Camelot Music, Mississippi Britches, the food court.',
    story: [
      'Cloverleaf Mall opened in 1974 at Broadway Drive and U.S. Highway 49. It was Hattiesburg\'s first enclosed, air-conditioned shopping mall, and Sears, J.C. Penney, Fine Brothers, Waldoff\'s and The Vogue moved out from downtown to fill it.',
      'Camelot Music opened at Cloverleaf Mall in 1974 and appears in the mall\'s grand-opening tenant list. Our Camelot pieces follow the 1974 storefront sign and the chain\'s 1970s paper bag, with its red-and-blue rainbow arch.',
      'Mississippi Britches was the mall\'s jeans and clothing store. Its logotype is redrawn from the store\'s 1987 newspaper ad.',
      'The mall had its own movie house. The ABC Cinema Twin opened there on May 31, 1974 with “Huckleberry Finn” and “The Sting”, seating 500 and 350. It became a three-screen theater on May 13, 1983, was a discount house by 1995, and closed on Dec. 1, 2004.',
      'A 1989 renovation added store space and a food court, and Hattiesburg\'s first Chick-fil-A opened in the mall that year. Turtle Creek Mall opened across town in 1994. Sears, J.C. Penney and Chick-fil-A all moved there, and the last Waldoff\'s closed the same year. The building is now called Cloverleaf Center.',
    ],
    facts: [
      { k: 'Camelot Music opened', v: '1974' },
      { k: 'Camelot address, 1995', v: '999 Broadway (Cloverleaf Mall)' },
      { k: 'Britches ad', v: '1987' },
      { k: 'Mall cinema', v: '1974 to 2004' },
    ],
    sources: [
      { label: 'Cloverleaf Mall grand-opening ad, Hattiesburg American, Aug. 27, 1974, p. 25 (Camelot Music in the tenant list)' },
      { label: 'Camelot Music corporate store list, Mar. 15, 1995: store #38, Cloverleaf Mall, 999 Broadway' },
      { label: 'Mississippi Britches newspaper ad, 1987 (clipping)' },
      { label: 'Mississippi Secretary of State, bicentennial timeline: Cloverleaf Mall opened in 1974 (the page is no longer online as of Nov. 29, 2026)' },
      { label: 'Cinema Treasures: Cloverleaf Mall Cinema 3', url: 'https://cinematreasures.org/theaters/16126' },
      { label: 'City of Hattiesburg comprehensive plan, chapter 7: the 1974 opening and the stores that left downtown', url: 'https://www.hattiesburgms.com/wp-content/uploads/chapter-7-land-use-and-development.pdf' },
      { label: 'Hattiesburg Memory, a local-history wiki: Cloverleaf Center (past stores, the 1989 renovation)', url: 'https://hattiesburgmemory.org/wiki/Cloverleaf_Center' },
      { label: 'Same wiki: Chick-fil-A (1989, moved 1994)', url: 'https://hattiesburgmemory.org/wiki/Chick-fil-A' },
      { label: 'Same wiki: Waldoff\'s', url: 'https://hattiesburgmemory.org/wiki/Waldoff%27s' },
    ],
    list: {
      h: 'Stores people remember at Cloverleaf Mall',
      intro: 'From Hattiesburg Memory, the local-history wiki, and the sources below. It is not a full directory, and the stores were not all there at once.',
      items: [
        { n: 'Camelot Music', t: 'Records and tapes, from 1974', slug: 'camelot-music' },
        { n: 'Mississippi Britches', t: 'Jeans and clothing', slug: 'mississippi-britches' },
        { n: 'Department stores', t: 'Sears, J.C. Penney, McRae\'s, Waldoff\'s, Fine Brothers' },
        { n: 'Clothing and shoes', t: 'The Vogue, Kate and Carter (children\'s), Randy Price & Company (from 1986), Smart Shoe Store' },
        { n: 'Other shops', t: 'KB Toys, Radio Shack, Bookland, Gordon\'s Jewelers, K&B Pharmacy, Happi Cook, Happi Names' },
        { n: 'Places to eat (food court from 1989)', t: 'Chick-fil-A (from 1989), Sbarro, Orange Julius, Karmelkorn, Morrison\'s Cafeteria' },
        { n: 'Cinema', t: 'Two screens in 1974, three from 1983, closed Dec. 1, 2004' },
      ],
    },
    prefixes: ['camelot-music', 'mississippi-britches'],
    tile: 'cloverleaf-mall', tone: '#f6f1e6', ink: '#1e1a16',
    note: 'Not affiliated with any current owner of the Camelot Music or Mississippi Britches names.',
  },
  {
    slug: 'hub-city-drag-raceway',
    name: 'Hub City Drag Raceway',
    short: 'Hub City Drag Raceway',
    // Google suggests "hub city dragway hattiesburg ms", "hub city dragway photos", "hattiesburg drag strip" (2026-12-15)
    seoTitle: 'Hub City Dragway, Hattiesburg MS: Drag Raceway, 1964–2018',
    seoDescription: 'Hub City Drag Raceway, later Hub City Dragway, on Eatonville Road north of Hattiesburg: opened Sept. 20, 1964, closed in 2018. Its owners, years and races.',
    era: '1964–2018',
    line: '“FORD vs. CHEVY!” three miles north on I-59.',
    story: [
      'Hub City Drag Raceway sat three miles north of town on I-59 at the Eatonville exit. Our design is restored from its 1966 newspaper ad, which promised “FORD vs. CHEVY!”',
      // dragstriplist.com/mississippi (read 2026-12-15), which works from Hattiesburg American reports and ads
      'The strip opened on September 20, 1964, on Eatonville Road, built and owned by Odell McLaurin. Paul VanderLey took top stock eliminator that day at 127.5 mph, and his picture ran in the Hattiesburg American. Races were held every Sunday, with more than a hundred acres for free parking.',
      'On November 1, 1964 it ran a Super Stock Invitational with $250 for first place. Bill “Maverick” Golden came with his 426 Hemi Dodge, VanderLey with his 427 Comet. Mr. and Mrs. O. A. Drennan bought the track in the fall of 1965, so the 1966 ad on our shirt is from their time.',
      // [Q301, read 2026-12-17] the original clipping (two ads, one above the other); the part about the sky divers and the prices is not on our shirt
      'That ad was for Sunday, May 22, 1966. The gates opened at 8 a.m. and eliminations began at 2 p.m., with eight brackets, one of them for motorcycles, and a “Christmas Tree” starting system. The main event was a best-of-five match race: a fuel-injected 1965 Mustang from Wickersham Ford of Orange, Texas, against a 1966 Corvair from Memphis with a 396 Chevy engine in the middle. At 1 p.m. the Sky Rangers Sky Diving Club was to jump, “with descents made right on the track.” General admission was $1.50, or $1 with the ad, and 50 cents for children under 12.',
      'Later it was known as Hub City Dragway. Jerry Mooney owned it in 1975, when it ran under NHRA sanction; IHRA sanctioned it in 1979; Mooney was back as owner and promoter in 1990 and sold it in the fall of 1995 to Ralph Abraham, George Davis and Todd Nace. By 2012 the name was Hub City Raceway.',
      // Meridian Star / Roy Howard Community Journalism Center, Aug. 15, 2025; Dragzine
      'It closed in 2018. A local track owner told reporters in 2025 that noise complaints were the reason. Garrett Rudd, who owns a strip in Collinsville, set out to reopen it, but the same 2025 report could not confirm substantial progress since 2023.',
      'We have no photographs of the races here. If you ran at Hub City or watched from the fence, tell us the year and the car.',
      'We kept the newsprint grain of the ad on purpose. It is part of the look.',
      'Hattiesburg has been called the Hub City since a 1912 newspaper contest, a name earned from the railroads that met here.',
    ],
    facts: [
      { k: 'Opened', v: 'Sept. 20, 1964' },
      { k: 'Location', v: 'Eatonville Road, off I-59 at the Eatonville exit' },
      { k: 'Ad restored from', v: 'May 22, 1966' },
      { k: 'Admission that day', v: '$1.50; under 12, 50¢' },
      { k: 'Closed', v: '2018' },
    ],
    sources: [
      { label: 'Newspaper ad for the Sunday, May 22, 1966 match races (clipping)' },
      { label: 'Drag Strip List, "Mississippi Drag Strip History": Hub City Drag Raceway/Drag Way (opening day, owners, sanctions)', url: 'https://dragstriplist.com/mississippi' },
      { label: 'Drag Illustrated, "Hub City Raceway Under New Management" (Sept. 21, 2012)', url: 'https://dragillustrated.com/hub-city-raceway-under-new-management' },
      { label: 'The Meridian Star, "Lack of legal venues leaves racers and cities at odds" (Aug. 15, 2025): the 2018 closing', url: 'https://meridianstar.com/2025/08/15/lack-of-legal-venues-leaves-racers-and-cities-at-odds/' },
      { label: 'Dragzine, "Hub City Dragway On The Path For Reopening"', url: 'https://www.dragzine.com/news/hub-city-dragway-on-a-path-to-reopening/' },
      { label: 'Wikipedia: Hattiesburg, Mississippi (the Hub City nickname, 1912)', url: 'https://en.wikipedia.org/wiki/Hattiesburg,_Mississippi' },
    ],
    prefixes: ['hub-city-drag-raceway'],
    tile: 'hub-city-drag-raceway', tone: '#ece2cb', ink: '#1e1a16',
    note: 'Not affiliated with any owner of the Hub City Dragway or Hub City Raceway names.',
  },
  {
    slug: 'albert-speeds',
    name: 'Albert Speed\'s Restaurant',
    short: 'Albert Speed\'s',
    seoTitle: 'Albert Speed\'s Restaurant (1960s) and Old Hattiesburg Restaurants',
    seoDescription: 'Albert Speed\'s, 304 Broadway Dr. on U.S. 11: seafood, steaks and its roadside sign. Plus old Hattiesburg restaurants with streets and years: Coney Island Cafe, Jack\'s Cafe, Burgertown and more.',
    era: '1960s',
    line: 'Fresh seafood and steaks on U.S. 11.',
    story: [
      'Albert Speed\'s Restaurant stood at 304 Broadway Drive on U.S. 11, serving fresh seafood and steaks. The building later housed Chez Paul, then Austin\'s, and has since been torn down.',
      'The sign on our tees follows a 1966 postcard photograph: cream block capitals on brick-red panels, and the tall roadside pylon. The sign read “fresh sea food” and “choice steaks.”',
      // [Q301, read 2026-12-17] color postcard, a black-and-white photo and a three-view postcard
      'In the old pictures a second sign stood over it, taller than the building, spelling “GOOD FOOD” down its length, and a smaller board below offered charcoal-broiled steaks in all cuts. The building was low, with a flat roof and tall slanted windows, and the words “Restaurant” and “Lounge” stood in separate letters along the roof edge. One postcard shows the inside: a dining room with white tablecloths, and a second room with padded booths, a bar with high stools and a checkerboard floor.',
      'Before the interstates, U.S. 11 was a main route between New Orleans and Meridian, and Broadway Drive filled with motels and restaurants for travelers; the Park-Lane Motel stood a little to the north, at West Pine Street. The restaurant\'s spot is now an auto-parts store, set further back from the road behind a larger parking lot.',
    ],
    facts: [
      { k: 'Address', v: '304 Broadway Dr. (U.S. 11)' },
      { k: 'Sign redrawn from', v: '1966 postcard' },
      { k: 'Road', v: 'U.S. 11, New Orleans to Meridian' },
    ],
    sources: [
      { label: 'Postcard photograph of the restaurant and its sign, 1966' },
      { label: 'Two more views, undated: a black-and-white photograph of the building, and a postcard with the dining room and the bar' },
      { label: 'Later history of the site: Hattiesburg Memory, a local-history wiki (Speed\'s Restaurant)', url: 'https://hattiesburgmemory.org/wiki/Speed%27s_Restaurant' },
      { label: 'Sam Miller, Hattiesburg repeat-photography project: Albert Speed\'s Restaurant, 304 Broadway Drive (Highway 11)', url: 'https://motosambo.wordpress.com/' },
      { label: 'Hattiesburg Memory: Coney Island Cafe', url: 'https://hattiesburgmemory.org/wiki/Coney_Island_Cafe' },
      { label: 'Hattiesburg Memory: Jack\'s Cafe', url: 'https://hattiesburgmemory.org/wiki/Jack%27s_Cafe' },
      { label: 'Hattiesburg Memory: Burns Restaurant', url: 'https://hattiesburgmemory.org/wiki/Burns_Restaurant' },
      { label: 'Hattiesburg Memory: Mack\'s on the River', url: 'https://hattiesburgmemory.org/wiki/Mack%27s' },
      { label: 'Hattiesburg Memory: Burgertown', url: 'https://hattiesburgmemory.org/wiki/Burgertown' },
      { label: 'Hattiesburg Memory: Gold Post Sandwich House', url: 'https://hattiesburgmemory.org/wiki/Gold_Post' },
      { label: 'Hattiesburg Memory: Burger Chef, Dale\'s and Chesterfield\'s (Chesterfield\'s page)', url: 'https://hattiesburgmemory.org/wiki/Chesterfield%27s' },
      { label: 'Hattiesburg Memory: California Sandwich Shop', url: 'https://hattiesburgmemory.org/wiki/California_Sandwich_Shop' },
      { label: 'Hattiesburg Memory: Oaks Cafe', url: 'https://hattiesburgmemory.org/wiki/Oaks_Cafe' },
      { label: 'Hattiesburg Memory: Burger House', url: 'https://hattiesburgmemory.org/wiki/Burger_House' },
    ],
    list: {
      h: 'Old Hattiesburg restaurants',
      intro: 'Other places Hattiesburg ate out, oldest first where a year is on the record. Each row is from the Hattiesburg Memory local-history wiki, listed under Sources.',
      items: [
        { n: 'Coney Island Cafe', t: '400 Main St., downtown. Opened 1923, closed February 28, 2025, after 102 years' },
        { n: 'Jack\'s Cafe', t: 'East 2nd St. near Mobile St. Opened 1938; closed in the early 1990s, reopened March 2, 1992, later closed again' },
        { n: 'Burns Restaurant', t: '2704 Hardy St., “opposite east end” of the Mississippi Southern College campus in its 1950s newspaper ad' },
        { n: 'Mack\'s on the River', t: 'On the Bouie River just north of town. Building begun 1957, opened June 4, 1960; rebuilt after a 1995 fire' },
        { n: 'Burgertown', t: 'Hardy St., across from the Southern Miss campus. 1960s to about 1990' },
        { n: 'Gold Post Sandwich House', t: 'Hardy St., near Parkway Heights United Methodist Church. Opened 1971; po-boys and soups' },
        { n: 'Burger Chef, then Dale\'s, then Chesterfield\'s', t: 'U.S. 49 at Hardy St., one after another on the same corner; Chesterfield\'s left it in June 2010, and a CVS stands there now' },
        { n: 'California Sandwich Shop', t: '212 E. Front St. at Mobile St., downtown, in a building put up in 1912' },
        { n: 'Oaks Cafe', t: '631 Main St., downtown' },
        { n: 'Burger House', t: 'Hardy St., next to Kamper Park' },
      ],
    },
    prefixes: ['albert-speeds'],
    tile: 'albert-speeds', tone: '#efe5cf', ink: '#1e1a16',
  },
  {
    slug: 'culpepper-body-paint',
    name: 'Culpepper Body & Paint Shop',
    short: 'Culpepper Body & Paint',
    era: '1960s',
    line: '“The king of body & paint work.”',
    story: [
      'Culpepper Body & Paint Shop billed itself as “the king of body & paint work.” The duck with the spray gun comes from the shop\'s 1968 newspaper ad.',
      'We redrew the duck\'s face on the original 1968 outline so it prints cleanly at full size.',
    ],
    facts: [{ k: 'Address', v: '113 N. Tipton St.' }, { k: 'Ad restored from', v: '1968' }],
    sources: [{ label: 'Culpepper Body & Paint Shop newspaper ad, 1968 (clipping)' }],
    prefixes: ['culpepper-body-paint'],
    tile: 'culpepper-body-paint', tone: '#f6f1e6', ink: '#1e1a16',
  },
  {
    slug: 'phys-ed',
    name: 'The Old English H',
    short: 'The Old English H',
    // Google suggests "old hattiesburg high school" (2026-12-15)
    seoTitle: 'Old Hattiesburg High School, Main Street, and the Old English H',
    seoDescription: 'The old Hattiesburg High School at 846 Main Street: built 1911 and 1921, closed 1959, burned 2007, now apartments. And our Old English H in purple and gold.',
    era: '1980s',
    line: 'Purple and gold, gym-class issue.',
    story: [
      'Our Old English H is drawn after the letter on Hattiesburg\'s 1983 basketball jerseys, set in purple and gold.',
      'The Phys. Ed. ringer is our own gym-class design.',
      'Purple and gold go back at least a century. On Dec. 5, 1924, an undefeated Hattiesburg team beat Louisville 20-14 at Laurel for the state football championship. Businessmen chartered a 12-car train for the 30-mile trip, the school colors that day were purple and gold, and more than 5,000 people watched.',
      // [Q245, read 2026-12-15] NRHP nomination form, Dec. 31, 1986 (dates, architect, two entrances); Mississippi Heritage Trust (1959, 2007, 2019); AP, May 2007
      'The high school of those years stood at 846 Main Street. The plain tan-brick rear wing dates from 1911, built on the site of the original Main Street School, which was condemned and torn down that year. In 1921 the Hattiesburg architect Robert E. Lee, who later designed the 1923 City Hall, put a red-brick front on it with cast-stone trim, gables and towers. One tower door was labeled “Girls,” the other “Boys.”',
      'The building closed as a school in 1959, after a new high school was built, and later held the Board of Education\'s offices. It was listed on the National Register of Historic Places in 1987. Hurricane Katrina damaged it badly in 2005, and in December 2006 the state archives department pledged $1 million toward its restoration. Then, early on May 29, 2007, a fire set near the “Boys” door gutted the 1921 front, and the roof fell in by 8 a.m.; the 1911 wing came through largely unharmed. Restoration began in April 2019, and the old school is now an apartment house for seniors, Preservation Crossing.',
    ],
    facts: [
      { k: 'Letter after', v: '1983 jerseys' },
      { k: 'Colors', v: 'Purple and gold' },
      { k: 'State football title', v: 'Dec. 5, 1924' },
      { k: 'Old high school', v: '846 Main St., 1911 and 1921' },
    ],
    sources: [
      { label: '1983 Hattiesburg basketball team photograph (letter reference only)' },
      { label: 'Rick Cleveland, "A century later, Hattiesburg High plays for a second state title," The Dispatch, Dec. 7, 2024', url: 'https://cdispatch.com/lifestyles/columns-lifestyle/a-century-later-hattiesburg-high-plays-for-a-second-state-title/' },
      { label: 'National Register of Historic Places nomination form, Old Hattiesburg High School (1986)', url: 'https://npgallery.nps.gov/GetAsset/acc5039e-ff14-4719-8266-cef36c5d3962' },
      { label: 'Mississippi Heritage Trust, "Hattiesburg High School" (Jan. 27, 2021)', url: 'https://mississippiheritage.com/elevation-blog/2021/1/27/hattiesburg-high-school' },
      { label: 'The Meridian Star (AP), "Fire destroys front portion of old high school in Hattiesburg"', url: 'https://meridianstar.com/?p=168697' },
      { label: 'Hattiesburg Memory: Old Hattiesburg High School building (citing the Hattiesburg American, Aug. 28, 1911, Dec. 16, 2006, and May 29–31, 2007)', url: 'https://www.hattiesburgmemory.org/w/index.php?title=Old_Hattiesburg_High_School_building' },
      { label: 'Wikipedia: Hattiesburg Public School District (colors and mascot)', url: 'https://en.wikipedia.org/wiki/Hattiesburg_Public_School_District' },
    ],
    prefixes: ['old-english-h', 'hattiesburg-phys-ed'],
    tile: 'phys-ed', tone: '#f3ecdd', ink: '#1e1a16',
    note: 'Not affiliated with Hattiesburg High School or the Hattiesburg Public School District.',
  },
  {
    slug: 'postcards',
    name: 'Hattiesburg Postcards',
    short: 'Hattiesburg Postcards',
    era: '1900s–1920s',
    line: 'Main Street and the Hub City, from the postcard rack.',
    story: [
      'Our framed prints come from early-1900s postcards in the Cooper Postcard Collection at the Mississippi Department of Archives and History, which states that the collection\'s postcards are in the public domain.',
      'We cleaned up dust and foxing and left the original color and paper alone.',
      'One card is titled “Main Street, Hattiesburg, Miss.” It shows streetcar tracks, a shop awning and a “Drugs Sodas” sign. The archive dates it only “19xx”.',
      'The other is “Greetings from Hattiesburg, Miss.” Its small scenes carry the card\'s own captions: Lumber Industry (twice), Cotton Industry, Cement Block Factory and Trucking Industry.',
      // [Q267] hattiesburgmemory.org Library page; NRHP Hub City district form (entry 39); visithburg.org
      'A later Main Street landmark still stands: the old Hattiesburg library, at 723 Main Street. It was dedicated on May 22, 1930 and served until the mid-1990s, when the library moved to Hardy Street. Today it is the Hattiesburg Cultural Center.',
      'The archive acquired the collection, about 4,600 cards from 1892 to the 1940s, from Forrest Lamar Cooper in 1991.',
    ],
    facts: [
      { k: 'Collection', v: 'MDAH Cooper Postcard Collection' },
      { k: 'Cards in the collection', v: 'About 4,600, 1892 to the 1940s' },
      { k: 'Main Street card', v: '1910s (archive date: 19xx)' },
    ],
    sources: [
      { label: 'MDAH Cooper Postcard Collection, PI/1992.0001 (system IDs 90128, 90199)', url: 'https://da.mdah.ms.gov/series/cooper' },
      { label: 'MDAH record: Main Street, Hattiesburg, Miss. (item 1468)', url: 'https://da.mdah.ms.gov/series/cooper/detail/16985' },
      { label: 'MDAH record: Greetings from Hattiesburg, Miss. (item 1445)', url: 'https://da.mdah.ms.gov/series/cooper/detail/17978' },
      { label: 'MDAH, Cooper Postcard Collection: rights statement', url: 'https://da.mdah.ms.gov/series/cooper/gentech' },
      { label: 'Hattiesburg Memory (local wiki): the Hattiesburg library', url: 'https://hattiesburgmemory.org/wiki/Hattiesburg_Library' },
      { label: 'National Register form, Hub City Historic District boundary increase: 723 Main St.', url: 'https://www.apps.mdah.ms.gov/nom/dist/227.pdf' },
    ],
    seoTitle: 'Vintage Hattiesburg Postcards, Early 1900s, as Framed Prints',
    seoDescription: 'Framed prints of two early-1900s Hattiesburg postcards from the MDAH Cooper Collection: Main Street, with streetcar tracks, and Greetings from Hattiesburg.',
    prefixes: ['greetings-from-hattiesburg', 'main-street-hattiesburg'],
    tile: 'postcards', tone: '#e9dfc8', ink: '#1e1a16',
  },
];

// One page per business inside a shared place (/places/<slug>). Products keep their place (Cloverleaf Mall).
const NAMES: Place[] = [
  {
    slug: 'camelot-music',
    name: 'Camelot Music',
    seoTitle: 'Camelot Music Store, Cloverleaf Mall, Hattiesburg (Store #38, from 1974)',
    short: 'Camelot Music',
    era: 'From 1974',
    line: 'Records, tapes and the rainbow bag at Cloverleaf Mall.',
    story: [
      'Camelot Music opened at Cloverleaf Mall in 1974 and appears in the mall\'s grand-opening tenant list. A 1995 company store list still carried it as store #38, at 999 Broadway.',
      'The chain began in Ohio in 1956, when Paul David started a service that stocked record racks in other people\'s stores. The first shop under the Camelot Music name opened in 1965, and by May 1998 the company ran 455 stores in 37 states. Trans World Entertainment bought it later that year and went on to rename its mall stores FYE.',
      'People who shopped the Cloverleaf store remember the $2 cut-out bin, and paying for tapes with paper-route money.',
      // [Q301, read 2026-12-17] concert ad: "Friday, March 28th", latest album "Tear Me Apart" (1979); March 28 was a Friday in 1975, 1980 and 1986
      'It was also a place to buy concert tickets. A newspaper ad for Tanya Tucker, one night only at the Stone Toad, the music venue on Highway 49 South, lists three places for tickets: Beautiful Day, Camelot Music and the Stone Toad itself. The ad says Friday, March 28 and gives no year; the album it calls her latest came out in 1979 and the next one in 1980, so the show was almost certainly in 1980.',
      'Our Camelot pieces follow the 1974 storefront sign and the chain\'s 1970s paper bag, with its red-and-blue rainbow arch.',
    ],
    facts: [
      { k: 'Opened at Cloverleaf Mall', v: '1974' },
      { k: 'Store number', v: '#38' },
      { k: 'Chain founded', v: '1956, Ohio' },
    ],
    sources: [
      { label: 'Cloverleaf Mall grand-opening ad, Hattiesburg American, Aug. 27, 1974, p. 25 (Camelot Music in the tenant list)' },
      { label: 'Camelot Music corporate store list, Mar. 15, 1995: store #38, Cloverleaf Mall, 999 Broadway' },
      { label: 'The same list as posted to alt.video.laserdisc, Mar. 20, 1995 (\"all known Camelot stores as of 3/15/95\")', url: 'https://groups.google.com/g/alt.video.laserdisc/c/VPACtoXERs8' },
      { label: 'Newspaper ad for Tanya Tucker at the Stone Toad, Highway 49 South, Friday, March 28 (clipping, no year printed)' },
      { label: 'Hattiesburg Memory: The Stone Toad', url: 'https://hattiesburgmemory.org/wiki/The_Stone_Toad' },
      { label: 'Wikipedia: Tear Me Apart, her 1979 album', url: 'https://en.wikipedia.org/wiki/Tear_Me_Apart' },
      { label: 'Wikipedia: Camelot Music', url: 'https://en.wikipedia.org/wiki/Camelot_Music' },
      { label: 'Memories shared by people who shopped there (Hattiesburg local-history group, Nov. 2026)' },
    ],
    // [Q324, read 2026-12-19] Mississippi rows of the Mar. 15, 1995 list, verbatim apart from "Mail" -> "Mall"
    list: {
      h: 'Camelot Music stores in Mississippi, 1995',
      intro: 'The chain\'s store list of March 15, 1995 names five Mississippi stores. It lists about 400 stores in all, and 20 in Mississippi, Louisiana and Alabama together.',
      items: [
        { n: '#38 Cloverleaf Mall', t: '999 Broadway, Hattiesburg' },
        { n: '#76 Metrocenter', t: 'Jackson' },
        { n: '#109 Greenville Mall', t: 'Greenville' },
        { n: '#131 Leigh Mall', t: '1404 Aberdeen Road, Columbus' },
        { n: '#168 Northpark Mall', t: '1200 E. County Line Road, Ridgeland' },
      ],
    },
    prefixes: ['camelot-music'],
    parent: 'cloverleaf-mall',
    tile: 'camelot-music', tone: '#f6f1e6', ink: '#1e1a16',
    note: 'Not affiliated with any current owner of the Camelot Music name.',
  },
  {
    slug: 'mississippi-britches',
    name: 'Mississippi Britches',
    short: 'Mississippi Britches',
    era: 'Advertised 1987',
    line: 'The jeans store at Cloverleaf Mall.',
    story: [
      'Mississippi Britches was the jeans and clothing store at Cloverleaf Mall, the shopping center at 999 Broadway that held its grand opening in August 1974.',
      'The record we have is thin. Hattiesburg Memory, a local-history wiki, lists the store at Cloverleaf Mall in 1983 and, on another page, places a Mississippi Britches on Hardy Street opposite Temple Baptist Church. The store\'s 1987 newspaper ad set the name in plain lowercase letters. We have not found the year it opened or the year it closed.',
      // [Q301, read 2026-12-17] the 1987 ad and two undated fall-fashion clippings; the models' names stay out
      'That 1987 ad was for back to school: a ten-button henley, regularly $30, for $19.99, and layaway for $10 down. The store was open Monday to Saturday from 10 a.m. to 9 p.m. and Sunday from 1 to 5. Two other newspaper clippings, undated, show its fall clothes: acid-wash denim, with Jordache, Esprit Sport and Guess among the labels.',
      'If you shopped or worked there, tell us what you remember. What can be confirmed gets added to this page.',
      'Our tee carries that lowercase logotype, redrawn from the ad, over the line "Cloverleaf Mall · Hattiesburg, Miss." The hat has the name embroidered in white.',
    ],
    facts: [
      { k: 'Where', v: 'Cloverleaf Mall, 999 Broadway' },
      { k: 'Sold', v: 'Jeans and clothing' },
      { k: 'Hours in 1987', v: 'Mon–Sat 10 to 9, Sun 1 to 5' },
      { k: 'Ad we drew from', v: '1987' },
    ],
    sources: [
      { label: 'Mississippi Britches newspaper ad, 1987 (clipping)' },
      { label: 'Two newspaper fashion pictures with Mississippi Britches captions, undated (clippings)' },
      { label: 'Cloverleaf Mall grand-opening ad, Hattiesburg American, Aug. 27, 1974, p. 25' },
      { label: 'Hattiesburg Memory: 1983 (store list)', url: 'https://hattiesburgmemory.org/wiki/1983' },
      { label: 'Hattiesburg Memory: Mississippi Britches', url: 'https://hattiesburgmemory.org/wiki/Mississippi_Britches' },
    ],
    prefixes: ['mississippi-britches'],
    parent: 'cloverleaf-mall',
    tile: 'mississippi-britches', tone: '#262b45', ink: '#f4ecdd',
    note: 'Not affiliated with Mississippi Britches or any current owner of its name.',
  },
];


// Held from the storefront pending an owner decision (live business with a related name).
const HELD_PREFIXES = ['sacks-army-store'];

// Colour of single-colour products (their Shopify variants carry only a size).
const SINGLE_COLOR: Record<string, string> = {
  'beverly-drive-in-theatre-tee': 'Black',
  'beverly-drive-in-theatre-tee-natural': 'Vintage White',
  'hub-city-drag-raceway-tee': 'White',
  'camelot-music-1974-bag-tee': 'White',
  'camelot-music-cloverleaf-sign-tee': 'White',
  'camelot-music-cloverleaf-sign-tee-black': 'Black',
  'camelot-music-tri-stripe-tee': 'White',
  'culpepper-body-paint-tee-black': 'Black',
  'albert-speeds-restaurant-sign-tee-black': 'Black',
  'albert-speeds-pylon-tee': 'Vintage White',
  'old-english-h-phys-ed-tee-black': 'Black',
  'old-english-h-hattiesburg-physical-education-tee-black': 'Black',
  'old-english-h-pocket-tee': 'White',
  'old-english-h-pocket-tee-black': 'Black',
  'old-english-h-phys-ed-ringer-tee': 'Natural / Black',
  'old-english-h-hattiesburg-physical-education-ringer-tee': 'Natural / Black',
  'hattiesburg-phys-ed-ringer-tee': 'Natural / Black',
  'old-english-h-hat-black': 'Black',
};

// Which blank each tee uses (size charts from Printful; flat measurements in inches).
function blankFor(handle: string): Blank | null {
  if (handle.includes('ringer')) return 'ringer';
  if (handle === 'mississippi-britches-tee' || handle === 'sacks-army-store-tee') return 'bc3001';
  return 'mc1082';
}

// Homepage "Start here" picks, in order (one per story, mixed product types).
const START_HERE = [
  'beverly-drive-in-theatre-tee',
  'camelot-music-1974-bag-tee',
  'old-english-h-phys-ed-ringer-tee',
  'main-street-hattiesburg-framed-poster-18-12',
  'hub-city-drag-raceway-tee',
  'camelot-music-hat',
  'albert-speeds-restaurant-sign-tee-black',
  'culpepper-body-paint-tee',
];
// Not-affiliated line for a product, when it differs from its place's line.
const NOTE_BY_PREFIX: Record<string, string> = {
  'camelot-music': 'Not affiliated with any current owner of the Camelot Music name.',
  'mississippi-britches': 'Not affiliated with Mississippi Britches or any current owner of its name.',
};
// Site copy where the store description needs a correction.
const DESC_OVERRIDE: Record<string, string> = {
  'hattiesburg-phys-ed-ringer-tee': 'Our own gym-class design: HATTIESBURG arched over a blank name banner and PHYSICAL ED., in purple on a natural ringer with black trim. • 100% combed ring-spun cotton • Contrast ringer collar and sleeve cuffs',
  'greetings-from-hattiesburg-framed-poster-12-18': 'A "Greetings from Hattiesburg, Miss." postcard from the early 1900s: a portrait and five scenes of the town\'s industries (lumber, cotton, a cement-block factory and truck farms) set in the petals of a pansy. From the Cooper Postcard Collection, Mississippi Department of Archives and History. Printed on thick enhanced-matte paper in a black wood frame, 12×18 in.',
};

// Gift pairs: a tee + a hat, each pair clears the free-shipping line ($34 + $32).
// `color` pins the variant that is pictured, so what you see is what goes in the cart.
const PAIRS: Pair[] = [
  { title: 'The Weekend', items: [{ h: 'beverly-drive-in-theatre-tee' }, { h: 'hub-city-drag-raceway-hat', color: 'Stone' }], note: 'A night at the Beverly, then Sunday at the drag strip.' },
  { title: 'The Mall Rat', items: [{ h: 'camelot-music-1974-bag-tee' }, { h: 'camelot-music-hat', color: 'White' }], note: 'Saturday at Cloverleaf Mall, record bag in hand.' },
  { title: 'The Supper Club', items: [{ h: 'albert-speeds-restaurant-sign-tee', color: 'White' }, { h: 'albert-speeds-hat', color: 'Stone' }], note: 'Seafood, steaks and a sign you could see from U.S. 11.' },
];

// Same design in other colours lives in separate Shopify products. On the site they are one
// "family": one card in grids, linked colour swatches on the product page. First handle leads.
const FAMILIES: string[][] = [
  ['beverly-drive-in-theatre-tee', 'beverly-drive-in-theatre-tee-natural'],
  // Black leads these two so their cards differ from the white/natural tee beside them (Brad 10-24).
  ['camelot-music-cloverleaf-sign-tee-black', 'camelot-music-cloverleaf-sign-tee'],
  ['culpepper-body-paint-tee', 'culpepper-body-paint-tee-black'],
  ['albert-speeds-restaurant-sign-tee-black', 'albert-speeds-restaurant-sign-tee'],
  ['old-english-h-pocket-tee', 'old-english-h-pocket-tee-black'],
  ['camelot-music-hat', 'camelot-music-hat-dark'],
  ['old-english-h-hat', 'old-english-h-hat-black'],
  ['old-english-h-phys-ed-ringer-tee', 'old-english-h-phys-ed-tee-black'],
  ['old-english-h-hattiesburg-physical-education-ringer-tee', 'old-english-h-hattiesburg-physical-education-tee-black'],
];
// Option label for a family member when its colour alone doesn't describe it.
const MEMBER_LABEL: Record<string, string> = {
  'old-english-h-phys-ed-ringer-tee': 'Ringer', 'old-english-h-phys-ed-tee-black': 'Black tee',
  'old-english-h-hattiesburg-physical-education-ringer-tee': 'Ringer', 'old-english-h-hattiesburg-physical-education-tee-black': 'Black tee',
};

// Display names (Shopify titles carry the frame size and colour; the site shows those as options).
const TITLE_OVERRIDE: Record<string, string> = {
  'greetings-from-hattiesburg-framed-poster-12-18': 'Pansy “Greetings from Hattiesburg” Postcard Framed Print',
  'camelot-music-1974-bag-tee': 'Camelot Music Rainbow Bag Tee',
  'main-street-hattiesburg-framed-poster-18-12': 'Main Street Postcard Framed Print',
  'hub-city-drag-raceway-framed-poster-12-12': 'Hub City Drag Raceway Framed Print',
  'hattiesburg-phys-ed-ringer-tee': 'Hattiesburg Phys. Ed. Ringer Tee',
  'old-english-h-hattiesburg-physical-education-ringer-tee': 'Old English H Physical Education Ringer Tee',
  'old-english-h-hattiesburg-physical-education-tee-black': 'Old English H Physical Education Tee (Black)',
};
const FRAME_SIZE: Record<string, string> = {
  'greetings-from-hattiesburg-framed-poster-12-18': '12×18 in, black wood frame',
  'main-street-hattiesburg-framed-poster-18-12': '18×12 in, black wood frame',
  'hub-city-drag-raceway-framed-poster-12-12': '12×12 in, black wood frame',
};

const FAQ: Faq[] = [
  { q: 'Are you affiliated with these businesses?', a: 'No. Nostalgic Hattiesburg is an independent tribute shop. We research each place from archives, old ads and photos, and restore or redraw the art ourselves. We are not affiliated with or endorsed by the businesses, schools or institutions shown.' },
  { q: 'How do the sizes run?', a: 'Our tees fit like a classic unisex tee. Each product page has a size chart with flat measurements; lay a favorite shirt flat and compare. Between sizes? Size up for a relaxed fit. Hats are one size with an adjustable strap, and socks come in S, M and L by shoe size.' },
  { q: 'When will my order arrive?', a: 'Everything is made to order. Most orders ship in 2–5 business days, then take 3–4 business days to reach most US addresses.' + (HOLIDAY_CUTOFF ? ' For Christmas delivery, order by ' + HOLIDAY_CUTOFF + ' with standard shipping.' : '') },
  { q: 'What if something is wrong with my order?', a: 'If your item arrives misprinted, damaged or wrong, email us a photo within 30 days of delivery and we will send a replacement or refund at no cost.' },
  { q: 'Can I return it if it doesn\'t fit?', a: 'Because each piece is printed just for you, we can\'t take back items for fit or a change of mind. Check the size chart first, and email us if you\'re unsure; we\'ll help you pick.' },
  { q: 'Do you ship outside the US?', a: 'Right now we ship within the United States only.' },
  { q: 'Does the welcome discount still get free shipping?', a: 'Free shipping applies when your order total is $' + FREE_SHIP + ' or more after any discount code.' },
];

// Second image for cards/galleries: a close-up of the actual print art (generated from the print files).
const DETAIL = [
  'beverly-drive-in-theatre-tee', 'beverly-drive-in-theatre-tee-natural', 'hub-city-drag-raceway-tee',
  'camelot-music-1974-bag-tee', 'camelot-music-cloverleaf-sign-tee', 'camelot-music-cloverleaf-sign-tee-black',
  'camelot-music-tri-stripe-tee', 'culpepper-body-paint-tee', 'culpepper-body-paint-tee-black',
  'albert-speeds-restaurant-sign-tee', 'albert-speeds-restaurant-sign-tee-black', 'albert-speeds-pylon-tee',
  'mississippi-britches-tee', 'old-english-h-phys-ed-tee-black', 'old-english-h-hattiesburg-physical-education-tee-black',
  'old-english-h-pocket-tee', 'old-english-h-pocket-tee-black', 'old-english-h-phys-ed-ringer-tee',
  'old-english-h-hattiesburg-physical-education-ringer-tee', 'hub-city-drag-raceway-framed-poster-12-12',
  'main-street-hattiesburg-framed-poster-18-12', 'greetings-from-hattiesburg-framed-poster-12-18',
];

export const hattiesburg: TownContent = {
  PLACES, NAMES, FALLBACK_PLACE: null, HIDE_EMPTY_PLACES: false,
  HELD_PREFIXES, SINGLE_COLOR, TYPE_OVERRIDE: {}, blankFor,
  START_HERE, AUTO_START: false,
  NOTE_BY_PREFIX, DESC_OVERRIDE, PAIRS, FAMILIES, MEMBER_LABEL, TITLE_OVERRIDE, FRAME_SIZE, FAQ,
  CATALOG_QUERY: "tag:'town:hattiesburg'",
  includeTags: () => true,
  PRODUCT_IMAGES: productImages as Record<string, string>,
  OPAQUE_IMAGES: opaqueImages,
  // Old English H hat on-model shots, kept local so the thread colour matches the corrected product views.
  PHOTO_IMAGES: ['classic-dad-hat-stone-right-6adc6f66ccea8', 'classic-dad-hat-white-right-6adc6f66ccced'],
  DETAIL, DETAIL_DIR: '/images/hb/detail',
  // Sock mockups re-rendered upright (Printful shows the front sock toe-up).
  SOCK_FIX: ['old-english-h-gym-socks', 'camelot-music-socks', 'hub-city-drag-raceway-socks', 'albert-speeds-socks'], SOCK_DIR: '/images/hb/socks',
  // Mockups left on a Shopify product after its print was repositioned (10-23); they show the old, too-high placement.
  // Safe to delete once the image is removed from the product in Shopify.
  STALE_IMAGE: /\/4e4a54369e0ab7a00dbff1761aa63849_l\./,
  // Hats keep the colour they launched with as the lead photo (Printful now lists another colour's 3/4 view first).
  MAIN_COLOR: {
    'hub-city-drag-raceway-hat': 'Stone', 'camelot-music-hat': 'White', 'camelot-music-hat-dark': 'Black',
    'mississippi-britches-hat': 'Cranberry', 'albert-speeds-hat': 'Stone', 'old-english-h-hat': 'Stone',
    'culpepper-body-paint-hat': 'Stone',
  },
  PLACE_DIR: '/images/hb/places',
  ADD_ONS: ['camelot-music-socks', 'hub-city-drag-raceway-socks', 'albert-speeds-socks', 'hub-city-drag-raceway-hat', 'camelot-music-hat', 'albert-speeds-hat', 'hub-city-drag-raceway-tee', 'camelot-music-1974-bag-tee', 'beverly-drive-in-theatre-tee', 'hub-city-drag-raceway-framed-poster-12-12'],
  MATE_FALLBACK: { Tee: 'hub-city-drag-raceway-hat', Hat: 'beverly-drive-in-theatre-tee', 'Framed print': 'hub-city-drag-raceway-socks' },
  TYPE_IMG: {
    Tee: 'hub-city-drag-raceway-tee', Hat: 'camelot-music-hat', Socks: 'hub-city-drag-raceway-socks', 'Framed print': 'main-street-hattiesburg-framed-poster-18-12',
  },
  COPY: {
    homeTitle: 'Hattiesburg tees, hats & prints',
    metaDescription: 'Tees, hats, socks and framed prints redrawn from lost Hattiesburg signs, ads and postcards: the Beverly Drive-In, Camelot Music, Hub City Drag Raceway and more.',
    ogImage: '/images/hb/og.jpg',
    placesTitle: 'Lost Hattiesburg Places: Beverly Drive-In, Cloverleaf Mall & More',
    placesDesc: 'Seven lost Hattiesburg stories, from the Beverly Drive-In to Camelot Music at Cloverleaf Mall, each with its story, sources and collection.',
    shopTitle: 'Hattiesburg T-Shirts, Hats & Prints',
    giftsTitle: 'Hattiesburg Gifts & Souvenirs: T-Shirts, Hats & Prints',
    shopDesc: 'Every Nostalgic Hattiesburg t-shirt, hat, sock and framed print, by place and by type: the Beverly Drive-In, Hub City Drag Raceway, Camelot Music and more.',
    footerBlurb: 'Tees, hats, socks and prints for the places Hattiesburg remembers, redrawn and restored from the original signs, ads and postcards. Made to order, one at a time.',
    footerLegalHtml: 'Nostalgic Hattiesburg is an independent tribute shop, not affiliated with or endorsed by the businesses, schools or institutions shown. Archival postcards from the MDAH Cooper Postcard Collection, Mississippi Department of Archives and History.',
    aboutDesc: 'How Nostalgic Hattiesburg researches, restores and redraws the places Hattiesburg remembers, and where every image comes from.',
    termsArtworkHtml: 'The designs on this site were researched, restored and redrawn by Nostalgic Hattiesburg. Please don\'t copy or resell them. Archival postcards come from the MDAH Cooper Postcard Collection, which the archive states are in the public domain.',
  },
};
