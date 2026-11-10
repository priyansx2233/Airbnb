const { check, validationResult } = require("express-validator");
const User = require('../models/user')
const bcrypt = require('bcrypt');
exports.getLogin = (req, res, next) => {
    if (req.session.isLoggedIn) {
        return res.redirect('/');
    }
    res.render('auth/login', { errorMessage: null, oldEmail: '' });
};

exports.postLogin = async (req, res, next) => {
    const { email, password } = req.body;

    try {
        // Step 1: Find user by email in Users collection
        const user = await User.findOne({ email });

        // Step 2: User not found → re-render login with error
        if (!user) {
            return res.status(422).render('auth/login', {
                errorMessage: 'No account found with that email.',
                oldEmail: email
            });
        }

        // Step 3: Compare entered password with hashed password
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            return res.status(422).render('auth/login', {
                errorMessage: 'Incorrect password. Please try again.',
                oldEmail: email
            });
        }

        // Password matched → create session and redirect home
        req.session.isLoggedIn = true;
        req.session.userId = user._id.toString();
        req.session.userType = user.userType;
        req.session.save(err => {
            if (err) console.log('Session save error:', err);
            res.redirect('/');
        });

    } catch (err) {
        console.log('Login error:', err);
        res.status(500).render('auth/login', {
            errorMessage: 'Something went wrong. Please try again.',
            oldEmail: email
        });
    }
};

exports.postLogout = (req, res, next) => {
    req.session.destroy(err => {
        if (err) console.log('Session destroy error:', err);
        res.redirect('/login');
    });
};

exports.getSignup = (req, res, next) => {
    if (req.session.isLoggedIn) {
        return res.redirect('/');
    }
    res.render('auth/signup', {
        errorMessages: [],
        oldInput: { firstname: '', lastname: '', email: '', userType: '' }
    });
};

exports.postSignup = [
    check("firstname")
        .trim()
        .isLength({ min: 3 })
        .withMessage('First name should be at least 3 characters')
        .matches(/^[A-Za-z\s]+$/)
        .withMessage("First name should contain only letters"),

    check("lastname")
        .trim()
        .matches(/^[A-Za-z\s]*$/)
        .withMessage("Last name should contain only letters"),

    check("email")
        .isEmail()
        .withMessage("Enter a valid email")
        .normalizeEmail(),

    check("password")
        .isLength({ min: 5 })
        .withMessage("Password should be at least 5 characters")
        .matches(/[a-z]/)
        .withMessage("Password needs at least one lowercase letter")
        .matches(/[A-Z]/)
        .withMessage("Password needs at least one uppercase letter")
        .matches(/[!@#$%^&*()_+<>:"?|}{,./;'\[\]\\=\-]/)
        .withMessage("Password needs at least one special character")
        .trim(),

    check("confirmPassword")
        .trim()
        .custom((value, { req }) => {
            if (value !== req.body.password) {
                throw new Error("Passwords do not match");
            }
            return true;
        }),

    check('userType')
        .notEmpty()
        .withMessage('Please select an account type')
        .isIn(['guest', 'host'])
        .withMessage('Account type must be guest or host'),

    check('terms')
        .custom((value) => {
            if (value !== 'on') {
                throw new Error("You must accept the terms and conditions");
            }
            return true;
        }),

    (req, res, next) => {
        const { firstname, lastname, email, password, userType } = req.body;
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(422).render('auth/signup', {
                isLoggedIn: false,
                errorMessages: errors.array().map(e => e.msg),
                oldInput: { firstname, lastname, email, password, userType },
                user: {}
            });
        }
        bcrypt.hash(password, 12)
        .then((hashedPassword) => {
            const user = new User({ firstname, lastname, email, password: hashedPassword, userType });
            return user.save();
        }).then((savedUser) => {
            req.session.userId = savedUser._id.toString();
            req.session.userType = userType;
            req.session.isLoggedIn = true;
            req.session.save(err => {
                if (err) console.log('Session save error:', err);
                res.redirect('/');
            });
        }).catch(err => {
            console.log('Signup error:', err.message);
            return res.status(422).render('auth/signup', {
                isLoggedIn: false,
                errorMessages: [err.message],
                oldInput: { firstname, lastname, email, password, userType }
            });
        })


    }
];
