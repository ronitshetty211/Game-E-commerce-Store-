const mongoose = require('mongoose');
require('dotenv').config();

// Use the project's Game model so schema hooks and indexes are consistent
const Game = require('../backend/models/Game');

const MONGO = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/game-store';

async function connect() {
	await mongoose.connect(MONGO, {
		useNewUrlParser: true,
		useUnifiedTopology: true,
	});
}

const gamesToSeed = [
	{
		name: 'God of War',
		surname: 'god-of-war',
		price: 39.99,
		desc: 'A mythic action-adventure that follows Kratos and Atreus on an epic journey.',
		genre: 'Action',
		developers: 'Santa Monica Studio',
		publishers: 'Sony Interactive Entertainment',
		platforms: 'PS4,PS5',
		release: '2018-04-20',
		rating: 95,
		cover: '/images/god-of-war.jpg',
		stock: 10,
		isAvailable: true
	},
	{
		name: 'Red Dead Redemption 2',
		surname: 'red-dead-redemption-2',
		price: 49.99,
		desc: 'An epic tale of life in America at the dawn of the modern age.',
		genre: 'Adventure',
		developers: 'Rockstar Games',
		publishers: 'Rockstar Games',
		platforms: 'PS4,Xbox One,PC',
		release: '2018-10-26',
		rating: 94,
		cover: '/images/rdr2.jpg',
		stock: 10,
		isAvailable: true
	},
	{
		name: 'Cyberpunk 2077',
		surname: 'cyberpunk-2077',
		price: 29.99,
		desc: 'An open-world, action-adventure story set in Night City.',
		genre: 'RPG',
		developers: 'CD Projekt Red',
		publishers: 'CD Projekt',
		platforms: 'PC,PS4,PS5,Xbox One,Xbox Series X',
		release: '2020-12-10',
		rating: 85,
		cover: '/images/cyberpunk2077.jpg',
		stock: 10,
		isAvailable: true
	},
	{
		name: 'Elden Ring',
		surname: 'elden-ring',
		price: 59.99,
		desc: 'A new world created by FromSoftware and George R. R. Martin.',
		genre: 'RPG',
		developers: 'FromSoftware',
		publishers: 'Bandai Namco Entertainment',
		platforms: 'PS4,PS5,PC,Xbox One,Xbox Series X',
		release: '2022-02-25',
		rating: 96,
		cover: '/images/elden-ring.jpg',
		stock: 10,
		isAvailable: true
	},
	{
		name: 'Ghost of Tsushima',
		surname: 'ghost-of-tsushima',
		price: 39.99,
		desc: 'A samurai adventure set in feudal Japan.',
		genre: 'Action',
		developers: 'Sucker Punch Productions',
		publishers: 'Sony Interactive Entertainment',
		platforms: 'PS4,PS5',
		release: '2020-07-17',
		rating: 90,
		cover: '/images/ghost-of-tsushima.jpg',
		stock: 10,
		isAvailable: true
	},
	{
		name: 'Grand Theft Auto V',
		surname: 'gta-v',
		price: 19.99,
		desc: 'A sprawling open world of Los Santos and Blaine County.',
		genre: 'Action',
		developers: 'Rockstar North',
		publishers: 'Rockstar Games',
		platforms: 'PS4,PS5,PC,Xbox One,Xbox Series X',
		release: '2013-09-17',
		rating: 93,
		cover: '/images/gta-v.jpg',
		stock: 10,
		isAvailable: true
	}
];

async function seed() {
	try {
		await connect();
		console.log('Connected to MongoDB for seeding games');

		for (const g of gamesToSeed) {
			const filter = { surname: g.surname };
			const update = { $set: g };
			const opts = { upsert: true, new: true, setDefaultsOnInsert: true };
			const res = await Game.findOneAndUpdate(filter, update, opts);
			console.log(`Upserted: ${res.name} (${res._id})`);
		}

		console.log('Seeding games completed.');
	} catch (err) {
		console.error('Seeding games failed:', err);
	} finally {
		await mongoose.disconnect();
		process.exit(0);
	}
}

seed();

