const jwt = require("jsonwebtoken");
const JWT_KEY = require("../secrets.js"); // Ensure `../secrets.js` has the correct path

function protectRoute(req, res, next) 
{
    // Check if login cookie is set
    if (req.cookies.login) 
        {
        try 
        {
            // Verify JWT token
            let isVerified = jwt.verify(req.cookies.login, JWT_KEY);
            if (isVerified) 
            {
                next(); // Token is verified, proceed to the next middleware
            } else {
                return res.json({
                    message: "User not verified"
                });
            }
        } 
        catch (err) {
            // Handle token verification errors
            return res.json({
                message: "Invalid token, verification failed",
                error: err.message
            });
        }
    } else {
        // If no login cookie is found
        return res.json({
            message: "Operation not allowed"
        });
    }
}

module.exports = protectRoute;
