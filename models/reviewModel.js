const mongoose = require('mongoose');
const planModel = require("./planModel.js");
const userModel = require("./userModels.js");

const {db_link} = require("../secrets.js");

mongoose.connect(db_link, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => {
        console.log("Review database is connected");
    })
    .catch((err) => {
        console.log("Review connection error:", err);
    });

const reviewSchema = new mongoose.Schema({
    review: {
        type: String,
        required: [true, "Review text is required"]
    },
    rating: {
        type: Number,
        min: 1,
        max: 10,
        required: [true, "Rating is required"]
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'userModel',
        required: [true, 'Review must belong to a user']
    },
    plan: {
        type: mongoose.Schema.ObjectId,
        ref: 'planModel',
        required: [true, 'Review must belong to a plan']
    }
});

reviewSchema.pre(/^find/, function (next) {
    this.populate({
        path: "user",
        select: "name profileImage"
    }).populate({
        path: "plan",
        select: "name ratingsAverage"
    });
    next();
});

const reviewModel = mongoose.model('reviewModel', reviewSchema);

module.exports = reviewModel;



// const mongoose = require('mongoose');
// const planModel = require("./planModel.js");
// const userModel  = require("./userModels.js");

// // Database connection string
// const db_link = "mongodb+srv://admin:6SMHQkCmifaripT4@cluster0.yrcxq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// // Connect to MongoDB
// mongoose.connect(db_link, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// })
//     .then(() => {
//         console.log("review database is connected");
//     })
//     .catch((err) => {
//         console.log("review connection error:", err);
//     });

// // // Define the schema structure for reviews
// const reviewSchema = new mongoose.Schema({
//     review: {
//         type: String,
//         required: [true, "Review text is required"]
//     },
//     rating: {
//         type: Number,
//         min: 1,
//         max: 10,
//         required: [true, "Rating is required"]
//     },
//     createdAt: {
//         type: Date,
//         default: Date.now
//     },
//     user: {
//         type: mongoose.Schema.ObjectId,
//         ref: 'userModel',
//         required: [true, 'Review must belong to a user']
//     },
//     plan: {
//         type: mongoose.Schema.ObjectId,
//         ref: 'planModel',
//         required: [true, 'Review must belong to a plan']
//     }
// });

// // Pre-hook to populate user and plan details when finding reviews
// reviewSchema.pre(/^find/, function (next) {
//     this.populate({
//         path: "user",
//         select: "name profileImage" // Replace 'name' and 'profileImage' with actual field names from your user model
//     }).populate({
//         path: "plan",
//         select: "name ratingsAverage" // Replace 'name' and 'ratingsAverage' with actual field names from your plan model
//     });
//     next();
// });

// // Create the model from the schema
// const reviewModel = mongoose.model('reviewModel', reviewSchema);

// module.exports = reviewModel;




