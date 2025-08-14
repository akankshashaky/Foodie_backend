const express = require("express");
const planRouter = express.Router();
const { protectRoute, isAuthorised } = require("../controller/authController.js");
const { getPlan, getAllPlans, createPlan, updatePlan, deletePlan, top3Plans } = require("../controller/planController.js");

// Retrieve all plans
planRouter.route('/allPlans')
    .get(getAllPlans);

// Protect route to allow only logged-in users to access individual plan details
planRouter.use(protectRoute);
planRouter.route('/plan/:id')
    .get(getPlan);

// Allow only 'admin' and 'restaurantOwner' roles to perform CRUD operations on plans
planRouter.use(isAuthorised(['admin', 'restaurantOwner','user']));
planRouter.route("/crudPlan")
    .post(createPlan)

planRouter.use(isAuthorised(['admin', 'restaurantOwner']));
planRouter.route("/crudPlan/:id")
.patch(updatePlan)
.delete(deletePlan);

planRouter.route("/top3Plan")
.get(top3Plans)

module.exports = planRouter;
