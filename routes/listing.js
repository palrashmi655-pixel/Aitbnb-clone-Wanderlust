const express = require('express');
const router = express.Router();
const multer  = require('multer')
const { storage } = require('../cloudConfig.js');
const upload = multer({ storage })

const wrapAsync = require('../public/utilities/wrapAsync.js');
const { isLoggedIn, isOwner ,validateListing } = require('../middleware.js');
const listingController = require('../controllers/listing.js');

router.route('/')
    .get(wrapAsync(listingController.indexRoute))
    .post(isLoggedIn, 
        upload.single('listing[image]'),
        validateListing, 
        wrapAsync(listingController.createListing)
    );

router.get('/new',
    isLoggedIn,
    listingController.renderNewForm
);

router.route('/:id')
    .get(wrapAsync(listingController.showListing))
    .put(isLoggedIn, 
        isOwner,
        upload.single('listing[image]'),
        validateListing, 
        wrapAsync(listingController.editListing)
    )
    .delete(isLoggedIn, 
        isOwner, 
        wrapAsync(listingController.deleteListing)
    );

router.get('/:id/edit', 
    isLoggedIn, 
    isOwner, 
    wrapAsync(listingController.renderEditForm)
);

module.exports = router;