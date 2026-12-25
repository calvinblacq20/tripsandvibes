/* ==========================================================================
   Trips & Vibes: trips, dates and prices
   --------------------------------------------------------------------------
   This is the only file to edit when a date, price or deposit changes.
   Every page (cards, trip pages, booking forms, date list) reads from here.

   DEPARTURES  Dates people can book. A date disappears by itself on the day
               it leaves, so you only ever add new lines. Prices read
               "per person" unless you add note: '...'
   TRIPS       The trips themselves. "id" is what appears in the web address:
               trip.html?trip=dubai
   Pictures live in assets/img. Write the name without ".jpg".
   bannerPos    Which part of the top photo to show. "calc(var(--over) - 30vw)"
                keeps one line of the photo just above the name of the trip, so
                the name never runs across a face: 30 is how far down that line
                is, in hundredths of the photo's width.
   bannerPhone  Another photo for phones: name@position
   ========================================================================== */

window.TV = {

  contact: {
    whatsapp: '233240978931',
    phones: ['024 097 8931', '020 222 8402'],
    email: 'TripsandVibesGh24@gmail.com'
  },

  departures: [
    { start: '2026-12-24', title: 'Accra City Tour & Food Crawl', time: '10 AM to 5 PM', pickup: 'Accra Mall', price: 'GHS 700', deposit: 'GHS 200', trip: 'accra-city' },
    { start: '2026-12-25', title: 'Aburi Gardens, Boti Falls & Adoko Farms', time: '6 AM', pickup: 'Accra Mall', price: 'GHS 950', deposit: 'GHS 350', trip: 'aburi-boti' },
    { start: '2026-12-26', title: 'Boxing Day at Aqua Safari', time: '9 AM', pickup: 'Accra Mall', price: 'GHS 1,300', deposit: 'GHS 500', trip: 'aqua-safari' },
    { start: '2026-12-28', title: 'Cape Coast Castle & Kakum', time: '6 AM', pickup: 'Accra Mall', price: 'GHS 850', deposit: 'GHS 350', trip: 'cape-coast' },
    { start: '2027-01-04', title: 'Amedzofe Canopy Walkway', time: '', pickup: '', price: 'Ask for the price', deposit: '', trip: 'volta' },
    { start: '2027-01-27', title: 'Morocco & Dubai', time: '', pickup: '', price: 'From GHS 34,999', note: 'per person, room sharing', deposit: 'GHS 5,000', trip: 'morocco-dubai' }
  ],

  trips: [
    {
      id: 'dubai', name: 'Dubai', where: 'abroad', place: 'United Arab Emirates',
      line: 'Red dunes, marina nights and a skyline you have to see for yourself.',
      price: 'From GHS 18,999', priceNote: '2026 prices, per person sharing', deposit: 'GHS 5,000', pickup: '',
      cover: 'dubai-museum', banner: 'dubai-aquarium', bannerPos: '50% calc(var(--over) - 30vw)', bannerPhone: 'dubai-museum@50% 12%',
      intro: 'The city, the desert and dinner on the water, in one package from Accra.',
      headline: 'Dunes by day, dhow dinner by night',
      about: 'We take groups from Accra to Dubai through the year. Flight, visa, insurance, hotel and tours come in one package, so the only thing left to plan is what to wear.',
      doing: ['Burj Khalifa and the fountain show', 'Desert safari with buffet dinner', 'Dhow cruise with buffet dinner', 'Dubai city tour and abra ride', 'Museum of the Future', 'Gold and Spice Souks'],
      gets: ['Return flights', 'Visa fees', 'Travel insurance', 'Hotel with daily breakfast', 'Airport pickup and drop-off', 'Tours and transfers'],
      shots: ['dubai-street', 'dubai-camel'], wide: 'dubai-jetski',
      slides: ['dubai-dhow', 'hero-dune', 'hero-burj', 'hero-desert'],
      boxes: [
        { h: 'The Desert', p: 'Red sand, camels and quad bikes, with a buffet dinner to end the day.' },
        { h: 'The Water', p: 'A dhow cruise with dinner, an abra ride, and jet skis if you are brave.' },
        { h: 'The City', p: 'Burj Khalifa, Dubai Mall and time to bargain in the Gold and Spice Souks.' }
      ],
      said: { t: 'Fun packed trip to Dubai, July edition.', by: 'Our TikTok, July 2026' }
    },
    {
      id: 'aqua-safari', name: 'Aqua Safari', where: 'ghana', place: 'Ada, Ghana',
      line: 'Boat cruise, buffalo feeding and a long buffet by the water.',
      price: 'GHS 1,300', priceNote: 'per person', deposit: 'GHS 500', pickup: 'Accra Mall, 9 AM',
      cover: 'aqua-canoe', banner: 'hero-canoe', bannerPos: '50% calc(var(--over) - 30vw)', bannerPhone: 'aqua-gate@50% 27%',
      intro: 'Boats, buffalo, a buffet and a whole day by the water.',
      headline: 'A day on the water, far from Accra traffic',
      about: 'Aqua Safari Resort sits on the water at Ada. We handle the bus, the entry fees and the food. You bring your swimwear, we bring the camera.',
      doing: ['Boat cruise', 'Mangrove boat ride', 'Monkey feeding', 'Water buffalo feeding', 'Swimming and beach volleyball', 'Photoshoot'],
      gets: ['Buffet lunch and dinner', 'Entry fees', 'Photography', 'Snacks on the bus', 'Bottled water', 'Pickup at Accra Mall'],
      shots: ['aqua-group', 'aqua-buffalo'], wide: 'aqua-jetski',
      slides: ['hero-lawn', 'hero-boat', 'hero-swing', 'hero-gate'],
      boxes: [
        { h: 'On The Water', p: 'A boat cruise, canoes and a slow ride through the mangroves.' },
        { h: 'At The Eco Park', p: 'Feed the monkeys, then meet the water buffalo up close.' },
        { h: 'At The Table', p: 'Buffet lunch and dinner, with snacks and water on the bus.' }
      ],
      said: { t: 'Bring your squad or come solo and leave with new friends.', by: 'Our TikTok, May 2026' }
    },
    {
      id: 'cape-coast', name: 'Cape Coast & Kakum', where: 'ghana', place: 'Central Region, Ghana',
      line: 'The castle, the canopy walkway and games on the beach.',
      price: 'GHS 850', priceNote: 'per person', deposit: 'GHS 350', pickup: 'Accra Mall, 6 AM',
      cover: 'cape-canopy', banner: 'cape-castle', bannerPos: '50% 35%', bannerPhone: 'cape-door@50% 50%',
      intro: 'Cape Coast Castle, Kakum National Park and the beach in one day.',
      headline: 'History in the castle, heights in the forest',
      about: 'We walk through Cape Coast Castle together and take our time at the Door of Return. The day also takes you up into the trees at Kakum and down to the beach for games before the road home.',
      doing: ['Cape Coast Castle', 'Kakum National Park', 'Canopy walkway', 'Beach games', 'Photoshoot'],
      gets: ['Transportation', 'Lunch', 'Entry fees', 'Photography', 'Snacks on the bus', 'Bottled water'],
      shots: ['cape-survived', 'cape-visitor'], wide: 'cape-door',
      slides: ['cape-canopy', 'hero-dungeon', 'hero-walkway'],
      boxes: [
        { h: 'The Castle', p: 'The dungeons, the courtyard and the Door of Return. It is heavy, and it matters.' },
        { h: 'The Canopy', p: 'A rope walkway high in the forest. Cross it and you have earned the “I survived” photo.' },
        { h: 'The Beach', p: 'Games, photos and sea air to end the day on a light note.' }
      ],
      said: { t: 'History, nature, beach and vibes. The perfect Saturday getaway!', by: 'Our TikTok, May 2026' }
    },
    {
      id: 'keta', name: 'Keta Staycation', where: 'ghana', place: 'Keta, Ghana',
      line: 'Tents, a bonfire, sip and paint, and the sea at your feet.',
      price: 'GHS 950', priceNote: 'December 2026 edition', deposit: '', pickup: '',
      cover: 'keta-hut', banner: 'hero-hut', bannerPos: '50% calc(var(--over) - 31vw)', bannerPhone: 'keta-hut@50% 0%',
      intro: 'Three days of beach, games and good company at Keta Sand & Sea Resort.',
      headline: 'A weekend by the sea with new friends',
      about: 'We camp at Keta Sand & Sea Resort for three days of games, food and good company. Come for the night beach party. Stay for breakfast by the sea.',
      doing: ['Night beach party', 'Bonfire', 'Sip and paint', 'Beach volleyball', 'Archery', 'Swimming'],
      gets: ['Tent accommodation', 'All-round transportation', 'Breakfast and dinner', 'Drinking water', 'Snacks on the bus'],
      shots: ['keta-paint', 'keta-camp'], wide: 'keta-night',
      slides: ['keta-food', 'hero-paint', 'hero-hut'],
      boxes: [
        { h: 'By Day', p: 'Volleyball, archery, swimming and an easel with your name on it.' },
        { h: 'By Night', p: 'A beach party, a bonfire and people you had not met on Friday.' },
        { h: 'In Between', p: 'A tent by the sea, with breakfast and dinner taken care of.' }
      ],
      said: { t: 'Memories were made. Time was had.', by: 'Keta Sand & Sea Resort, October 2026' }
    },
    {
      id: 'volta', name: 'Volta & Mount Gemi', where: 'ghana', place: 'Volta Region, Ghana',
      line: 'Mountain hikes, canopy views and island weekends on the Volta.',
      price: 'From GHS 680', priceNote: '2026 prices, per person', deposit: '', pickup: '',
      cover: 'volta-gemi', banner: 'hero-gemi', bannerPos: '50% 30%', bannerPhone: 'volta-gemi@50% 40%',
      intro: 'Mount Gemi, the Amedzofe canopy walkway and weekends by the river.',
      headline: 'Climb for the view, stay for the bonfire',
      about: 'The Volta Region is where we go for height and green. Day trips take in Mount Gemi and the Amedzofe canopy walkway. Longer weekends add waterfalls, canoes and a night party.',
      doing: ['Mount Gemi hike', 'Amedzofe canopy walkway', 'Tafi Atome monkey sanctuary', 'Ote Waterfall', 'Canoe tour', 'Bonfire and night party'],
      gets: ['Transportation', 'Room or tent on weekends', 'Breakfast and dinner on weekends', 'Games and activities', 'Photography'],
      shots: ['volta-boat', 'gemi-trail'], wide: 'afadja',
      slides: [],
      boxes: [
        { h: 'The Mountain', p: 'Hike up to the cross on Mount Gemi and see how far the green goes.' },
        { h: 'The Island', p: 'Canoes, a bonfire and a night party on our island weekends.' },
        { h: 'The Detours', p: 'Monkeys at Tafi Atome and the spray of Ote Waterfall.' }
      ],
      said: { t: 'Come solo. Come with your partner. Come with your friends. Come ready to make memories!', by: 'Our TikTok, September 2026' }
    },
    {
      id: 'cape-town', name: 'Cape Town', where: 'abroad', place: 'South Africa',
      line: 'Penguins at Boulders, new streets and a week of firsts.',
      price: 'USD 1,850', priceNote: 'July 2026 edition', deposit: 'USD 500', pickup: '',
      cover: 'capetown-mandela', banner: 'hero-mandela', bannerPos: '50% calc(var(--over) - 37vw)', bannerPhone: 'capetown-mandela@50% 5%',
      intro: 'A week in South Africa, sorted before you leave Accra.',
      headline: 'New city. New adventures. New memories.',
      about: 'Seven days in South Africa with your flights, hotel, breakfast, insurance and tours in one price. Tell us your dates and we will let you know when the next group flies.',
      doing: ['Boulders Visitor Centre', 'Nelson Mandela statue', 'Tours and activities with the group'],
      gets: ['Return flights', 'Accommodation, room sharing', 'Daily breakfast', 'Travel insurance', 'Tours and activities', 'Airport pickup and drop-off'],
      shots: ['capetown-boulders', 'capetown-mandela'], wide: '',
      slides: [],
      boxes: [
        { h: 'The Penguins', p: 'Boulders is famous for its penguins, and it makes a great photo.' },
        { h: 'The Streets', p: 'A new city to walk, taste and photograph with the group.' },
        { h: 'The Package', p: 'Flights, hotel, breakfast, insurance and tours in one price.' }
      ],
      said: { t: 'Cape Town is calling. Answer the call!', by: 'Our TikTok, May 2026' }
    },
    {
      id: 'morocco-dubai', name: 'Morocco & Dubai', where: 'abroad', place: 'Two countries, one trip',
      line: 'Medinas, a desert valley and a balloon ride, then on to Dubai.',
      price: 'From GHS 34,999', priceNote: 'per person, room sharing', deposit: 'GHS 5,000', pickup: '',
      cover: 'dubai-camel', banner: 'hero-dune', bannerPos: '50% calc(var(--over) - 157px - 19.2vw)', bannerPhone: 'dubai-quad@50% 21%',
      intro: 'Leaving on 27 January 2027. Pay a deposit now and the rest in instalments.',
      headline: 'Two dream destinations. One unforgettable adventure.',
      about: 'This trip leaves on 27 January 2027 and covers two countries in one go. A deposit holds your seat, and you clear the rest in instalments.',
      doing: ['Jardin Majorelle and Tangier', 'Dades Valley and medina market', 'Hot-air balloon', 'Burj Khalifa and the fountain show', 'Desert safari and dhow cruise', 'Museum of the Future'],
      gets: ['All-round multi-city flight', 'Accommodation, sharing or single', 'Visa fees and travel insurance', 'Daily breakfast', 'Tours and attractions', 'Airport pickup and drop-off'],
      shots: ['dubai-street', 'dubai-marina'], wide: 'dubai-jump',
      slides: ['dubai-aquarium', 'dubai-dhow', 'hero-burj'],
      note: 'The photos on this page are from our Dubai trips.',
      boxes: [
        { h: 'Morocco', p: 'Jardin Majorelle, Tangier, the Dades Valley, a medina market and a hot-air balloon.' },
        { h: 'Dubai', p: 'Burj Khalifa, desert safari, dhow cruise and the Gold and Spice Souks.' },
        { h: 'Instalments', p: 'GHS 5,000 holds your seat. The rest is spread out before you fly.' }
      ],
      said: { t: 'This isn’t just a trip, it’s an experience!', by: 'Morocco & Dubai, 2027' }
    },
    {
      id: 'shai-hills', name: 'Shai Hills & Akosombo', where: 'ghana', place: 'Greater Accra and Eastern Region',
      line: 'Caves, wide open plains and a stop at Akosombo Bridge.',
      price: 'GHS 950', priceNote: 'December 2026 edition', deposit: 'GHS 350', pickup: 'Accra Mall, 6 AM',
      cover: 'shai-hills', banner: 'hero-hills', bannerPos: '50% 45%', bannerPhone: 'shai-hills@50% 45%',
      intro: 'An easy day out of Accra, with a big view in the middle of it.',
      headline: 'Big rocks, old caves and the river at Akosombo',
      about: 'We climb for the view at Shai Hills, look inside Sayu Caves, then take the road to Akosombo for the bridge and the river. Lunch and entry fees are part of the price.',
      doing: ['Shai Hills', 'Sayu Caves', 'Bright Park', 'Bridgeview Resort', 'Akosombo Bridge', 'Photoshoot'],
      gets: ['Transportation', 'Lunch', 'Entry fees', 'Photography', 'Snacks on the bus', 'Bottled water'],
      shots: ['hero-view'], wide: '',
      slides: [],
      boxes: [
        { h: 'The View', p: 'One climb, and the plains open up in every direction.' },
        { h: 'The Caves', p: 'Sayu Caves, cool and quiet after the sun outside.' },
        { h: 'The River', p: 'Akosombo Bridge and Bridgeview Resort to end the day by the water.' }
      ],
      said: { t: 'Travel More. Vibe More.', by: 'Trips & Vibes' }
    },
    {
      id: 'aburi-boti', name: 'Aburi, Boti Falls & Adoko Farms', where: 'ghana', place: 'Eastern Region, Ghana',
      line: 'A waterfall, a garden, a farm and a three-headed palm in one day.',
      price: 'GHS 950', priceNote: 'per person', deposit: 'GHS 350', pickup: 'Accra Mall, 6 AM',
      cover: 'aburi-road', banner: 'aburi-paintball', bannerPos: '50% calc(var(--over) - 80.6vw)', bannerPhone: 'boti-trail@50% 26%',
      intro: 'Boti Falls, Umbrella Rock and Aburi Gardens, with an early start from Accra.',
      headline: 'A green day out in the Eastern Region',
      about: 'We leave Accra at 6 AM for Boti Falls, Umbrella Rock and the ancient caves, with Aburi Gardens and Adoko Farms on the way. Wear shoes you do not mind getting wet.',
      doing: ['Boti Falls', 'Umbrella Rock', 'Three-headed palm tree', 'Ancient caves hike', 'Aburi Gardens', 'Adoko Farms'],
      gets: ['Transportation', 'Lunch', 'Entry fees', 'Photography', 'Snacks on the bus', 'Bottled water'],
      shots: ['boti-trail', 'aburi-pair'], wide: '',
      slides: [],
      note: 'The paintball photos are from our March 2026 Aburi trip.',
      boxes: [
        { h: 'The Falls', p: 'The trail down to Boti Falls, and the spray that meets you there.' },
        { h: 'The Rocks', p: 'Umbrella Rock and a hike through the ancient caves.' },
        { h: 'The Gardens', p: 'Aburi’s tall palms, then a stop at Adoko Farms.' }
      ],
      said: { t: 'It’s not always glamorous as you see it. All for one goal.', by: 'Behind the scenes at Boti Falls, August 2026' }
    },
    {
      id: 'senegal-cote-divoire', name: 'Senegal & Côte d’Ivoire', where: 'abroad', place: 'Two countries, one trip',
      line: 'City tours, food markets, Gorée Island and the Pink Lake.',
      price: 'GHS 18,499', priceNote: 'August 2026 edition', deposit: '', pickup: '',
      cover: 'drummers', banner: 'hero-drummers', bannerPos: '50% 12%', bannerPhone: 'hero-drummers@100% 0%',
      intro: 'Land in Abidjan, fly on to Dakar, come home with stories.',
      headline: '2 countries. 1 trip. Unlimited vibes.',
      about: 'You arrive in Abidjan and fly on to Dakar. City tours, food markets, Gorée Island and the Pink Lake fill the days in between. We also run Côte d’Ivoire on its own by road, from GHS 5,000 in November 2026.',
      doing: ['Abidjan city tour', 'St Paul’s Cathedral', 'Allocodrome food market', 'Gorée Island', 'Pink Lake', 'African Renaissance Monument'],
      gets: ['Flights', 'Five nights of accommodation', 'Daily breakfast', 'Airport transfers', 'Tours and activities', 'Instalment payments'],
      shots: ['abidjan', 'drummers'], wide: '',
      slides: [],
      boxes: [
        { h: 'Abidjan', p: 'La Pyramide, St Paul’s Cathedral and grilled chicken at the Allocodrome.' },
        { h: 'Dakar', p: 'The Renaissance Monument, Sandaga Market and a boat to Gorée Island.' },
        { h: 'The Pink Lake', p: 'A detour out of the city for water you have to see to believe.' }
      ],
      said: { t: 'Africa, but make it an experience.', by: 'Our TikTok, July 2026' }
    },
    {
      id: 'accra-city', name: 'Accra City Tour & Food Crawl', where: 'ghana', place: 'Accra, Ghana',
      line: 'Independence history by day, local food all the way through.',
      price: 'GHS 700', priceNote: 'per person', deposit: 'GHS 200', pickup: 'Accra Mall, 10 AM',
      cover: 'aqua-buffet', banner: 'accra-city', bannerPos: '50% 50%', bannerPhone: 'accra-city@50% 50%',
      intro: 'See the city the way we would show it to a friend.',
      headline: 'A full day in Accra, with a plate in your hand',
      about: 'We start at 10 AM and move through the city together: the W.E.B. Du Bois Center, Kwame Nkrumah Memorial Park, Black Star Square and plenty of places to eat on the way.',
      doing: ['W.E.B. Du Bois Center', 'Kwame Nkrumah Memorial Park', 'Black Star Square', 'Local food tasting', 'Photography', 'Nightlife'],
      gets: ['Transportation', 'Lunch buffet', 'Snacks on the bus', 'Drinking water', 'Photography'],
      shots: [], wide: 'keta-food',
      slides: [],
      boxes: [
        { h: 'The History', p: 'The Du Bois Center and Kwame Nkrumah Memorial Park, with time to look around.' },
        { h: 'The Square', p: 'Black Star Square and the arch, with the sea right behind it.' },
        { h: 'The Food', p: 'Local tasting on the way and a lunch buffet in the middle.' }
      ],
      said: { t: 'Explore. Experience. Vibe.', by: 'Trips & Vibes' },
      note: 'The photo of friends sharing a meal is from our Keta trip.'
    }
  ]
};
