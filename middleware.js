const Listing = require('./models/listing.js');
const Review = require('./models/reviews.js');
const { listingSchema, reviewSchema } = require('./schema.js');
const ExpressError = require('./public/utilities/expressError.js');

module.exports.isLoggedIn = (req,res,next) => {
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("failure","You must be logged in to do that");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req,res,next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = (req,res,next) => {
    let { id } = req.params;
    Listing.findById(id).then(listing => {
        if (!listing) {
            req.flash("failure", "Listing not found");
            return res.redirect('/listings');
        }
        if (!listing.owner.equals(req.user._id)) {
            req.flash("failure", "You do not have permission to do that");
            return res.redirect(`/listings/${id}`);
        }
        next();
    }).catch(err => {
        req.flash("failure", `Listing not found due to error: ${err.message}`);
        res.redirect('/listings');
    });
};

module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewId } = req.params;
    const listing = await Listing.findById(id);
    if (!listing?.reviews.some(r => r.equals(reviewId))) {
        req.flash("failure", "Review not found");
        return res.redirect(`/listings/${id}`);
    }
    const review = await Review.findById(reviewId);
    if (!review?.owner.equals(req.user._id)) {
        req.flash("failure", "You do not have permission");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.validateListing = (req, res, next) => {
    if (
        req.body &&
        req.body.categories &&
        !Array.isArray(req.body.categories)
    ) {
        req.body.categories = [req.body.categories];
    }
    const { error } = listingSchema.validate({ listing: req.body });
    if (error) {
        const msg = error.details.map(el => el.message).join(', ');
        throw new ExpressError(400, msg);
    } else {
        next();
    }
};

module.exports.validateReview = (req, res, next) => {
    const { error } = reviewSchema.validate({ review: req.body.review });
    if (error) {
        const msg = error.details.map(el => el.message).join(', ');
        return next(new ExpressError(400, msg));
    } else {
        next();
    }
};