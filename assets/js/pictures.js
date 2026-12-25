/* Every photo on the site: a short description (read aloud by screen readers and
   shown in the gallery) and the part of the photo to keep when it is cropped.
   A third value is the part to keep on the short, wide trip cards of a tablet.
   All pictures come from Trips & Vibes' own TikTok, Instagram and GetYourGuide pages,
   in the largest size those pages offer.

   To swap a photo for a better one, put the new file in assets/img under the same name.
   Folders "m" and "l" hold smaller copies for phones, made from the same photo. */
window.TV_PICS = {
  /* Wide versions for the big banners */
  'hero-hills': ['Two people on a rock looking out over the green plains at Shai Hills', '50% 40%'],
  'hero-canoe': ['Friends paddling a canoe at Aqua Safari', '50% 42%'],
  'hero-gemi': ['Hikers at the cross on top of Mount Gemi', '50% 45%'],
  'hero-gate': ['Walking in under the Safari Eco Park sign', '50% 40%'],
  'hero-dune': ['Two travellers with arms spread wide on a desert dune beside a white 4x4', '60% 25%'],
  'hero-desert': ['Two travellers on the sand during a desert safari', '50% 45%'],
  'hero-burj': ['Traveller in a red dress pointing up at the Burj Al Arab', '60% 35%'],
  'hero-mandela': ['The group at the foot of the Nelson Mandela statue', '50% 45%'],
  'hero-drummers': ['Drummers playing outside a craft shop', '50% 12%'],
  'hero-lawn': ['Traveller in a red hat on the grass by the river', '50% 50%'],
  'hero-boat': ['Traveller in a life jacket on the boat cruise', '50% 50%'],
  'hero-swing': ['Two friends on the riverside swing', '50% 50%'],
  'hero-dungeon': ['Listening to the guide in the dungeon of Cape Coast Castle', '40% 60%'],
  'hero-walkway': ['Peace signs halfway across the canopy walkway', '50% 50%'],
  'hero-hut': ['The group at a long table under a beach hut in Keta', '50% 50%'],
  'hero-paint': ['Sip and paint by the beach in Keta', '50% 50%'],
  'hero-view': ['Two people on a rock looking out over the green plains at Shai Hills', '50% 50%'],

  /* Dubai */
  'dubai': ['Traveller in a red dress pointing up at the Burj Al Arab', '60% 35%'],
  'dubai-aquarium': ['The group inside the blue aquarium tunnel in Dubai', '50% 55%'],
  'dubai-camel': ['Camel ride in the desert at night', '50% 35%', '50% 24%'],
  'dubai-desert': ['Two travellers on the sand during a desert safari', '50% 30%'],
  'dubai-dhow': ['A couple at their table on the dhow dinner cruise', '60% 20%'],
  'dubai-falcon': ['Traveller holding a falcon on the promenade in Dubai', '50% 45%'],
  'dubai-frame': ['Group photo at the Dubai Frame', '50% 62%'],
  'dubai-jetski': ['Two riders on a jet ski with the Dubai skyline behind them', '50% 78%'],
  'dubai-jump': ['Four friends jumping on a dune at sunset', '50% 50%'],
  'dubai-marina': ['Group photo under the palms at Dubai Marina', '50% 52%'],
  'dubai-museum': ['Group photo at the Museum of the Future in Dubai', '50% 80%'],
  'dubai-quad': ['Rider on a red quad bike in the dunes', '70% 40%'],
  'dubai-street': ['The group under a lit archway in old Dubai at night', '50% 94%'],

  /* Aqua Safari */
  'aqua-canoe': ['Friends in a white canoe on the water at Aqua Safari', '50% 70%', '50% 60%'],
  'aqua-buffalo': ['Feeding the water buffalo at the Aqua Safari eco park', '50% 45%'],
  'aqua-monkey': ['Feeding the small monkeys at the Aqua Safari eco park', '50% 30%'],
  'aqua-group': ['Group photo at the tall green entrance of Aqua Safari Resort', '50% 86%'],
  'aqua-jetski': ['Jet ski resting on the water at Aqua Safari', '50% 66%'],
  'aqua-lawn': ['Traveller in a red hat on the grass by the river', '50% 34%'],
  'aqua-boat': ['Traveller in a life jacket on the boat cruise', '50% 28%'],
  'aqua-swing': ['Two friends on the riverside swing', '50% 32%'],
  'aqua-gate': ['Walking in under the Safari Eco Park sign', '50% 20%'],
  'aqua-buffet': ['Traveller in a Ghana jersey at the lunch buffet', '50% 30%'],
  'aqua-island': ['The Safari gate seen from the water, with palms behind it', '50% 30%'],

  /* Cape Coast and Kakum */
  'cape-canopy': ['Travellers crossing the canopy walkway at Kakum', '40% 45%'],
  'cape-castle': ['The group gathered inside Cape Coast Castle', '50% 50%'],
  'cape-door': ['Visitors at the Door of Return at Cape Coast Castle', '50% 60%'],
  'cape-dungeon': ['Listening to the guide in the dungeon of Cape Coast Castle', '40% 60%'],
  'cape-survived': ['Under the sign that reads I survived the Kakum canopy walkway', '50% 60%'],
  'cape-visitor': ['Traveller in a Trips & Vibes T-shirt at Kakum', '50% 34%'],
  'cape-walkway': ['Peace signs halfway across the canopy walkway', '50% 62%'],

  /* Keta */
  'keta-hut': ['The group at a long table under a beach hut in Keta', '50% 62%'],
  'keta-paint': ['Sip and paint by the beach in Keta', '50% 32%'],
  'keta-food': ['Friends sharing a big bowl of food in Keta', '60% 45%'],
  'keta-camp': ['Selfie under the palms in Keta', '50% 62%'],
  'keta-night': ['The beach huts at Keta Sand & Sea Resort at night', '50% 45%'],

  /* Volta, Eastern Region and Accra */
  'volta-gemi': ['Hikers at the cross on top of Mount Gemi', '50% 40%'],
  'volta-boat': ['A full boat of travellers on the Volta', '45% 55%'],
  'gemi-trail': ['Hikers stopping for the view on the Mount Gemi trail', '50% 40%'],
  'afadja': ['Group photo at the viewpoint on Mount Afadja', '50% 30%'],
  'shai-hills': ['Two people on a rock looking out over the green plains at Shai Hills', '50% 66%'],
  'boti-trail': ['Hikers on the rocky trail to Boti Falls', '50% 20%'],
  'aburi-road': ['Sharing a drink by the roadside on the way to Aburi', '50% 25%'],
  'aburi-pair': ['Two travellers suited up for paintball at Aburi', '50% 25%'],
  'aburi-paintball': ['Paintball team photo at Aburi', '50% 60%'],
  'nkyinkyim': ['Two travellers beside a statue at Nkyinkyim Museum', '50% 40%'],
  'accra-city': ['The arch at Black Star Square in Accra, with jollof, plantain and chicken', '50% 50%'],

  /* Abroad */
  'drummers': ['Drummers playing outside a craft shop', '50% 45%'],
  'abidjan': ['The lagoon road in Abidjan with orange taxis', '50% 6%'],
  'capetown-boulders': ['Traveller beside the painted penguin at Boulders Visitor Centre', '50% 45%'],
  'capetown-mandela': ['The group at the foot of the Nelson Mandela statue', '50% 9%', '50% 3%'],

  /* First picture of the film on the home page */
  'canoe-poster': ['Friends paddling a canoe at Aqua Safari', '50% 55%']
};

/* Width and height of each photo in pixels, so a phone can pick a smaller copy.
   A photo that is missing here still works: the browser then uses the full file. */
window.TV_SIZES = {
  'abidjan': [1080, 1185], 'aburi-paintball': [2160, 2878], 'aburi-pair': [1440, 1920], 'aburi-road': [1440, 1920], 'accra-city': [1440, 658],
  'afadja': [1080, 1176], 'aqua-boat': [1440, 1920], 'aqua-buffalo': [1440, 2552], 'aqua-buffet': [1440, 1920], 'aqua-canoe': [1440, 2552],
  'aqua-gate': [1440, 1920], 'aqua-group': [1440, 1918], 'aqua-island': [1080, 1125], 'aqua-jetski': [1440, 1920], 'aqua-lawn': [1440, 1920],
  'aqua-monkey': [1080, 1140], 'aqua-swing': [1440, 1920], 'boti-trail': [1080, 1590], 'cape-canopy': [2158, 1440], 'cape-castle': [2158, 1440],
  'cape-door': [1440, 960], 'cape-dungeon': [1440, 960], 'cape-survived': [1440, 2158], 'capetown-boulders': [1170, 1540], 'capetown-mandela': [1170, 1540],
  'cape-visitor': [1440, 2158], 'cape-walkway': [1440, 1440], 'drummers': [1080, 960], 'dubai': [1280, 960], 'dubai-aquarium': [1912, 1440],
  'dubai-camel': [960, 1280], 'dubai-desert': [1440, 1912], 'dubai-dhow': [2160, 1020], 'dubai-falcon': [720, 1280], 'dubai-frame': [1440, 1918],
  'dubai-jetski': [1080, 1440], 'dubai-jump': [1080, 768], 'dubai-marina': [960, 1280], 'dubai-museum': [1440, 1918], 'dubai-quad': [1080, 1090],
  'dubai-street': [1440, 1918], 'gemi-trail': [1080, 1260], 'hero-boat': [1920, 1440], 'hero-burj': [1920, 1440], 'hero-canoe': [1920, 1440],
  'hero-desert': [1920, 1440], 'hero-drummers': [1920, 1440], 'hero-dune': [1920, 1440], 'hero-dungeon': [1920, 1280], 'hero-gate': [1920, 1440],
  'hero-gemi': [1920, 1440], 'hero-hills': [1920, 1440], 'hero-hut': [1920, 1440], 'hero-lawn': [1920, 1440], 'hero-mandela': [1920, 1441],
  'hero-paint': [1920, 1440], 'hero-swing': [1920, 1440], 'hero-view': [1920, 1440], 'hero-walkway': [1920, 1440],
  'keta-camp': [1440, 2558], 'keta-food': [1920, 1440], 'keta-hut': [1440, 1920], 'keta-night': [1920, 1440], 'keta-paint': [1440, 1920],
  'nkyinkyim': [1080, 1920], 'shai-hills': [1440, 1920], 'volta-boat': [1080, 1176], 'volta-gemi': [1440, 1920]
};
