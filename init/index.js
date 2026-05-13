const mongoose = require('mongoose');
const initdata = require('./data.js');
const Listing = require('../models/listing.js');

const mongoURI = 'mongodb://localhost:27017/wanderlist';

main()
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Error connecting to MongoDB:', err));

async function main() {
    await mongoose.connect(mongoURI);
}

const seedDB = async () => {
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj) => ({
        ...obj,
        owner: '69f5fbce3a32f042d43394bc',
        categories: obj.categories || []
    }));
    await Listing.insertMany(initdata.data);
    console.log('Database seeded!');
} 

seedDB().then(() => {
    mongoose.connection.close();
});
