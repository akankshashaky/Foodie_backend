const mongoose = require("mongoose");
const emailValidator = require("email-validator");
const crypto = require("crypto");

// MongoDB connection string
const {db_link} = require("../secrets.js");
mongoose.connect(db_link)
.then(function(db){
    console.log("user Database is connected");
})
.catch(function(err){
    console.log(err);
});

// Create user schema
const userSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        validate: function() {
            return emailValidator.validate(this.email);
        }
    },
    password: {
        type: String,
        required: true, 
        minLength: 8    
    },
    confirmPassword: {
        type: String,
        required: true,
        minLength: 8,
        validate: function() {
            return this.confirmPassword === this.password;
        }
    },
    // Flexible roles with default as 'user'
    role: {
        type: String,
        enum: ['admin', 'user', 'restaurantOwner', 'deliveryboy'],
        default: 'user'
    },
    profileImage: {
       type: String,
       default: 'img/users/default.jpeg',
    },
    resetToken: String
});

// Remove confirmPassword before saving
userSchema.pre("save", function() {
    this.confirmPassword = undefined;
});

// Create a reset token for password reset functionality
userSchema.methods.createResetToken = function() {
    const resetToken = crypto.randomBytes(32).toString("hex");
    this.resetToken = resetToken;
    return resetToken;
};

// Reset password handler method
userSchema.methods.resetPasswordHandler = function(password, confirmPassword) {
    this.password = password;
    this.confirmPassword = confirmPassword;
    this.resetToken = undefined;
};

// Model creation
const userModel = mongoose.model('userModel', userSchema);
module.exports = userModel;
