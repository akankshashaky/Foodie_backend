const express = require('express');
const userRouter = express.Router(); 
const userModel = require("../models/userModels");
const cookieParser = require("cookie-parser");
const multer=require('multer');
const {getUser,getAllUser,updateUser,deleteUser,updateProfileImage} = require("../controller/userController.js");
const {signup,login,protectRoute,isAuthorised,logout,forgetpassword,resetpassword} = require("../controller/authController.js");
const app = express();

app.use(cookieParser());

// user ke option
userRouter.route("/:id")
.patch( updateUser )
.delete(deleteUser)

userRouter.route('/signup')
.post(signup)

userRouter.route("/login")
.post(login)

userRouter
.route("/forgetpassword")
.post(forgetpassword)

userRouter
.route("/resetpassword/:token")
.post(resetpassword)

userRouter.route("/logout")
.get(logout)

//multer for fileupload

// upload-> storage , filter
const multerStorage=multer.diskStorage({
    destination:function(req,file,callBackFuntion){    // file means image
        // first argument = null , second argument => image path
        callBackFuntion(null,'public/images')
    },
    filename:function(req,file,callBackFuntion){      // file name usnique dene ke liye date.now() time ke according file ka name rahkhege
        callBackFuntion(null,`user-${Date.now()}.jpeg`)
    }
});

// agar hame koi doc file de de ya other koi extention ki file de de jpeg ke alava to jpeg mai filter kar dete hai 
const filter = function (req, file, callBackFuntion) {
    if (file.mimetype.startsWith("image")) {
        callBackFuntion(null, true)
    } else {
        callBackFuntion(new Error("Not an Image! Please upload an image"), false)
    }
  }

const upload = multer({
    storage: multerStorage,
    fileFilter: filter
  });



  userRouter.post("/ProfileImage", upload.single('photo') ,updateProfileImage);
  //get request
  userRouter.get('/ProfileImage',(req,res)=>{
      res.sendFile("C:/coding/backend/nodejs folder/pepcoding _backend/40_nodemailer/multer.html");
  });

//login karne ke baad hi profile check kar payega
app.use(protectRoute);
userRouter.route("/userProfile")
.get(getUser)


// agar koi admin hoga tab hi getAllUser chalega otherwise nhi chalega
app.use(isAuthorised(['admin']));
userRouter.route("")
.get(getAllUser) ;            //  get all ause data only admin

module.exports = userRouter;


