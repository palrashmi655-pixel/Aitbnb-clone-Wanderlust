const express = require('express');
const router = express.Router({mergeParams: true});

const wrapAsync = require('../public/utilities/wrapAsync.js');
const { isLoggedIn, validateReview, isReviewAuthor } = require('../middleware.js');
const reviewsController = require('../controllers/reviews.js');

router.post('/', 
    validateReview, 
    isLoggedIn, 
    wrapAsync(reviewsController.createReview)
);

router.delete('/:reviewId', 
    isLoggedIn, 
    isReviewAuthor, 
    wrapAsync(reviewsController.deleteReview)
);

module.exports = router;