// Hammond content for storefront v2 ("shop by place").
//
// Sourcing rule: every history line traces to one of
//   [repo]   existing site copy: src/towns/hammond/About.astro, src/towns/hammond/collections/ponchatoula.astro,
//            and the Shopify product descriptions written for the pilot;
//   [brief]  HQ's research brief for this build (claude/HAMMOND_WAVE2.md, 10-22), with the source URL given there;
//   [art]    what the artifact itself shows (a postcard caption, an ad, a sign, the Cave Tangi floor medallion).
// When nothing is on the record, the copy says so instead of guessing. Never: people's names, phone numbers,
// anything about violence or crime connected with the Cave Tangi or its era.
import { FREE_SHIP, HOLIDAY_CUTOFF, type Place, type Pair, type Faq, type TownContent, type Blank } from '../shared';
import productImages from './hammond-product-images.json';
import opaqueImages from './hammond-opaque-images.json';

const PLACES: Place[] = [
  {
    slug: 'cave-tangi',
    seoTitle: 'The Cave Tangi, Hammond, LA (1938)',
    name: 'The Cave Tangi',
    short: 'Cave Tangi',   // reads "More from Cave Tangi"; headings add the article
    era: '1938',
    line: 'Drink, dine, dance on Highway 51, just north of Ponchatoula.',
    story: [
      // [repo] ponchatoula.astro + product copy ("on the road to Hammond", "Drink. Dine. Dance.")
      'The Cave Tangi opened in October 1938 on Highway 51, just north of Ponchatoula on the road to Hammond. It was a nightclub and restaurant: drink, dine, dance.',
      // [repo] ponchatoula.astro; Cinema Treasures 70811 (read 12-11: July 21, 1949, vacant land across the street, 300 cars, "second largest screen of any Drive-In")
      'A little more than ten years later, on July 21, 1949, the Cave Tangi Drive-In opened on the vacant land across the road. It held 300 cars and boasted of the second-largest screen of any drive-in.',
      // Cinema Treasures 70811 (read 12-11): Baton Rouge restaurant, last show Sept. 22, 1957, demolished in the 1960s
      'The club\'s founder later moved to Baton Rouge to open a Cave Tangi restaurant there. The drive-in\'s last advertised show was on September 22, 1957; it does not appear to have reopened and was torn down in the 1960s.',
      // [Q298] IMG_7198
      'The restaurants printed both addresses on their paper goods, under a strutting rooster: 3001 Florida Street in Baton Rouge and U.S. Highway 51 in Ponchatoula. “Phone orders ready to go in 20 minutes.”',
    ],
    storyIf: [{
      // [brief] the restaurants' napkin (IMG_7198): rooster art, Baton Rouge and Ponchatoula locations
      prefix: 'cave-tangi-restaurants',
      text: 'There were Cave Tangi Restaurants too, in Baton Rouge and Ponchatoula. Our napkin tee follows one of their paper napkins, strutting rooster and all.',
      source: { label: 'Cave Tangi Restaurants paper napkin (Baton Rouge and Ponchatoula), from a photo shared by locals' },
    }],
    facts: [
      { k: 'Opened', v: 'October 1938' },
      { k: 'Where', v: 'Highway 51, north of Ponchatoula' },
      { k: 'Drive-in', v: 'July 1949 to September 1957' },
      { k: 'Drive-in capacity', v: '300 cars' },
    ],
    sources: [
      // [art] the inlaid floor medallion in the hero photo reads "CAVE TANGI 1938 OCT-1"
      { label: 'The Cave Tangi floor medallion, inlaid "Cave Tangi 1938 Oct-1" (photograph on our home page)' },
      { label: 'Cave Tangi Restaurants printed paper, Baton Rouge and Ponchatoula (photo shared by locals)' },
      { label: 'Cinema Treasures: Cave Tangi Drive-In (the club\'s October 1, 1938 opening; the drive-in, 1949 to 1957)', url: 'https://cinematreasures.org/theaters/70811' },
    ],
    prefixes: ['cave-tangi'],
    tile: 'cave-tangi', tone: '#2a211b', ink: '#f4ecdd',
    locality: 'Ponchatoula',
  },
  {
    slug: 'strawberry-stadium',
    seoTitle: 'Strawberry Stadium, Hammond, LA: Built in 1937 by the WPA',
    seoDescription: 'Strawberry Stadium in Hammond, LA: built in 16 weeks as a WPA project, opened Sept. 17, 1937 against LSU. Our framed print is a 1940 postcard of it.',
    name: 'Strawberry Stadium',
    short: 'Strawberry Stadium',
    era: '1937',
    line: 'Built by the WPA in 16 weeks and named to honor local farmers.',
    story: [
      // [repo] product copy; name wording per the source ("to honor local farmers")
      'Strawberry Stadium was built in 1937 as a WPA project at Southeastern Louisiana College, and named to honor local farmers.',
      // Q57: Wikipedia, read 2026-11-28
      'Ground was broken on May 12, 1937, and construction took just 16 weeks. The stadium opened on September 17, 1937, with a game against Louisiana State University and the governor in the stands.',
      'Hammond High School played its football there from 1937 to 1995. It is still the home of Southeastern\'s Lions.',
      // [repo] product copy + [art] the card's caption
      'Our framed print is a 1940 linen postcard of the stadium, published by Curt Teich & Co.',
    ],
    facts: [
      { k: 'Built', v: '1937, a WPA project' },
      { k: 'Opened', v: 'September 17, 1937' },
      { k: 'Postcard', v: '1940, Curt Teich & Co.' },
    ],
    sources: [
      { label: 'Linen postcard, "Strawberry Stadium, Southeastern Louisiana College, Hammond, La.", Curt Teich & Co., 1940' },
      { label: 'Wikipedia: Strawberry Stadium (built in 1937 under the WPA; opening game; named to honor local farmers)', url: 'https://en.wikipedia.org/wiki/Strawberry_Stadium' },
    ],
    prefixes: ['strawberry-stadium'],
    tile: 'strawberry-stadium', tone: '#d9cfb8', ink: '#1e1a16',
    note: 'Not affiliated with Southeastern Louisiana University.',
  },
  {
    slug: 'greetings-from-hammond',
    name: 'Greetings from Hammond',
    short: 'Greetings from Hammond',
    era: '1946',
    line: '“The strawberry capital of the world,” on a large-letter postcard.',
    story: [
      // [repo] product copy
      'Our Greetings from Hammond print is a large-letter linen postcard published by Curt Teich & Co. in 1946. The back of the card calls Hammond “the strawberry capital of the world.”',
      // [art]
      'Every letter of HAMMOND holds a scene from town, with strawberries along the bottom. We frame it in three sizes.',
    ],
    facts: [
      { k: 'Published', v: '1946, Curt Teich & Co.' },
      { k: 'Sizes', v: '8×10, 11×14 and 16×20 in' },
    ],
    sources: [{ label: 'Large-letter linen postcard, "Greetings from Hammond, Louisiana", Curt Teich & Co., 1946' }],
    prefixes: ['greetings-from-hammond'],
    tile: 'greetings-from-hammond', tone: '#e9dfc8', ink: '#1e1a16',
  },
  {
    slug: 'hammond-high',
    seoTitle: 'Hammond High Tornadoes, Hammond, Louisiana',
    name: 'Hammond High Tornadoes',
    short: 'Hammond High',
    line: 'Tornadoes on the sweatshirt, phys. ed. on the ringer.',
    story: [
      // [repo] About.astro ("the hallways of Hammond High when 'Tornadoes' meant something") + product copy
      'Tornadoes: Hammond\'s team, Hammond\'s storm. Our crew neck carries the name and a twister in purple, for Friday nights and Saturday mornings.',
      'The Phys. Ed. ringer is our own gym-class design: HAMMOND arched over a blank name banner and PHYSICAL ED., on a natural ringer with black trim.',
      'The school\'s mascot is the Tornado (the teams go by the Tors), its colors are purple and white, and Ponchatoula High is the rival. It was Hammond High School until the end of the 2010–11 school year, when it became Hammond High Magnet School.',
    ],
    facts: [{ k: 'Mascot', v: 'The Tornado (the Tors)' }, { k: 'Colors', v: 'Purple and white' }],
    sources: [{ label: 'Wikipedia: Hammond High Magnet School', url: 'https://en.wikipedia.org/wiki/Hammond_High_Magnet_School' }],
    prefixes: ['hammond-phys-ed', 'tornadoes'],
    tile: 'hammond-high', tone: '#f3ecdd', ink: '#1e1a16',
    note: 'Not affiliated with Hammond High Magnet School or the Tangipahoa Parish School System.',
  },
  {
    slug: 'casa-de-fresa',
    // Google suggests "casa de fresa hotel hammond la" (2026-12-15)
    seoTitle: 'Casa de Fresa Hotel, Hammond, LA: The Old Oaks Hotel',
    seoDescription: 'The Hotel Casa de Fresa, across from the Hammond, LA depot: the Oaks Hotel until a 1929 fire, home of the strawberry buyers, burned in 1979.',
    name: 'Hotel Casa de Fresa',
    short: 'Hotel Casa de Fresa',
    era: 'Burned 1979',
    line: 'The strawberry buyers’ hotel across from the depot.',
    story: [
      // [brief] NRHP form https://npgallery.nps.gov/GetAsset/c48e5991-58ca-4c94-8904-5e9e187f1ca4
      'The Hotel Casa de Fresa stood across Railroad Avenue from the depot in Hammond. It was the Oaks Hotel until a fire gutted it in 1929; the new name, “House of Berries,” was picked in a contest, and it was where the strawberry buyers stayed.',
      // [NRHP form 1978, read 12-12] history, railroad, strawberry trade
      'The first Oaks Hotel opened in 1893, named for the grove of oaks around it; it burned in 1905, and a larger hotel went up on the same block. With the station less than a block away, the Illinois Central advertised it as a winter resort and lodged its railroad officials there, and a 1920s Chamber of Commerce booklet called it “one of the best hotels in the South.”',
      'Nearly every out-of-town strawberry buyer stayed at the Oaks, and from 1924 the Log Cabin, for years the area\'s main strawberry auction, stood right next door on Railroad Avenue. Hammond people interviewed around 1930 said growers who watched the buyers settle prices among themselves there banded together into the first strawberry associations.',
      'A 1976 newspaper report was headlined “Landmark Hotel Closes Its Doors,” and the building stood unoccupied when it was nominated to the National Register in 1978. It burned in 1979.',
      // [brief] wave 2 art: traced from the hotel's matchbook
      // [Q298] IMG_7196 (inside of the matchbook), IMG_7169 (hotel ad, undated)
      'Our lettering is traced from the hotel\'s own matchbook. Inside the cover it says “Down in the Land of Strawberries” and lists a coffee shop, a dining room and five efficiency apartments. An undated ad gives rates from $3.00, with steam heat, free parking and some air-conditioned rooms.',
    ],
    facts: [
      { k: 'Opened', v: '1893 (rebuilt after a 1905 fire)' },
      { k: 'Named', v: 'After the 1929 fire' },
      { k: 'Rebuilt', v: '1929, by Favrot & Livaudais' },
      { k: 'Next door', v: 'The Log Cabin strawberry auction, from 1924' },
      { k: 'Closed', v: 'By 1976' },
      { k: 'Burned', v: '1979' },
      { k: 'Where', v: 'Across Railroad Ave. from the depot' },
      { k: 'Its block', v: 'Robert St., S.W. Railroad Ave., Charles St. and Oak St.' },
    ],
    sources: [
      { label: 'National Register of Historic Places nomination form, Oaks Hotel / Casa de Fresa, 1978 (NPGallery)', url: 'https://npgallery.nps.gov/GetAsset/c48e5991-58ca-4c94-8904-5e9e187f1ca4' },
      { label: 'Casa de Fresa Hotel matchbook and an undated hotel ad (photos shared by locals)' },
      { label: 'Wikipedia: Oaks Hotel (destroyed by fire in 1979)', url: 'https://en.wikipedia.org/wiki/Oaks_Hotel' },
    ],
    prefixes: ['casa-de-fresa'],
    tile: 'casa-de-fresa', tone: '#f1e8d2', ink: '#1e1a16',
    note: 'Not affiliated with any current business using the name.',
  },
  {
    slug: 'toggery-shop',
    name: 'The Toggery Shop',
    short: 'Toggery Shop',
    era: 'Closed 2002',
    line: 'Its Art Deco neon sign still hangs on West Thomas Street.',
    story: [
      // [brief] https://hammondhistoricdistrict.org/tour-toggery
      'The Toggery Shop sold men\'s clothing at 105 W. Thomas St. in downtown Hammond until it closed in 2002.',
      'The shop dates from the 1930s. A fire destroyed the building\'s facade in 1947, and its Art Deco neon blade sign, put up when the front was rebuilt, still hangs downtown in the Hammond Historic District.',
      // [Q180] hammondhistoricdistrict.org tour stop 13; myhammond.com historic district text (1930-44 landmarks)
      'The building is Stop 13 on the Hammond Historic District walking tour: basket-weave brickwork on the second story and wine-colored Carrara glass framing the big storefront windows. The district\'s history counts it among the landmarks of its 1930s buildings, for that brickwork, the glass front and the neon sign.',
      // [brief] wave 2 art: sign redrawn flat; logotype traced from the shop's ad
      // [Q298] IMG_7170: the ad, beside a baseball report with the Cardinals in first place, Cepeda and Brock (1967 or 1968)
      'Our designs follow the sign and the logotype from one of the shop\'s own newspaper ads. The ad, from the late 1960s, announces a new shipment of Farah slacks, “Never Need Ironing,” from $7 to $12.50, and places the shop “across from Post Office.”',
    ],
    facts: [
      { k: 'Address', v: '105 W. Thomas St.' },
      { k: 'Closed', v: '2002' },
      { k: 'Sign', v: 'Art Deco neon, after the 1947 fire' },
      { k: 'Storefront', v: 'Wine-colored Carrara glass' },
      { k: 'Walking tour', v: 'Stop 13, Hammond Historic District' },
    ],
    sources: [
      { label: 'Hammond Historic District walking tour: the Toggery Shop', url: 'https://hammondhistoricdistrict.org/tour-toggery' },
      { label: 'Toggery Shop newspaper ad, late 1960s (clipping shared by locals; dated by the baseball report beside it)' },
      { label: 'RoadsideArchitecture.com, Louisiana signs: Toggery Shop (the 1947 fire, the sign, the 2002 closing)', url: 'https://www.roadarch.com/signs/la.html' },
      { label: 'Tangipahoa Parish (myhammond.com): Hammond Historic District, the 1930s landmarks', url: 'https://myhammond.com/tangi/historic/hammond-historic-district' },
    ],
    // GSC Nov 4 - Dec 1: 18 impressions, 0 clicks; queries "toggery shop", "toggery hours". Say up front that it is history (Q124).
    seoTitle: 'The Toggery Shop, Hammond, LA (closed 2002)',
    seoDescription: 'The Toggery Shop, the men\'s clothier at 105 W. Thomas St. in Hammond, closed in 2002. Its Art Deco neon sign still hangs downtown; our tee and hat follow it.',
    prefixes: ['toggery-shop'],
    tile: 'toggery-shop', tone: '#efe5cf', ink: '#1e1a16',
  },
  {
    slug: 'joy-galaxy-drive-in',
    seoTitle: 'Joy Twin / Galaxy Drive-In, Hammond, LA (1968–1992)',
    name: 'Joy Twin / Galaxy Drive-In',
    short: 'Joy / Galaxy Drive-In',
    era: '1968–1992',
    line: 'The Joy, later the Galaxy: a drive-in on Natchez Street, 1968 to 1992.',
    story: [
      // Cinema Treasures 43614 (read 12-11): opened Nov. 7, 1968, single screen, 600 cars, twinned Dec. 6, 1974; drive-ins.com: 2 screens, 600 cars
      'The Joy Drive-In opened on November 7, 1968 with a single screen and room for 600 cars. It was twinned on December 6, 1974, and ran as the Joy Twin.',
      // [brief] https://drive-ins.com/wiki/latjoyd/galaxy-drive-in-theater; Cinema Treasures 43614
      'It went dark in 1984, reopened in 1989 as the Galaxy and closed for good in 1992. It has since been demolished.',
      // [art] both passes
      'Our tees follow the theatre\'s courtesy passes: a driver\'s pass from the Joy and one from the Galaxy, which prints the address, 309 Natchez St.',
    ],
    facts: [
      { k: 'Opened', v: '1968, as the Joy' },
      { k: 'Address', v: '309 Natchez St.' },
      { k: 'Capacity', v: '600 cars' },
      { k: 'Second screen', v: 'December 1974' },
      { k: 'The Galaxy', v: '1989 to 1992' },
      { k: 'Closed', v: '1992' },
    ],
    sources: [
      { label: 'Cinema Treasures: Galaxy Drive-In, Hammond', url: 'https://cinematreasures.org/theaters/43614' },
      { label: 'Courtesy passes of the Joy Drive-In Theatre and the Galaxy Drive In Theatre (photo shared by locals)' },
      { label: 'Drive-ins.com: Galaxy Drive-In Theater, Hammond', url: 'https://drive-ins.com/wiki/latjoyd/galaxy-drive-in-theater' },
    ],
    prefixes: ['joy-drive-in', 'galaxy-drive-in'],
    tile: 'joy-galaxy-drive-in', tone: '#14171c', ink: '#f4ecdd',
    note: 'Not affiliated with the Joy Theater in New Orleans.',
  },
  {
    slug: 'rushs-drive-in',
    seoTitle: 'Rush\'s Drive-In, Hammond, LA: 1722 W. Thomas St.',
    seoDescription: 'Rush\'s Drive-In at 1722 W. Thomas St. in Hammond, LA: fried chicken, sea food, thick malts and sandwiches under two peaked roofs. Our tee restores its ad.',
    name: 'Rush\'s Drive-In\u00a0·\u00a0Hammond',   // never the bare name (Brad's differentiation rule)
    short: 'Rush\'s Drive-In',
    line: '“Louisiana’s Finest Drive In,” at 1722 W. Thomas St.',
    story: [
      // [brief] + [art] the drive-in's own ad
      'Rush\'s Drive-In stood at 1722 W. Thomas St. in Hammond. Its own ad called it “Louisiana\'s Finest Drive In.”',
      // [Q298] IMG_7177: the roof letters in the ad's photo
      'Our tee restores that ad, photo and all. In the photo two peaked roofs, each with its own cupola, rise behind a long flat canopy, and the letters along its edge give the menu: fried chicken, sea food, thick malts and sandwiches.',
      'The ad is nearly all we have. We have found no written history of the drive-in. If you remember it, we\'d love to hear from you.',
    ],
    facts: [{ k: 'Address', v: '1722 W. Thomas St.' }, { k: 'On the roof', v: 'Fried chicken, sea food, thick malts, sandwiches' }],
    sources: [{ label: 'Rush\'s Drive-In advertisement, “Louisiana\'s Finest Drive In” (clipping shared by locals)' }],
    prefixes: ['rushs-drive-in'],
    tile: 'rushs-drive-in', tone: '#e6dcc3', ink: '#1e1a16',
    note: 'Not affiliated with any current business using the name.',
  },
  {
    slug: 'magnolia-inn',
    seoTitle: 'Magnolia Inn Restaurant, Hammond, LA: 1111 W. Thomas St.',
    seoDescription: 'The Magnolia Inn, a motel and 24-hour restaurant at 1111 W. Thomas St. in Hammond, LA in the 1970s. Our tee redraws its roadside sign from a postcard.',
    name: 'Magnolia Inn Restaurant\u00a0·\u00a0Hammond',   // never the bare name (Brad's differentiation rule)
    short: 'Magnolia Inn Restaurant',
    era: '1970s',
    line: 'A motel and 24-hour restaurant at 1111 W. Thomas St.',
    story: [
      // [brief]
      'The Magnolia Inn was a motel and 24-hour restaurant at 1111 W. Thomas St. in Hammond in the 1970s.',
      // [brief] wave 2 art: the sign from a 1970s postcard
      'Our tee redraws its roadside sign from a 1970s postcard. The copy we worked from was mailed from Hammond in August 1978. Its back reads “Motel & 24-Hour Restaurant” and “In town, close to everything,” on the U.S. 190 city route.',
      'The postcard is our only source. We have found no written history of the inn. If you ate there or stayed there, we\'d love to hear from you.',
    ],
    facts: [
      { k: 'Address', v: '1111 W. Thomas St. (U.S. 190 city route)' },
      { k: 'Restaurant', v: 'Open 24 hours' },
      { k: 'Postcard mailed', v: 'August 1978' },
    ],
    sources: [{ label: 'Postcard of the Magnolia Inn and its sign, front and back, postmarked Hammond, August 1978' }],
    prefixes: ['magnolia-inn'],
    tile: 'magnolia-inn', tone: '#dfe9e6', ink: '#1e1a16',
    note: 'Not affiliated with any current business using the name.',
  },
  {
    slug: 'didi-wa',
    seoTitle: 'Didi-Wa Restaurant, Hammond, LA',
    name: 'Didi-Wa Restaurant',
    short: 'Didi-Wa Restaurant',
    line: 'Southern fried chicken, Hammond, La.',
    story: [
      // [brief] nothing else is documented
      'Didi-Wa Restaurant served Southern fried chicken in Hammond, La. The photo we worked from shows the roadside sign out front and a long “Southern fried chicken” board across the gable, over striped awnings. That\'s nearly all we know.',
      'Our tee is redrawn from a photo of the sign shared by locals. If you remember it, we\'d love to hear from you.',
    ],
    facts: [],
    sources: [{ label: 'Photo of the restaurant\'s roadside sign, shared by locals' }],
    prefixes: ['didi-wa'],
    tile: 'didi-wa', tone: '#f6f1e6', ink: '#1e1a16',
  },
  {
    slug: 'fiesta-club',
    seoTitle: 'Fiesta Club, Hammond, LA: Town & Country Plaza',
    seoDescription: 'The Fiesta Club at Town & Country Plaza in Hammond, LA: live bands Thursday to Saturday and a couples\' dance contest in April 1977. Our tee follows its logo.',
    name: 'Fiesta Club',
    short: 'Fiesta Club',
    era: '1970s',
    line: 'Live bands and dance contests at Town & Country Plaza.',
    story: [
      // [Q298] newspaper ad in the Drive screenshots (IMG_7202). The ad prints no year: April 27 fell on a Wednesday in 1977, and
      // "Rocky" (10 Oscar nominations), "Freaky Friday" and "Carrie" are in the cinema ads beside it.
      'The Fiesta Club was a music and dance club at Town & Country Plaza in Hammond in the 1970s.',
      'One newspaper ad gives a week there in April 1977: Windfall on Thursday the 21st, Rock Island on Friday, the Bill Guest Band on Saturday, and a couples\' dance contest the next Wednesday, with first and second prizes. “Rocky” and “Carrie” were playing at the cinemas in the ads beside it.',
      'Our design follows the club\'s own logotype, from that ad. We have not found when the club opened or closed. Remember it? Tell us.',
    ],
    facts: [{ k: 'In the paper', v: 'April 1977' }, { k: 'Live music', v: 'Thursday to Saturday' }, { k: 'Town & Country Plaza', v: '2270 W. Thomas St.' }],
    sources: [{ label: 'Fiesta Club newspaper ad, April 1977 (clipping shared by locals; dated by its Wednesday, April 27 and the films beside it)' }, { label: 'Malls in America: Town & Country Plaza, Hammond', url: 'https://www.mallsinamerica.com/louisiana/town-country-plaza-hammond' }],
    prefixes: ['fiesta-club'],
    tile: 'fiesta-club', tone: '#e9a23b', ink: '#1e1a16',
  },
  {
    slug: 'around-hammond',
    name: 'Around Hammond',
    short: 'Around Hammond',
    line: 'A few designs that don’t belong to one place.',
    story: ['A few designs from around town that don\'t belong to one place.'],
    facts: [],
    sources: [],
    prefixes: ['retro-sketch'],
    tile: 'around-hammond', tone: '#f3ecdd', ink: '#1e1a16',
    catchAll: true,
  },
];

// A story told across several places (no place of its own; products keep their places).
const NAMES: Place[] = [
  {
    slug: 'strawberry-country',
    theme: true,
    name: 'Strawberry Country',
    short: 'Strawberry Country',
    era: '1920s–today',
    line: 'How Hammond lost the strawberry crown to Ponchatoula.',
    locality: 'Tangipahoa Parish',
    seoTitle: 'Strawberry Capital of the World: Hammond or Ponchatoula?',
    seoDescription: 'Ponchatoula took the strawberry crown from Hammond in 1968: 194 rail cars of berries to 17. The auction, the hotel and the first Ponchatoula festival, 1972.',
    story: [
      // [art] the 1946 card; lastrawberryfestival.com/history, read 2026-12-15
      'In 1946 a Hammond postcard called the town “the strawberry capital of the world.” Today that title belongs to Ponchatoula, a few miles down the road, and the story of how it moved is a good one.',
      // NRHP form 1978, as on the Casa de Fresa page
      'Hammond had the buyers. Nearly every out-of-town strawberry buyer stayed at the Oaks Hotel across from the depot, and from 1924 the Log Cabin, for years the area\'s main strawberry auction, stood next door on Railroad Avenue. When the Oaks was rebuilt after a 1929 fire, a contest gave it the name Casa de Fresa, “House of Berries.” In 1937 the college named its new football stadium Strawberry Stadium, to honor local farmers.',
      'Ponchatoula had the berries. Dr. Charles Gideon, a city councilman there from 1966 to 1972, looked up the shipping figures for 1967: 194 railroad carloads from Ponchatoula, 17 from Hammond. In 1968 the Ponchatoula council passed an ordinance declaring the city the Strawberry Capital of the World, and Hammond\'s mayor later took the title off his city\'s signs.',
      'The first Ponchatoula Strawberry Festival followed in April 1972, on one block of North 6th Street: 11 booths, a parade of 65 entries and about 15,000 visitors. The 2027 festival is April 9 to 11 at Memorial Park.',
      'These are the pieces we have from Hammond\'s strawberry years: the 1946 postcard, the stadium, and the berry buyers\' hotel.',
    ],
    facts: [
      { k: 'Log Cabin auction', v: 'From 1924, Railroad Ave., Hammond' },
      { k: 'Shipped in 1967', v: 'Ponchatoula 194 carloads, Hammond 17' },
      { k: 'Title claimed', v: '1968, by city ordinance' },
      { k: 'First festival', v: 'April 1972' },
      { k: '2027 festival', v: 'April 9–11' },
    ],
    sources: [
      { label: 'Ponchatoula Strawberry Festival: History (the 1967 figures, the ordinance, the 1972 festival, the 2027 dates)', url: 'https://lastrawberryfestival.com/history' },
      { label: 'National Register of Historic Places nomination form, Oaks Hotel / Casa de Fresa, 1978 (NPGallery)', url: 'https://npgallery.nps.gov/GetAsset/c48e5991-58ca-4c94-8904-5e9e187f1ca4' },
      { label: 'Wikipedia: Strawberry Stadium', url: 'https://en.wikipedia.org/wiki/Strawberry_Stadium' },
      { label: 'Large-letter linen postcard, "Greetings from Hammond, Louisiana", Curt Teich & Co., 1946' },
    ],
    prefixes: ['greetings-from-hammond', 'strawberry-stadium', 'casa-de-fresa'],
    tile: 'greetings-from-hammond', tone: '#e9dfc8', ink: '#1e1a16',
    note: 'Not affiliated with the Ponchatoula Strawberry Festival, Southeastern Louisiana University or any current business using these names.',
  },
  {
    // [sources read 2026-12-16] 1977 per the center's own history and Wikipedia; a 2008 blog says 1976. No source lists the small stores.
    slug: 'old-hammond-square-mall',
    theme: true,
    name: 'The old Hammond Square Mall',
    short: 'The old Hammond Square Mall',
    era: '1977–2007',
    line: 'The indoor mall at I-12 before the open-air center.',
    seoTitle: 'The Old Hammond Square Mall (1977–2007): Stores and History',
    seoDescription: 'The old indoor Hammond Square Mall in Hammond, Louisiana: opened 1977 with D. H. Holmes and Sears, JCPenney from 1979, closed March 31, 2007.',
    story: [
      'Before the open-air shopping center there was an indoor mall. Hammond Square Mall opened in 1977 where I-12 meets Southwest Railroad Avenue, with two big stores: D. H. Holmes, the New Orleans department store, and Sears. JCPenney came in 1979 as the third, and the mall grew to about 431,000 square feet.',
      'D. H. Holmes became Dillard\'s in 1989. By one visitor\'s estimate about a third of the mall was empty near the end, with the JCPenney store closed.',
      'The last day was March 31, 2007. The indoor mall was torn down around Dillard\'s, Sears and the Rite Aid, which stayed, and the open-air Hammond Square held its grand opening in October 2009. Sears and the Rite Aid came down too, by 2019.',
      'We have not found a list of the smaller stores, the food counters or a photo of the inside from the 1980s or 90s. If you worked there, or kept a picture, we would like to hear from you.',
      'We do not make a Hammond Square shirt. These pieces are from the Toggery Shop, the clothing store downtown.',
    ],
    facts: [
      { k: 'Opened', v: '1977' },
      { k: 'First stores', v: 'D. H. Holmes and Sears' },
      { k: 'Closed', v: 'March 31, 2007' },
      { k: 'There now', v: 'The open-air center, since October 2009' },
    ],
    listFirst: true,
    list: {
      h: 'The big stores of the old mall',
      items: [
        { n: 'D. H. Holmes', t: 'From 1977; Dillard\'s since 1989' },
        { n: 'Sears', t: 'From 1977; the building was torn down by 2019' },
        { n: 'JCPenney', t: 'From 1979; the old store was torn down in 2007 and a new one built in the open-air center' },
        { n: 'Rite Aid', t: 'Outlasted the indoor mall; torn down by 2019' },
      ],
    },
    piecesTitle: 'From a Hammond store before the mall',
    // HM's top Google page (GSC 28 days 6/108 pos 8.5): its only products are the Toggery's, so the row links the Toggery story (Q385)
    piecesLink: { slug: 'toggery-shop', label: 'The Toggery Shop story, 105 W. Thomas St. →' },
    sources: [
      { label: 'Hammond Square: About (the 1977 and 1979 openings, the redevelopment)', url: 'https://www.hammondsquare.com/about' },
      { label: 'Wikipedia: Hammond Square', url: 'https://en.wikipedia.org/wiki/Hammond_Square' },
      { label: 'WAFB, "Old Hammond Square Mall Getting New Look" (May 3, 2007)', url: 'https://www.wafb.com/story/6464389/old-hammond-square-mall-getting-new-look' },
      { label: 'Urban Prairie Wasteland, "Dead Malls of Louisiana: Hammond Square" (Oct. 26, 2008)', url: 'https://urbanprairiewasteland.blogspot.com/2008/10/dead-malls-of-louisiana-hammond-square.html' },
      { label: 'Stirling Properties (Jan. 28, 2020): the Sears and Rite Aid buildings', url: 'https://www.stirlingprop.com/?p=19440' },
    ],
    prefixes: ['toggery-shop'],
    tile: 'toggery-shop', tone: '#efe5cf', ink: '#1e1a16',
    note: 'Not affiliated with Hammond Square, its owners or any store named here.',
  },
];


// Colour of single-colour products (their Shopify variants carry only a size).
const SINGLE_COLOR: Record<string, string> = {
  'cave-tangi-tee-black': 'Black',
  'cave-tangi-tee-white': 'White',
  'cave-tangi-tee-cream': 'Cream',
  'cave-tangi-dad-hat-black': 'Black',
  'cave-tangi-dad-hat-forest': 'Forest',
  'cave-tangi-dad-hat-khaki': 'Khaki',
  'hammond-phys-ed-ringer-tee': 'Natural / Black',
  'tornadoes-crew-neck-sweatshirt': 'White',
  'retro-sketch-raglan-baby-tee': 'White / Black',
  'retro-sketch-3-4-sleeve-raglan': 'White / Black',
};

// Size chart by blank, read from the Printful mockup file name (new products need no entry here).
// Blanks without a Printful chart on file (sweatshirt, raglans) show no chart rather than a wrong one.
function blankFor(handle: string, imageUrl = ''): Blank | null {
  if (handle.includes('ringer') || imageUrl.includes('unisex-ringer-t-shirt')) return 'ringer';
  if (imageUrl.includes('cotton-heritage-mc1082')) return 'mc1082';
  if (imageUrl.includes('bella-canvas-3001') || imageUrl.includes('unisex-staple-t-shirt')) return 'bc3001';
  return null;
}

// Homepage "Start here" picks, in order. AUTO_START adds the first piece of any place not covered here.
// Brad 10-29 (SFV, applied to every town): the designs drawn from a place's own sign, ad or card lead; our own
// generic designs (phys. ed., greetings) come last. Neighbours alternate garment colour where the catalog allows.
const START_HERE = [
  'cave-tangi-tee-black',
  'didi-wa-restaurant-sign-tee',
  'magnolia-inn-restaurant-sign-tee',
  'fiesta-club-tee',
  'toggery-shop-logo-tee',
  'cave-tangi-dad-hat-black',
  'casa-de-fresa-hotel-dixie-home-ad-tee',
  'strawberry-stadium-framed-poster-12-16',
  'rushs-drive-in-tee',
  'tornadoes-crew-neck-sweatshirt',
  'galaxy-drive-in-courtesy-pass-tee-natural',
  'hammond-phys-ed-ringer-tee',
  'greetings-from-hammond',
];

// Site copy where the store description needs more (frame and garment details from the Printful product).
const DESC_OVERRIDE: Record<string, string> = {
  'greetings-from-hammond': 'A large-letter linen postcard from 1946, published by Curt Teich & Co. The back of the card calls Hammond "the strawberry capital of the world." • Printed on thick enhanced-matte paper • Black wood frame • 8×10, 11×14 or 16×20 in',
  'strawberry-stadium-framed-poster-12-16': 'A 1940 linen postcard of Strawberry Stadium at Southeastern Louisiana College, published by Curt Teich & Co. The stadium was built in 1937 as a WPA project and named to honor local farmers. • Printed on thick enhanced-matte paper • Black wood frame, 12×16 in',
  'cave-tangi-tee-black': 'Drink. Dine. Dance. The Cave Tangi opened in October 1938 on Highway 51, just north of Ponchatoula on the road to Hammond. Across the road, the Cave Tangi Drive-In opened in July 1949. People still talk about it. • Cotton Heritage MC1082 premium tee • 100% combed ring-spun cotton, 5.5 oz',
  'cave-tangi-tee-white': 'Drink. Dine. Dance. The Cave Tangi opened in October 1938 on Highway 51, just north of Ponchatoula on the road to Hammond. Across the road, the Cave Tangi Drive-In opened in July 1949. People still talk about it. • Cotton Heritage MC1082 premium tee • 100% combed ring-spun cotton, 5.5 oz',
  'cave-tangi-tee-cream': 'Drink. Dine. Dance. The Cave Tangi opened in October 1938 on Highway 51, just north of Ponchatoula on the road to Hammond. Across the road, the Cave Tangi Drive-In opened in July 1949. People still talk about it. • Cotton Heritage MC1082 premium tee • 100% combed ring-spun cotton, 5.5 oz',
  'hammond-phys-ed-ringer-tee': 'Standard issue. Our own gym-class design: HAMMOND arched over a blank name banner and PHYSICAL ED., on a natural ringer with black trim. • 100% combed ring-spun cotton • Contrast ringer collar and sleeve cuffs',
};

// Gift pairs: a tee + a hat, each pair clears the free-shipping line ($34 + $32).
const PAIRS: Pair[] = [
  { title: 'The Roadhouse', items: [{ h: 'cave-tangi-tee-black', label: 'Black' }, { h: 'cave-tangi-dad-hat-khaki', label: 'Khaki' }], note: 'Drink, dine, dance: the Cave Tangi on a tee and a cap.' },
  { title: 'The Gym Class', items: [{ h: 'hammond-phys-ed-ringer-tee' }, { h: 'cave-tangi-dad-hat-black', label: 'Black' }], note: 'Phys. ed. by day, the Cave Tangi on a Friday night.' },
  { title: 'The Highway 51', items: [{ h: 'cave-tangi-tee-cream', label: 'Cream' }, { h: 'cave-tangi-dad-hat-forest', label: 'Forest' }], note: 'For the drive down Highway 51, just north of Ponchatoula.' },
];

// Same design in other colours lives in separate Shopify products: one card in grids, linked swatches on the page.
const FAMILIES: string[][] = [
  ['cave-tangi-tee-black', 'cave-tangi-tee-white', 'cave-tangi-tee-cream'],
  ['cave-tangi-dad-hat-black', 'cave-tangi-dad-hat-forest', 'cave-tangi-dad-hat-khaki'],
];

// Display names (Shopify titles carry the colour and frame size; the site shows those as options).
const TITLE_OVERRIDE: Record<string, string> = {
  'cave-tangi-tee-black': 'Cave Tangi Tee (Black)',
  'cave-tangi-tee-white': 'Cave Tangi Tee (White)',
  'cave-tangi-tee-cream': 'Cave Tangi Tee (Cream)',
  'cave-tangi-dad-hat-black': 'Cave Tangi Dad Hat (Black)',
  'cave-tangi-dad-hat-forest': 'Cave Tangi Dad Hat (Forest)',
  'cave-tangi-dad-hat-khaki': 'Cave Tangi Dad Hat (Khaki)',
  'hammond-phys-ed-ringer-tee': 'Hammond Phys. Ed. Ringer Tee',
  'greetings-from-hammond': 'Greetings from Hammond Postcard Framed Print',
  'strawberry-stadium-framed-poster-12-16': 'Strawberry Stadium Postcard Framed Print',
};
const FRAME_SIZE: Record<string, string> = {
  'strawberry-stadium-framed-poster-12-16': '12×16 in, black wood frame',
};

const FAQ: Faq[] = [
  { q: 'Are you affiliated with these businesses?', a: 'No. Nostalgic Hammond is an independent tribute shop. We research each place from postcards, old ads and photos, and restore or redraw the art ourselves. We are not affiliated with or endorsed by the businesses, schools or institutions shown.' },
  { q: 'How do the sizes run?', a: 'Our tees fit like a classic unisex tee. Where we have the maker\'s size chart, it\'s on the product page with flat measurements; lay a favorite shirt flat and compare. Between sizes? Size up for a relaxed fit. Hats are one size with an adjustable strap.' },
  { q: 'When will my order arrive?', a: 'Everything is made to order. Most orders ship in 2–5 business days, then take 3–4 business days to reach most US addresses.' + (HOLIDAY_CUTOFF ? ' For Christmas delivery, order by ' + HOLIDAY_CUTOFF + ' with standard shipping.' : '') },
  { q: 'What if something is wrong with my order?', a: 'If your item arrives misprinted, damaged or wrong, email us a photo within 30 days of delivery and we will send a replacement or refund at no cost.' },
  { q: 'Can I return it if it doesn\'t fit?', a: 'Because each piece is printed just for you, we can\'t take back items for fit or a change of mind. Check the size chart first, and email us if you\'re unsure; we\'ll help you pick.' },
  { q: 'Do you ship outside the US?', a: 'Right now we ship within the United States only.' },
  { q: 'Does the welcome discount still get free shipping?', a: 'Free shipping applies when your order total is $' + FREE_SHIP + ' or more after any discount code.' },
];

export const hammond: TownContent = {
  PLACES, NAMES, FALLBACK_PLACE: 'around-hammond', HIDE_EMPTY_PLACES: true,
  HELD_PREFIXES: [], SINGLE_COLOR, TYPE_OVERRIDE: { 'tornadoes-crew-neck-sweatshirt': 'Sweatshirt' }, blankFor,
  START_HERE, AUTO_START: true,
  NOTE_BY_PREFIX: {}, DESC_OVERRIDE, PAIRS, FAMILIES, MEMBER_LABEL: {}, TITLE_OVERRIDE, FRAME_SIZE, FAQ,
  // The pilot's products are untagged. New ones are tagged town:hammond-next (the live legacy site skips them, on
  // purpose) or town:hammond. Any other town tag (town:hattiesburg, ...) belongs to another site.
  CATALOG_QUERY: null,
  includeTags: (tags) => {
    const t = tags.map((x) => x.trim().toLowerCase()).filter((x) => x.startsWith('town:'));
    return t.length === 0 || t.includes('town:hammond') || t.includes('town:hammond-next');
  },
  PRODUCT_IMAGES: productImages as Record<string, string>,
  OPAQUE_IMAGES: opaqueImages,
  // Print close-ups: the pilot's hand-made close-up shots (public/images/*-06.png), resized.
  DETAIL: ['cave-tangi-tee-black', 'cave-tangi-tee-white', 'cave-tangi-tee-cream', 'tornadoes-crew-neck-sweatshirt'],
  DETAIL_DIR: '/images/hm/detail',
  SOCK_FIX: ['casa-de-fresa-hotel-socks'], SOCK_DIR: '/images/hm/socks',
  STALE_IMAGE: null,
  PLACE_DIR: '/images/hm/places',
  ADD_ONS: ['cave-tangi-dad-hat-black', 'cave-tangi-dad-hat-khaki', 'cave-tangi-dad-hat-forest', 'cave-tangi-tee-black', 'hammond-phys-ed-ringer-tee', 'greetings-from-hammond', 'strawberry-stadium-framed-poster-12-16'],
  MATE_FALLBACK: { Tee: 'cave-tangi-dad-hat-black', Sweatshirt: 'cave-tangi-dad-hat-black', Hat: 'cave-tangi-tee-black', 'Framed print': null },
  TYPE_IMG: {
    Tee: 'cave-tangi-tee-black', Sweatshirt: 'tornadoes-crew-neck-sweatshirt', Hat: 'cave-tangi-dad-hat-khaki', 'Framed print': 'greetings-from-hammond',
  },
  COPY: {
    homeTitle: 'Hammond, Ponchatoula & Tangipahoa tees',
    metaDescription: 'Tees, hats and framed prints redrawn from the places Hammond, Ponchatoula and Tangipahoa Parish remember: the Cave Tangi, Strawberry Stadium and Hammond High.',
    ogImage: '/images/hm/og.jpg',
    placesTitle: 'Lost Hammond, Louisiana Places: Cave Tangi to the Toggery Shop',
    placesDesc: 'Lost Hammond, Ponchatoula and Tangipahoa Parish stories, from the Cave Tangi on Highway 51 to Strawberry Stadium, each with its story and sources.',
    shopTitle: 'Hammond, Louisiana T-Shirts, Hats & Prints',
    giftsTitle: 'Hammond, Louisiana Gifts: T-Shirts, Hats & Prints',
    shopDesc: 'Every Nostalgic Hammond t-shirt, sweatshirt, hat and framed print from Hammond, Ponchatoula and Tangipahoa Parish, by place and by type.',
    footerBlurb: 'Tees, hats and prints for the places Hammond, Ponchatoula and Tangipahoa Parish remember, redrawn and restored from the original signs, ads and postcards. Made to order, one at a time.',
    footerLegalHtml: 'Nostalgic Hammond is an independent tribute shop, not affiliated with or endorsed by the businesses, schools or institutions shown.',
    aboutDesc: 'How Nostalgic Hammond researches, restores and redraws the places Hammond remembers, and where every image comes from.',
    termsArtworkHtml: 'The designs on this site were researched, restored and redrawn by Nostalgic Hammond. Please don\'t copy or resell them.',
  },
};
