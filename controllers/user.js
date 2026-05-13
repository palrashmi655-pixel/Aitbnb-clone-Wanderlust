const User = require('../models/user.js');
const passport = require('passport'); 

module.exports.renderSignupForm = async (req, res) => {
    res.render('users/signup.ejs');
}

module.exports.signup = async (req, res, next) => {
    try{
        const { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        req.login(registeredUser, (err) =>{
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to wanderlust!");
            res.redirect('/listings');
        });
    } catch(err) {
        req.flash("failure",err.message);
        res.redirect("/signup");
    }
}

module.exports.renderLoginForm = async (req, res) => {
    res.render('users/login.ejs');
}

module.exports.login = async (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return next(err);
        }
        if (!user) {
            req.flash('failure', info.message || 'Invalid credentials');
            return res.redirect('/login');
        }
        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }
            req.flash('success', 'Welcome to wanderlust! You are logged in');
            return res.redirect(res.locals.redirectUrl || '/listings');
        });
    })(req, res, next);
}

module.exports.logout = (req,res,next) => {
    if(!req.isAuthenticated()) {
        req.flash("failure", "You are not logged in");
        return res.redirect("/listings");
    }
    req.logout((err) => {
        if(err){
            return next(err);
        }
        req.flash("success", "you are logged out");
        res.redirect("/listings");
    });
}