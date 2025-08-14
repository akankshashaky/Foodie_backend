const express = require('express');
const path = require('path');
const userRouter = require("./Routers/userRouter.js");
const reviewRouter = require("./Routers/reviewRouter.js");
const planRouter = require("./Routers/planRouter.js");
const bookingRouter=require('./Routers/bookingRouter.js');
const cookieParser = require("cookie-parser");
const app = express();

// Middleware for parsing JSON and cookies
app.use(express.json());
app.use(cookieParser());

// Define routes
app.use("/user", userRouter);
app.use("/plans", planRouter);
app.use("/review", reviewRouter);
app.use('/booking',bookingRouter);

// Start the server
app.listen(3000, () => {
    console.log('Server is listening on port 3000');
});
