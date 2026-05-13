const express = require('express');
const router = express.Router({mergeParams: true});

const wrapAsync = require('../public/utilities/wrapAsync.js');
const { saveRedirectUrl } = require("../middleware.js");
const userController = require('../controllers/user.js');

router.route('/signup')
    .get(wrapAsync(userController.renderSignupForm))
    .post(wrapAsync(userController.signup));

router.route('/login')
    .get(wrapAsync(userController.renderLoginForm))
    .post(saveRedirectUrl, 
        wrapAsync(userController.login)
    );

router.get("/logout", userController.logout);

module.exports = router;