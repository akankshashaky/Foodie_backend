// userController: Implementation of functions related to userRouter
const userModel = require("../models/userModels");

module.exports.getUser = async function getUser(req, res) {
    // Read user data from the backend using userModel
    try {
        let id = req.params.id;
        let user = await userModel.findById(id); // Correct variable case to "user"
        if (user) {
            return res.json({
                message: "User found",
                data: user
            });
        } else {
            return res.json({
                message: "User not found|||"
            });
        }
    } catch (err) {
        return res.json({
            message: err.message
        });
    }
};

// Uncomment the postUser function if you need to handle POST requests
// module.exports.postUser = function postUser(req, res) {
//     console.log(req.body);
//     users = req.body;
//     res.json({
//         message: "Data successfully added",
//         user: req.body
//     });
// };

module.exports.updateUser = async function updateUser(req, res) {
    // Update the data of a user with the given ID
    try {
        let id = req.params.id;
        let user = await userModel.findById(id);
        // Update the user's data with values from req.body
        let dataToBeUpdated = req.body;
        if (user) {
            Object.keys(dataToBeUpdated).forEach(key => {
                user[key] = dataToBeUpdated[key];
            });
            const updatedData = await user.save();
            return res.json({
                message: "Data updated successfully",
                data: updatedData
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
};

module.exports.deleteUser = async function deleteUser(req, res) {
    try {
        let id = req.params.id;
        let user = await userModel.findByIdAndDelete(id);
        if (!user) {
            return res.json({
                message: "User not found",
            });
        } else {
            return res.json({
                message: "Data deleted successfully",
                data: user
            });
        }
    } catch (err) {
        return res.json({
            message: err.message
        });
    }
};

module.exports.getAllUser = async function getAllUser(req, res) {
    try {
        let users = await userModel.find();
        if (users.length) {
            res.json({
                message: "Users retrieved",
                data: users
            });
        } else {
            res.json({
                message: "No users found"
            });
        }
    } catch (err) {
        return res.json({
            message: err.message
        });
    }
};


module.exports.updateProfileImage=function updateProfileImage(req,res){
    res.json({
      message:'file uploaded succesfully'
    });
  }

// Optional: Cookie functions
// function setCookies(req, res) {
//     // Set cookies with an expiration time
//     res.cookie('isLoggedIn', true, { maxAge: 1000 * 60 * 60 * 24, secure: true, httpOnly: true });
//     res.cookie('isPrimeMember', true);
//     // Alternative way to set a cookie
//     // res.setHeader("Set-Cookie", "isLoggedIn=true");
//     res.send("Cookie has been set");
// }

// function getCookies(req, res) {
//     let cookies = req.cookies.isLoggedIn;
//     console.log(cookies);
// }
