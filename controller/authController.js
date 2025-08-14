const express = require('express');
const userModel = require("../models/userModels.js");
const jwt = require("jsonwebtoken");
const {sendMail} = require("../utility/nodemailer.js");
const { JWT_KEY } = require("../secrets.js");

// signup user
module.exports.signup = async function signup(req, res) {
    try {
        const dataObj = req.body;

        if (!dataObj.email || !dataObj.password) {
            return res.status(400).json({
                message: "Email and password are required for signup",
            });
        }

        const user = await userModel.create(dataObj);

        // Send signup email
        await sendMail("signup", {
            name: user.name,
            email: user.email,
        });

        return res.json({
            message: "User signed up successfully",
            data: user,
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// login user
module.exports.login = async function login(req, res) {
    try {
        const data = req.body;

        // Check for email and password fields
        if (!data.email || !data.password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await userModel.findOne({ email: data.email });
        if (user) {
            // Plain-text password comparison
            if (user.password === data.password) {
                // JWT generation
                const uid = user['_id']; // User ID for payload
                const token = jwt.sign({ payload: uid }, JWT_KEY);
                
                // Set cookie with the token
                res.cookie("login", token, { httpOnly: true });
                return res.json({
                    message: "User logged in successfully",
                    userDetails: user
                });
            } else {
                return res.status(401).json({
                    message: "Invalid password"
                });
            }
        } else {
            return res.status(404).json({
                message: "User not found"
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}

// isAuthorised -> to check the user role
module.exports.isAuthorised = function isAuthorised(roles) {
    return function (req, res, next) {
        if (roles.includes(req.role)) { // Check if user role is authorized
            next();
        } else {
            res.status(401).json({
                message: "Operation not allowed"
            });
        }
    }
}

// protect route
module.exports.protectRoute = async function protectRoute(req, res, next) {
    try {
        let token;
        
        if (req.cookies.login) {
            console.log(req.cookies);
            token = req.cookies.login;
            
            // Verify token
            const payload = jwt.verify(token, JWT_KEY);
            if (payload) {
                const user = await userModel.findById(payload.payload);
                console.log("payload token", payload);
                req.role = user.role;
                req.id = user._id;
                console.log("role",req.role);
                console.log("id",req.id);
                next();
            } else {
                return res.status(401).json({
                    message: "User verification failed"
                });
            }
        } else {
            // browser check
            const client = req.get('User-Agent');
            if (client.includes("Mozilla")) {
                return res.redirect('/login');
            } else {
                return res.status(403).json({
                    message: "Please log in again"
                });
            }
        }
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}

// forget password
module.exports.forgetpassword = async function forgetpassword(req, res) {
    const { email } = req.body;
    try {
        const user = await userModel.findOne({ email });
        if (user) {
            // Create reset token for password reset
            const resetToken = user.createResetToken();
            let resetPasswordLink = `${req.protocol}://${req.get('host')}/resetpassword/${resetToken}`;
            // Code for sending email with resetPasswordLink would go here (e.g., nodemailer)
            let obj = {
                resetPasswordLink:resetPasswordLink,
                email:email,
            }
            sendMail("resetpassword",obj);
        } else {
            return res.json({
                message: "Please sign up"
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
}

// reset password
module.exports.resetpassword = async function resetpassword(req, res) {
    try {
        let token = req.params.token;
        let { password, confirmPassword } = req.body;
        const user = await userModel.findOne({ resetToken: token });
        if (user) {
            // resetPasswordHandler updates user password in the database
            user.resetPasswordHandler(password, confirmPassword);
            await user.save();
            res.json({
                message: "User password changed successfully, please log in"
            });
        } else {
            res.json({
                message: "User not found"
            });
        }
    } catch (err) {
        res.json({
            message: err.message
        });
    }
}

// logout user
module.exports.logout = function logout(req, res) {
    // Invalidate the login cookie by setting maxAge to a short duration
    res.cookie('login', ' ', { maxAge: 1 });
    res.json({
        message: "User logged out successfully"
    });
}
