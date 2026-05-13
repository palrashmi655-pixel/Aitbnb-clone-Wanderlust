const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const reviewsSchema = new Schema({
    comment : {
        type: String,
        required: true
    },
    rating : {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    createdAt: {
        type: Date,
        default: Date.now   
    },
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
});

const Reviews = mongoose.model('Reviews', reviewsSchema);
module.exports = Reviews;

