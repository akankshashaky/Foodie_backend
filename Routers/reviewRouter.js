const express = require("express");
const reviewRouter = express.Router();
const { protectRoute } = require("../controller/authController.js"); // Ensure the correct path
const { 
    getAllReviews, 
    top3Reviews, 
    getPlanReviews, 
    createReview, 
    updateReview, 
    deleteReview 
} = require("../controller/reviewController.js");

// Public routes
reviewRouter
.route("/all")
.get(getAllReviews);

reviewRouter
.route("/top3")
.get(top3Reviews);

reviewRouter
.route("/:id")
.get(getPlanReviews);

// Protected routes
reviewRouter.use(protectRoute);

// The `planId` is passed in the URL, which will be used in the body of the POST request
reviewRouter.route("/crud/:plan")
.post(createReview)
.patch(updateReview)
.delete(deleteReview)


module.exports = reviewRouter;
