const mongoose = require('mongoose');
const Game = require('./models/Game');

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
      inCart: false,
      selected: false,
      isHovered: false,
      isLiked: false,
      stock: 100,
      isAvailable: true,
      featured: index < 5,
      tags: [game.genre.toLowerCase()]
    }));
    
    // Insert games
    const insertedGames = await Game.insertMany(gamesToImport);
    console.log(`✅ Successfully imported ${insertedGames.length} games`);
    
    // Create admin user if doesn't exist
    const User = require('./models/User');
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
    
  } catch (error) {
    console.error('❌ Migration error:', error);
  } finally {
    mongoose.connection.close();
  }
}

migrateGames();