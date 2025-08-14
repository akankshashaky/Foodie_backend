// Mongoose ke through MongoDB connect karna
const mongoose = require('mongoose');
const {db_link} = require("../secrets.js");

// MongoDB ko connect karna
mongoose.connect(db_link)
    .then(function() {
        console.log("plan database is connected");
    })
    .catch(function(err) {
        console.log("Database connection error:", err);
    });

const planSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        maxlength: [20, 'Plan name should not exceed 20 characters'],
    },
    duration: {
        type: Number,
        required: true,
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
    },
    ratingsAverage: {
        type: Number,
        default: 0,
    },
    numReviews: {
        type: Number,
        default: 0,
    },
    discount: {
        type: Number,
        validate: {
            validator: function () {
                return this.discount < this.price;
            },
            message: 'Discount should not exceed the price',
        },
    },
});

const planModel = mongoose.model('planModel', planSchema);
module.exports = planModel;