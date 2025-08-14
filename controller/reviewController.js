const reviewModel = require("../models/reviewModel");
const planModel = require("../models/planModel");
const userModel = require("../models/userModels");

// Retrieve all reviews
module.exports.getAllReviews = async function getAllReviews(req, res) {
    try {
        const reviews = await reviewModel.find();
        if (reviews.length > 0) {
            return res.json({
                message: "All reviews retrieved",
                data: reviews,
            });
        } else {
            return res.status(404).json({
                message: "No reviews found",
            });
        }
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};


module.exports.getPlanReviews = async function getPlanReviews(req, res) {
    try {
        const planId = req.params.id;  // Get planId from URL parameters

        // Fetch reviews based on the planId
        const reviews = await reviewModel.find({ plan: planId });

        if (reviews.length > 0) {
            return res.json({
                message: "Reviews for the plan retrieved successfully",
                data: reviews,
            });
        } else {
            return res.status(404).json({
                message: "No reviews found for this plan",
            });
        }
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};


// Create a new review and update plan ratingsAverage
module.exports.createReview = async function createReview(req, res) {
    try {
        const { planId, rating, review, userId } = req.body;

        if (!planId || !rating || !review || !userId) {
            return res.status(400).json({
                message: "Missing required fields: planId, rating, review, userId"
            });
        }

        const plan = await planModel.findById(planId);
        const user = await userModel.findById(userId);

        if (!plan) {
            return res.status(404).json({ message: "Plan not found" });
        }

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Create the review
        const newReview = await reviewModel.create({
            plan: planId,
            rating,
            review,
            user: userId
        });

        // Update plan ratings
        plan.numReviews += 1;
        plan.ratingsAverage = (plan.ratingsAverage * (plan.numReviews - 1) + rating) / plan.numReviews;
        await plan.save();

        return res.json({
            message: "Review created successfully",
            data: newReview,
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// Delete a review by ID
module.exports.deleteReview = async function deleteReview(req, res) {
    try {
        const reviewId = req.params.id;
        const review = await reviewModel.findById(reviewId);

        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        const plan = await planModel.findById(review.plan);

        if (!plan) {
            return res.status(404).json({ message: "Associated plan not found" });
        }

        // Update plan ratings
        plan.numReviews -= 1;
        plan.ratingsAverage =
            plan.numReviews === 0
                ? 0
                : (plan.ratingsAverage * (plan.numReviews + 1) - review.rating) /
                  plan.numReviews;
        await plan.save();

        // Delete the review
        await reviewModel.findByIdAndDelete(reviewId);

        return res.json({
            message: "Review deleted successfully",
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// Update a review by ID
module.exports.updateReview = async function updateReview(req, res) {
    try {
        const { id } = req.params;
        const { rating, review } = req.body;

        const existingReview = await reviewModel.findById(id);

        if (!existingReview) {
            return res.status(404).json({ message: "Review not found" });
        }

        const plan = await planModel.findById(existingReview.plan);

        if (!plan) {
            return res.status(404).json({ message: "Associated plan not found" });
        }

        // Update the plan ratings
        plan.ratingsAverage =
            (plan.ratingsAverage * plan.numReviews - existingReview.rating + (rating || existingReview.rating)) /
            plan.numReviews;

        // Update the review
        existingReview.rating = rating || existingReview.rating;
        existingReview.review = review || existingReview.review;
        await existingReview.save();
        await plan.save();

        return res.json({
            message: "Review updated successfully",
            data: existingReview,
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};

// Retrieve top 3 reviews based on rating
module.exports.top3Reviews = async function top3Reviews(req, res) {
    try {
        const topReviews = await reviewModel.find().sort({ rating: -1 }).limit(3);
        return res.json({
            message: "Top 3 reviews",
            data: topReviews,
        });
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
};



// const reviewModel = require("../models/reviewModel.js");
// const planModel = require("../models/planModel.js");
// const userModel = require("../models/userModels.js");

// // Retrieve all reviews
// module.exports.getAllReviews = async function getAllReviews(req, res) {
//     try {
//         const reviews = await reviewModel.find();
//         if (reviews.length > 0) {
//             return res.json({
//                 message: "All reviews retrieved",
//                 data: reviews,
//             });
//         } else {
//             return res.status(404).json({
//                 message: "No reviews found",
//             });
//         }
//     } catch (err) {
//         return res.status(500).json({ message: err.message });
//     }
// };

// // Retrieve a review by ID
// module.exports.getPlanReviews = async function getPlanReviews(req, res) {
//     try {
//         const id = req.params.id;
//         const review = await reviewModel.findById(id);
//         if (review) {
//             return res.json({
//                 message: "Review retrieved",
//                 data: review,
//             });
//         } else {
//             return res.status(404).json({ message: "Review not found" });
//         }
//     } catch (err) {
//         return res.status(500).json({ message: err.message });
//     }
// };

// // Create a new review and update plan ratingsAverage
// module.exports.createReview = async function createReview(req, res) {
//     try {
//         const { planId, rating, review, userId } = req.body;

//         if (!planId || !rating || !review || !userId) {
//             return res.status(400).json({
//                 message: "Missing required fields: planId, rating, review, userId",
//             });
//         }

//         const plan = await planModel.findById(planId);

//         if (!plan) {
//             return res.status(404).json({ message: "Plan not found" });
//         }

//         // Create the review
//         const newReview = await reviewModel.create({ planId, rating, review, userId });

//         // Update plan ratings
//         plan.numReviews += 1;
//         plan.ratingsAverage =
//             (plan.ratingsAverage * (plan.numReviews - 1) + rating) / plan.numReviews;
//         await plan.save();

//         return res.json({
//             message: "Review created successfully",
//             data: newReview,
//         });
//     } catch (err) {
//         return res.status(500).json({ message: err.message });
//     }
// };

// // Delete a review by ID
// module.exports.deleteReview = async function deleteReview(req, res) {
//     try {
//         const reviewId = req.params.id;
//         const review = await reviewModel.findById(reviewId);

//         if (!review) {
//             return res.status(404).json({ message: "Review not found" });
//         }

//         const plan = await planModel.findById(review.planId);

//         if (!plan) {
//             return res.status(404).json({ message: "Associated plan not found" });
//         }

//         // Update plan ratings
//         plan.numReviews -= 1;
//         plan.ratingsAverage =
//             plan.numReviews === 0
//                 ? 0
//                 : (plan.ratingsAverage * (plan.numReviews + 1) - review.rating) /
//                   plan.numReviews;
//         await plan.save();

//         // Delete the review
//         await reviewModel.findByIdAndDelete(reviewId);

//         return res.json({
//             message: "Review deleted successfully",
//         });
//     } catch (err) {
//         return res.status(500).json({ message: err.message });
//     }
// };

// // Update a review by ID
// module.exports.updateReview = async function updateReview(req, res) {
//     try {
//         const { id } = req.params;
//         const { rating, review } = req.body;

//         const existingReview = await reviewModel.findById(id);

//         if (!existingReview) {
//             return res.status(404).json({ message: "Review not found" });
//         }

//         const plan = await planModel.findById(existingReview.planId);

//         if (!plan) {
//             return res.status(404).json({ message: "Associated plan not found" });
//         }

//         // Update the plan ratings
//         plan.ratingsAverage =
//             (plan.ratingsAverage * plan.numReviews - existingReview.rating + (rating || existingReview.rating)) /
//             plan.numReviews;

//         // Update the review
//         existingReview.rating = rating || existingReview.rating;
//         existingReview.review = review || existingReview.review;
//         await existingReview.save();
//         await plan.save();

//         return res.json({
//             message: "Review updated successfully",
//             data: existingReview,
//         });
//     } catch (err) {
//         return res.status(500).json({ message: err.message });
//     }
// };

// // Retrieve top 3 reviews based on rating
// module.exports.top3Reviews = async function top3Reviews(req, res) {
//     try {
//         const topReviews = await reviewModel.find().sort({ rating: -1 }).limit(3);
//         return res.json({
//             message: "Top 3 reviews",
//             data: topReviews,
//         });
//     } catch (err) {
//         return res.status(500).json({ message: err.message });
//     }
// };





// create review r=sequence data
// "planId": "6734dbce460513e03724e4a1",
// "rating": 8,
// "review": "Very tasty and healthy foodyy",
// "userId": "67344b02330329f9e789ec21"






