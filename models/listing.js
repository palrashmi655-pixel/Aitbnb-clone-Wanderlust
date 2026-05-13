const mongoose = require('mongoose');
const Reviews = require('./reviews');
const User = require('./user.js');
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  image: {
    filename: {
      type: String,
      default: 'placeholder.jpg',
      set: (v) => v === '' ? 'placeholder.jpg' : v,
    },

    url: {
      type: String,
      default: 'https://via.placeholder.com/150',
      set: (v) => v=== '' ? 'https://via.placeholder.com/150' : v,
    }
  },
  price: {
    type: Number,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  country: {
    type: String,
    required: true  
  },
  categories: {
    type: [String],
    enum: [
      'Trending',
      'Rooms',
      'Iconic Cities',
      'Mountains',
      'Castles',
      'Amazing Pools',
      'Camping',
      'Farms',
      'Arctic',
      'Domes',
      'Boating Areas'
    ]
  },
  reviews: [{
    type: Schema.Types.ObjectId,
    ref: 'Reviews'
  }],
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
});

listingSchema.post('findOneAndDelete', async function(listing) {
    if (listing) {
        await Reviews.deleteMany({ _id: { $in: listing.reviews } });
    }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;