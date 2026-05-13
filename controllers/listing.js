const Listing = require('../models/listing.js');
const ExpressError = require('../public/utilities/expressError.js');

module.exports.indexRoute = async (req, res) => {
    let filter = {};
    if (req.query.category) {
        filter.categories = req.query.category;
    }
    const allListings = await Listing.find(filter);
    res.render('listings/index.ejs', {
        listings: allListings,
        selectedCategory: req.query.category || null
    });
};


module.exports.renderNewForm = (req, res) => {
    res.render('listings/new.ejs');
};

module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: 'reviews',
            populate: {
                path: 'owner'
            }
        })
        .populate('owner');
    if (!listing) {
        throw new ExpressError(404, 'Listing not found');
    }
    res.render('listings/show.ejs', {
        listing,
        mapToken: process.env.MAP_TOKEN
    });
};

module.exports.createListing = async (req, res) => {
    const {
        title,
        description,
        price,
        location,
        country,
        categories
    } = req.body;
    let image = {
        url: 'https://via.placeholder.com/150',
        filename: 'placeholder.jpg'
    };
    if (req.file) {
        image.url = req.file.path;
        image.filename = req.file.filename;
    }
    const newListing = new Listing({
        title,
        description,
        image,
        price,
        location,
        country,
        categories,
        owner: req.user._id
    });
    await newListing.save();
    req.flash("success", "Listing created successfully!");
    res.redirect('/listings');
};

module.exports.renderEditForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError(404, 'Listing not found');
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace(
        "/upload",
        "/upload/w_250"
    );
    res.render('listings/edit.ejs', {
        listing,
        originalImageUrl
    });
};

module.exports.editListing = async (req, res) => {
    const { id } = req.params;
    const {
        title,
        description,
        price,
        location,
        country,
        categories
    } = req.body;
    if (!Array.isArray(categories)) {
    categories = [categories];
    }
    const listing = await Listing.findById(id);
    let image = {
        url: listing.image.url,
        filename: listing.image.filename
    };
    if (req.file) {
        image.url = req.file.path;
        image.filename = req.file.filename;
    }
    await Listing.findByIdAndUpdate(id, {
        title,
        description,
        image,
        price,
        location,
        country,
        categories
    });
    req.flash("success", "Listing updated successfully!");
    res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("failure", "Listing deleted successfully!");
    res.redirect('/listings');
};

