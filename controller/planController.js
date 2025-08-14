const planModel = require("../models/planModel.js");

module.exports.getAllPlans = async function getAllPlans(req, res) {
    try {
        let plans = await planModel.find();
        if (plans) {
            return res.json({
                message: "All plans retrieved",
                data: plans
            });
        } else {
            return res.json({
                message: "Plans not found !",
                data: plans
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

module.exports.getPlan = async function getPlan(req, res) {
    try {
        let id = req.params.id;
        let plan = await planModel.findById(id);
        if (plan) {
            return res.json({
                message: "Plan retrieved",
                data: plan
            });
        } else {
            return res.json({
                message: "Plan not found !!",
                data: plan
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

module.exports.createPlan = async function createPlan(req, res) {
    try {
        let planData = req.body;
        let createdPlan = await planModel.create(planData);
        if (createdPlan) {
            return res.json({
                message: "Plan created successfully",
                data: createdPlan
            });
        } else {
            return res.json({
                message: "Plan not created"
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

module.exports.deletePlan = async function deletePlan(req, res) {
    try {
        let id = req.params.id;
        let deletedPlan = await planModel.findByIdAndDelete(id);
        if (deletedPlan) {
            return res.json({
                message: "Plan deleted successfully",
                data: deletedPlan
            });
        } else {
            return res.json({
                message: "Plan not deleted"
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

module.exports.updatePlan = async function updatePlan(req, res) {
    try 
    {
        let id = req.params.id;
        let dataToBeUpdated = req.body;
        let keys = [];
        
        for (let key in dataToBeUpdated) 
        {
            keys.push(key); // Corrected `push_back` to `push`
        }

        let plan = await planModel.findById(id);
        if (plan) 
        {
            for (let key of keys) {
                plan[key] = dataToBeUpdated[key];
            }
            // Save updated plan
            await plan.save();
            return res.json({
                message: "Plan updated successfully",
                data: plan
            });
        } 
        else 
        {
            return res.json({
                message: "Plan not found ||"
            });
        }
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};

module.exports.top3Plans = async function top3Plans(req, res) {
    // Show top 3 plans based on ratings
    try {
        // Get top 3 plans in descending order of ratingsAverage
        const plans = await planModel.find().sort({ ratingsAverage: -1 }).limit(3);
        return res.json({
            message: "Top 3 plans",
            data: plans
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message
        });
    }
};
