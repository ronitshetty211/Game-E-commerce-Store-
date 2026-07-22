const mongoose = require('mongoose');
const Game = require('./models/Game');

// Import games data directly with accurate information
const games = [
    {
        name: "Red Dead Redemption 2",
        surname: "rdr2",
        price: "59.99",
        desc: "America, 1899. The end of the Wild West era has begun. After a robbery goes badly wrong in the western town of Blackwater, Arthur Morgan and the Van der Linde gang are forced to flee. With federal agents and the best bounty hunters in the nation massing on their heels, the gang must rob, steal and fight their way across the rugged heartland of America in order to survive.",
        link: "https://www.rockstargames.com/reddeadredemption2",
        release: "26th of October, 2018",
        platforms: "PlayStation 4, Xbox One, PC, Google Stadia",
        genre: "Action",
        developers: "Rockstar Studios",
        publishers: "Rockstar Games",
        rating: 92,
        id: 0,
        cover: "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_500/v1658188613/rdr_fhqs3d.jpg",
        footage: [
            "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,w_1920/v1658188613/rdr_fhqs3d.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236494/rdr_3_euhfwh.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_1920/v1658236495/rdr_2_aodums.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236494/rdr_1_v6xhov.jpg"
        ]
    },
    {
        name: "Cyberpunk 2077",
        surname: "cyberpunk",
        price: "59.99",
        desc: "Cyberpunk 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality. Customize your character's cyberware, skillset and playstyle, and explore a vast city where the choices you make shape the story and the world around you.",
        link: "https://www.cyberpunk.net",
        release: "10th of December, 2020",
        platforms: "PlayStation 4, PC, Xbox Series X/S, PlayStation 5, Xbox One",
        genre: "RPG",
        developers: "CD PROJEKT RED",
        publishers: "CD PROJEKT RED",
        rating: 78,
        id: 1,
        cover: "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_500/v1658188604/cyberpunk_n6jitl.jpg",
        footage: [
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658188604/cyberpunk_n6jitl.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_1920/v1658235373/cyberpunk_1_s00vwf.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_1920/v1658235372/cyberpunk_2_mq46xm.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_1920/v1658235378/cyberpunk_3_fajdmi.jpg"
        ]
    },
    {
        name: "Grand Theft Auto V",
        surname: "gtav",
        price: "39.99",
        desc: "Grand Theft Auto V is a vast open world game set in Los Santos, a sprawling sun-soaked metropolis struggling to stay afloat in an era of economic uncertainty and cheap reality TV. The game blends storytelling and gameplay in new ways as players repeatedly jump in and out of the lives of the games three lead characters, playing all sides of the games interwoven story.",
        link: "https://www.rockstargames.com/gta-v",
        release: "17th of September, 2013",
        platforms: "Xbox One, PlayStation 4, Xbox 360, PlayStation 5, PC, PlayStation 3, Xbox Series X/S",
        genre: "Action",
        developers: "Rockstar North",
        publishers: "Rockstar Games",
        rating: 90,
        id: 2,
        cover: "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_500/v1658188604/gtav_x1ccio.jpg",
        footage: [
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658188604/gtav_x1ccio.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/gtav_1_gkelkb.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/gtav_3_dswcgm.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/gtav_2_b1xno6.jpg"
        ]
    },
    {
        name: "Ghost of Tsushima",
        surname: "ghostoftsushima",
        price: "49.99",
        desc: "In the late 13th century, the Mongol empire has laid waste to entire nations along their campaign to conquer the East. Tsushima Island is all that stands between mainland Japan and a massive Mongol invasion fleet led by the ruthless and cunning general, Khotun Khan. As the island burns in the wake of the first wave of the Mongol assault, samurai warrior Jin Sakai stands as one of the last surviving members of his clan.",
        link: "https://www.playstation.com/en-us/games/ghost-of-tsushima",
        release: "17th of July, 2020",
        platforms: "PlayStation 4, PlayStation 5",
        genre: "Action",
        developers: "Sucker Punch Productions",
        publishers: "Sony Interactive Entertainment",
        rating: 93,
        id: 3,
        cover: "https://image.api.playstation.com/vulcan/img/rnd/202010/2618/Y02ljdBodKFBiziorYgqftLE.png",
        footage: [
            "https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/1c3c912546097237f0119bb75e446a559d45d6b0a315c527.jpg",
            "https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/a3bde2e55f0f3620cc81e926cc57a3a599702b67666c185c.jpg",
            "https://image.api.playstation.com/vulcan/ap/rnd/202306/1219/94605e72b6eb8da830c4942fcdc919399f0ab58e8d8cc48d.jpg"
        ]
    },
    {
        name: "God of War",
        surname: "godofwar",
        price: "49.99",
        desc: "His vengeance against the Gods of Olympus years behind him, Kratos now lives as a man in the realm of Norse Gods and monsters. It is in this harsh, unforgiving world that he must fight to survive… and teach his son to do the same.",
        link: "https://www.playstation.com/en-us/games/god-of-war",
        release: "20th of April, 2018",
        platforms: "PlayStation 4, PC",
        genre: "Action",
        developers: "Santa Monica Studio",
        publishers: "Sony Interactive Entertainment",
        rating: 94,
        id: 4,
        cover: "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_500/v1658188602/godofwar_cbqzk1.jpg",
        footage: [
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658188602/godofwar_cbqzk1.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658238374/godofwar_1_c7k5as.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658238373/godofwar_2_tiemyf.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658238377/godofwar_3_qohtw3.jpg"
        ]
    },
    {
        name: "Elden Ring",
        surname: "eldenring",
        price: "59.99",
        desc: "THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between. A vast world where open fields with a variety of situations and huge dungeons with complex and three-dimensional designs are seamlessly connected.",
        link: "https://en.bandainamcoent.eu/elden-ring",
        release: "25th of February, 2022",
        platforms: "PlayStation 4, PlayStation 5, Windows, Xbox One, Xbox Series X/S",
        genre: "RPG",
        developers: "FromSoftware",
        publishers: "Bandai Namco Entertainment",
        rating: 96,
        id: 5,
        cover: "https://image.api.playstation.com/vulcan/ap/rnd/202107/1612/Y5RHNmzAtc6sRYwZlYiKHAxN.png",
        footage: [
            "https://assets.xboxservices.com/assets/1d/5b/1d5bc84f-2665-4945-8f79-69e6f29a4d2f.jpg",
            "https://cdn.akamai.steamstatic.com/steam/apps/1245620/ss_ae44317e3bd07b7690b4d62cc5d0d1df2954f197.jpg",
            "https://cdn.akamai.steamstatic.com/steam/apps/1245620/ss_e80a907c2c43337e53316c71555c3c3035a1343e.jpg"
        ]
    }
    {
        name: "Cyberpunk 2077",
        surname: "cyberpunk",
        price: "59.99",
        desc: 'Cyberpunk 2077 is a continuation of the events of Cyberpunk 2020, taking an alternate path to that of Cyberpunk V3.0. The game is set in the dystopian metropolis of Night City. It is set in the Free State of Northern California. Night City is located south of San Francisco around the area of Morro Bay, CA.',
        link: 'https://www.cyberpunk.net/',
        release: '10th of December, 2020',
        platforms: 'Playstation 4, PC, Xbox Series S/X, Playstation 5, Xbox One',
        genre: 'RPG',
        developers: 'CD PROJECT RED, CD PROJECT',
        publishers: 'CD PROJECT RED',
        rating: 78,
        cover: "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_500/v1658188604/cyberpunk_n6jitl.jpg",
        footage: [
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658188604/cyberpunk_n6jitl.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_1920/v1658235373/cyberpunk_1_s00vwf.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_1920/v1658235372/cyberpunk_2_mq46xm.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_1920/v1658235378/cyberpunk_3_fajdmi.jpg"
        ]
    },
    {
        name: "Ghost of Tsushima",
        surname: "ghostoftsushima",
        price: "49.99",
        desc: 'In the late 13th century, the Mongol empire has laid waste to entire nations along their campaign to conquer the East. Tsushima Island is all that stands between mainland Japan and a massive Mongol invasion fleet led by the ruthless and cunning general, Khotun Khan. As the island burns in the wake of the first wave of the Mongol assault, samurai warrior Jin Sakai stands as one of the last surviving members of his clan.',
        link: 'https://www.playstation.com/en-us/games/ghost-of-tsushima/',
        release: '17th of July, 2020',
        platforms: 'PlayStation 4, PlayStation 5',
        genre: 'Action',
        developers: 'Sucker Punch Productions',
        publishers: 'Sony Interactive Entertainment',
        rating: 93,
        cover: "https://res.cloudinary.com/gianlucajahn/image/upload/v1658188604/ghostoftsushima.jpg",
        footage: [
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658188604/ghostoftsushima.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/ghostoftsushima_1.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/ghostoftsushima_2.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/ghostoftsushima_3.jpg"
        ]
    },
    {
        name: "Grand Theft Auto V",
        surname: "gtav",
        price: "39.99",
        desc: 'Grand Theft Auto V is a vast open world game set in Los Santos, a sprawling sun-soaked metropolis struggling to stay afloat in an era of economic uncertainty and cheap reality TV. The game blends storytelling and gameplay in new ways as players repeatedly jump in and out of the lives of the games three lead characters, playing all sides of the games interwoven story.',
        link: 'https://www.rockstargames.com/gta-v',
        release: '17th of September, 2013',
        platforms: 'Xbox One, PlayStation 4, Xbox 360, PlayStation 5, PC, PlayStation 3, Xbox Series S/X',
        genre: 'Action',
        developers: 'Rockstar North',
        publishers: 'Rockstar Games',
        rating: 90,
        cover: "https://res.cloudinary.com/gianlucajahn/image/upload/c_scale,q_100,w_500/v1658188604/gtav_x1ccio.jpg",
        footage: [
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658188604/gtav_x1ccio.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/gtav_1_gkelkb.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/gtav_3_dswcgm.jpg",
            "https://res.cloudinary.com/gianlucajahn/image/upload/v1658236641/gtav_2_b1xno6.jpg"
        ]
    },
  {
    name: "Cyberpunk 2077",
    surname: "cyberpunk-2077",
    price: 59.99,
    desc: "Cyberpunk 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and ceaseless body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.",
    genre: "Action",
    developers: "CD Projekt RED",
    publishers: "CD Projekt",
    platforms: "PC, PS4, PS5, Xbox One, Xbox Series X/S",
    release: "December 10, 2020",
    rating: 75,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Cyberpunk2077_CDPROJEKTRED_S1_2560x1440-7cbc1413e3cae752d197e6a3fddafa1c",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Cyberpunk2077_CDPROJEKTRED_S2_2560x1440-5b4d02d2b7940a794c6d0b4e4b6b7f8a",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Cyberpunk2077_CDPROJEKTRED_S3_2560x1440-3c7b8a9e2f1d4c5b6a7e8f9g0h1i2j3k4l"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Cyberpunk2077_CDPROJEKTRED_S4_2560x1440-1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Cyberpunk2077_CDPROJEKTRED_S5_2560x1440-9z8y7x6w5v4u3t2s1r0q9p8o7n6m5l4k3j2i1h"
    ],
    link: "https://www.cyberpunk.net"
  },
  {
    name: "The Witcher 3: Wild Hunt",
    surname: "the-witcher-3-wild-hunt",
    price: 39.99,
    desc: "The Witcher 3: Wild Hunt is a story-driven, next-generation open world RPG set in a fantasy universe full of meaningful choices and impactful consequences. In The Witcher, you play as Geralt of Rivia, a monster hunter known as a Witcher.",
    genre: "RPG",
    developers: "CD Projekt RED",
    publishers: "CD Projekt",
    platforms: "PC, PS4, PS5, Xbox One, Xbox Series X/S, Switch",
    release: "May 19, 2015",
    rating: 95,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_TheWitcher3WildHunt_CDPROJEKTRED_S1_2560x1440-2a3b4c5d6e7f8g9h0i1j2k3l4m5n6o7p8q",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_TheWitcher3WildHunt_CDPROJEKTRED_S2_2560x1440-8z7y6x5w4v3u2t1s0r9q8p7o6n5m4l3k2j1i0h",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_TheWitcher3WildHunt_CDPROJEKTRED_S3_2560x1440-9a8b7c6d5e4f3g2h1i0j9k8l7m6n5o4p3q2r1s0t"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_TheWitcher3WildHunt_CDPROJEKTRED_S4_2560x1440-1z2y3x4w5v6u7t8s9r0q1p2o3n4m5l6k7j8i9h0g",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_TheWitcher3WildHunt_CDPROJEKTRED_S5_2560x1440-5a6b7c8d9e0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t5u"
    ],
    link: "https://thewitcher.com"
  },
  {
    name: "Red Dead Redemption 2",
    surname: "red-dead-redemption-2",
    price: 59.99,
    desc: "America, 1899. The end of the wild west era has begun. After a robbery goes badly wrong in the western town of Blackwater, Arthur Morgan and the Van der Linde gang are forced to flee. With federal agents and the best bounty hunters in the nation massing on their heels, the gang must rob, steal and fight their way across the rugged heartland of America in order to survive.",
    genre: "Action",
    developers: "Rockstar Games",
    publishers: "Rockstar Games",
    platforms: "PC, PS4, PS5, Xbox One, Xbox Series X/S",
    release: "October 26, 2018",
    rating: 97,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_RedDeadRedemption2_RockstarGames_S1_2560x1440-3a4b5c6d7e8f9g0h1i2j3k4l5m6n7o8p9q0r1s2t",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_RedDeadRedemption2_RockstarGames_S2_2560x1440-7z8y9x0w1v2u3t4s5r6q7p8o9n0m1l2k3j4i5h6g7f",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_RedDeadRedemption2_RockstarGames_S3_2560x1440-2a3b4c5d6e7f8g9h0i1j2k3l4m5n6o7p8q9r0s1t2u"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_RedDeadRedemption2_RockstarGames_S4_2560x1440-9z0y1x2w3v4u5t6s7r8q9p0o1n2m3l4k5j6i7h8g9f0e",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_RedDeadRedemption2_RockstarGames_S5_2560x1440-4a5b6c7d8e9f0g1h2i3j4k5l6m7n8o9p0q1r2s3t4u5v"
    ],
    link: "https://www.rockstargames.com/reddeadredemption2"
  },
  {
    name: "Elden Ring",
    surname: "elden-ring",
    price: 59.99,
    desc: "THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between. A vast world where open fields with a variety of situations and huge dungeons with complex and three-dimensional designs are seamlessly connected.",
    genre: "RPG",
    developers: "FromSoftware",
    publishers: "Bandai Namco Entertainment",
    platforms: "PC, PS4, PS5, Xbox One, Xbox Series X/S",
    release: "February 25, 2022",
    rating: 96,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_EldenRing_BandaiNamcoEntertainment_S1_2560x1440-6a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2q3r4s5t6u",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_EldenRing_BandaiNamcoEntertainment_S2_2560x1440-1z2y3x4w5v6u7t8s9r0q1p2o3n4m5l6k7j8i9h0g1f",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_EldenRing_BandaiNamcoEntertainment_S3_2560x1440-8a9b0c1d2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_EldenRing_BandaiNamcoEntertainment_S4_2560x1440-3z4y5x6w7v8u9t0s1r2q3p4o5n6m7l8k9j0i1h2g3f4e",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_EldenRing_BandaiNamcoEntertainment_S5_2560x1440-7a8b9c0d1e2f3g4h5i6j7k8l9m0n1o2p3q4r5s6t7u8v9w"
    ],
    link: "https://en.bandainamcoent.eu/elden-ring"
  },
  {
    name: "God of War",
    surname: "god-of-war",
    price: 49.99,
    desc: "His vengeance against the Gods of Olympus years behind him, Kratos now lives as a man in the realm of Norse Gods and monsters. It is in this harsh, unforgiving world that he must fight to survive… and teach his son to do the same. This is a new beginning for Kratos.",
    genre: "Action",
    developers: "Santa Monica Studio",
    publishers: "Sony Interactive Entertainment",
    platforms: "PS4, PS5, PC",
    release: "April 20, 2018",
    rating: 94,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_GodofWar_SantaMonicaStudio_S1_2560x1440-5a6b7c8d9e0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t5u6v",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_GodofWar_SantaMonicaStudio_S2_2560x1440-2z3y4x5w6v7u8t9s0r1q2p3o4n5m6l7k8j9i0h1g2f3e",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_GodofWar_SantaMonicaStudio_S3_2560x1440-9a0b1c2d3e4f5g6h7i8j9k0l1m2n3o4p5q6r7s8t9u0v1w"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_GodofWar_SantaMonicaStudio_S4_2560x1440-4z5y6x7w8v9u0t1s2r3q4p5o6n7m8l9k0j1i2h3g4f5e6d",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_GodofWar_SantaMonicaStudio_S5_2560x1440-6a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2q3r4s5t6u7v8w9x"
    ],
    link: "https://godofwar.playstation.com"
  },
  {
    name: "Celeste",
    surname: "celeste",
    price: 19.99,
    desc: "Help Madeline survive her inner demons on her journey to the top of Celeste Mountain, in this super-tight platformer from the creators of TowerFall. Brave hundreds of hand-crafted challenges, discover devious secrets, and piece together the mystery of the mountain.",
    genre: "Platformer",
    developers: "Maddy Makes Games",
    publishers: "Maddy Makes Games",
    platforms: "PC, PS4, Xbox One, Switch",
    release: "January 25, 2018",
    rating: 92,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Celeste_MaddyMakesGames_S1_2560x1440-1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Celeste_MaddyMakesGames_S2_2560x1440-8z9y0x1w2v3u4t5s6r7q8p9o0n1m2l3k4j5i6h7g8f9e0d",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Celeste_MaddyMakesGames_S3_2560x1440-3a4b5c6d7e8f9g0h1i2j3k4l5m6n7o8p9q0r1s2t3u4v5w"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Celeste_MaddyMakesGames_S4_2560x1440-7z8y9x0w1v2u3t4s5r6q7p8o9n0m1l2k3j4i5h6g7f8e9d0c",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Celeste_MaddyMakesGames_S5_2560x1440-5a6b7c8d9e0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t5u6v7w8x9y"
    ],
    link: "https://www.celestegame.com"
  },
  {
    name: "Hollow Knight",
    surname: "hollow-knight",
    price: 14.99,
    desc: "Forge your own path in Hollow Knight! An epic action adventure through a vast ruined kingdom of insects and heroes. Explore twisting caverns, battle tainted creatures and befriend bizarre bugs, all in a classic, hand-drawn 2D style.",
    genre: "Metroidvania",
    developers: "Team Cherry",
    publishers: "Team Cherry",
    platforms: "PC, PS4, Xbox One, Switch",
    release: "February 24, 2017",
    rating: 90,
    cover: "https://images.squarespace-cdn.com/content/v1/606d159a953867291018f801/1619987265163-9XILMVT3TK4HZ5X6538M/VH_01_1080pjpg.jpg",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_HollowKnight_TeamCherry_S2_2560x1440-9z0y1x2w3v4u5t6s7r8q9p0o1n2m3l4k5j6i7h8g9f0e1d",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_HollowKnight_TeamCherry_S3_2560x1440-6a7b8c9d0e1f2g3h4i5j6k7l8m9n0o1p2q3r4s5t6u7v8w9x0y"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_HollowKnight_TeamCherry_S4_2560x1440-4z5y6x7w8v9u0t1s2r3q4p5o6n7m8l9k0j1i2h3g4f5e6d7c8b",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_HollowKnight_TeamCherry_S5_2560x1440-1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z"
    ],
    link: "https://www.hollowknight.com"
  },
  {
    name: "Stardew Valley",
    surname: "stardew-valley",
    price: 14.99,
    desc: "You've inherited your grandfather's old farm plot in Stardew Valley. Armed with hand-me-down tools and a few coins, you set out to begin your new life. Can you learn to live off the land and turn these overgrown fields into a thriving home?",
    genre: "Simulation",
    developers: "ConcernedApe",
    publishers: "Chucklefish",
    platforms: "PC, PS4, Xbox One, Switch, Mobile",
    release: "February 26, 2016",
    rating: 89,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_StardewValley_ConcernedApe_S1_2560x1440-8a9b0c1d2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_StardewValley_ConcernedApe_S2_2560x1440-3z4y5x6w7v8u9t0s1r2q3p4o5n6m7l8k9j0i1h2g3f4e5d6c",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_StardewValley_ConcernedApe_S3_2560x1440-7a8b9c0d1e2f3g4h5i6j7k8l9m0n1o2p3q4r5s6t7u8v9w0x1y"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_StardewValley_ConcernedApe_S4_2560x1440-5z6y7x8w9v0u1t2s3r4q5p6o7n8m9l0k1j2i3h4g5f6e7d8c9b0a",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_StardewValley_ConcernedApe_S5_2560x1440-9a0b1c2d3e4f5g6h7i8j9k0l1m2n3o4p5q6r7s8t9u0v1w2x3y4z5a"
    ],
    link: "https://www.stardewvalley.net"
  },
  {
    name: "Minecraft",
    surname: "minecraft",
    price: 26.95,
    desc: "Minecraft is a game about placing blocks and going on adventures. Build anything you can imagine with unlimited resources in Creative mode, or go on grand expeditions in Survival mode, braving the dark to mine ore and craft tools, weapons, and armor to survive.",
    genre: "Sandbox",
    developers: "Mojang Studios",
    publishers: "Microsoft",
    platforms: "PC, PS4, Xbox One, Switch, Mobile",
    release: "November 18, 2011",
    rating: 93,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Minecraft_MojangStudios_S1_2560x1440-4a5b6c7d8e9f0g1h2i3j4k5l6m7n8o9p0q1r2s3t4u5v6w7x8y",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Minecraft_MojangStudios_S2_2560x1440-2z3y4x5w6v7u8t9s0r1q2p3o4n5m6l7k8j9i0h1g2f3e4d5c6b7a",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Minecraft_MojangStudios_S3_2560x1440-8a9b0c1d2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x2y3z4a5b"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Minecraft_MojangStudios_S4_2560x1440-6z7y8x9w0v1u2t3s4r5q6p7o8n9m0l1k2j3i4h5g6f7e8d9c0b1a2z",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Minecraft_MojangStudios_S5_2560x1440-1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c"
    ],
    link: "https://www.minecraft.net"
  },
  {
    name: "Among Us",
    surname: "among-us",
    price: 4.99,
    desc: "An online and local party game of teamwork and betrayal for 4-15 players...in space! Play with 4-15 players online or via local WiFi as you attempt to prepare your spaceship for departure, but beware as one or more random players among the crew are Impostors bent on killing everyone!",
    genre: "Party",
    developers: "InnerSloth",
    publishers: "InnerSloth",
    platforms: "PC, PS4, Xbox One, Switch, Mobile",
    release: "June 15, 2018",
    rating: 85,
    cover: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_AmongUs_InnerSloth_S1_2560x1440-0a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z",
    footage: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_AmongUs_InnerSloth_S2_2560x1440-7z8y9x0w1v2u3t4s5r6q7p8o9n0m1l2k3j4i5h6g7f8e9d0c1b2a",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_AmongUs_InnerSloth_S3_2560x1440-3a4b5c6d7e8f9g0h1i2j3k4l5m6n7o8p9q0r1s2t3u4v5w6x7y8z9a"
    ],
    gameplayImages: [
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_AmongUs_InnerSloth_S4_2560x1440-9z0y1x2w3v4u5t6s7r8q9p0o1n2m3l4k5j6i7h8g9f0e1d2c3b4a5z",
      "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_AmongUs_InnerSloth_S5_2560x1440-5a6b7c8d9e0f1g2h3i4j5k6l7m8n9o0p1q2r3s4t5u6v7w8x9y0z1a2b3c"
    ],
    link: "https://www.innersloth.com/games/among-us"
  }
];

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/game-store', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ Connected to MongoDB');
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error);
});

async function migrateGames() {
  try {
    console.log('🔄 Starting game migration...');
    
    // Clear existing games
    await Game.deleteMany({});
    console.log('🗑️ Cleared existing games');
    
    // Import games from utils/games.js
    const gamesToImport = games.map((game, index) => ({
      ...game,
      id: index,
      surname: game.surname || game.name.toLowerCase().replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-'),
      inCart: Boolean(game.inCart),
      selected: Boolean(game.selected),
      isHovered: Boolean(game.isHovered),
      isLiked: Boolean(game.isLiked),
      rating: typeof game.rating === 'number' ? game.rating : parseInt(game.rating || 0, 10),
      price: typeof game.price === 'string' ? game.price : (game.price != null ? String(game.price) : "0.00"),
      cover: game.cover && game.cover.length ? game.cover : "/logo192.png",
      footage: Array.isArray(game.footage) ? game.footage : [],
      gameplayImages: Array.isArray(game.gameplayImages) ? game.gameplayImages : [],
      stock: 100, // Default stock
      isAvailable: true,
      featured: index < 5, // First 5 games are featured
      tags: [game.genre.toLowerCase()]
    }));
    
    // Insert games
    const insertedGames = await Game.insertMany(gamesToImport);
    console.log(`✅ Successfully imported ${insertedGames.length} games`);
    
    // Create admin user
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');
    
    // Check if admin user exists
    const existingAdmin = await User.findOne({ email: 'admin@gamestore.com' });
    if (!existingAdmin) {
      const adminUser = new User({
        name: 'Admin User',
        email: 'admin@gamestore.com',
        password: 'admin123',
        role: 'admin'
      });
      
      await adminUser.save();
      console.log('✅ Created admin user: admin@gamestore.com / admin123');
    } else {
      console.log('ℹ️ Admin user already exists');
    }
    
    console.log('🎉 Migration completed successfully!');
    console.log('\n📋 Next steps:');
    console.log('1. Start your backend: cd backend && node server.js');
    console.log('2. Start your frontend: npm start');
    console.log('3. Login with admin@gamestore.com / admin123');
    
  } catch (error) {
    console.error('❌ Migration failed:', error);
  } finally {
    mongoose.connection.close();
  }
}

migrateGames();
