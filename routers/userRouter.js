import express from "express";
const router = express.Router();

import { insertUser, getUserByEmail } from "../models/user/UserModel.js";

import { hashPassword, comparePassword } from "../util/bcryptjs.js";
import { singJWT } from "../util/jwt.js";
import { auth } from "../middlewares/authMiddleware.js"

// sing up user

router.post("/", async (req, res, next) => {
  try {
    // const userData = req.body;
    // console.log(userData);
    const { email, password } = req.body;

    req.body.password = hashPassword(req.body.password);
    console.log(req.body.password);
    const user = await insertUser(req.body);
    // Things to do here get user obj, data verify on server, encrypt the password, insert user...

    user?._id /// response  from db
      ? // const accessJWT = singJWT({
        //       email,
        //     })
        res.json({
          status: "success",
          message: "User created",
          user,
        })
      : res.json({
          status: "error",
          message: "Error creating user, Please try again",
        });
  } catch (error) {
    res.json({
      status: "ERROR",
      message: error.message,
    });
  }
});

//  Controller or Business Logic

// sing in user
router.post("/login", async (req, res, next) => {
  try {
    ///1. receive email and password
    const { email, password } = req.body;
    // console.log(email, password);
    if (email && password) {
      //2. find the user by email
      const user = await getUserByEmail(email);
      if (user?._id) {
        //3. Verify/match the password
        const isMatched = comparePassword(password, user.password);
        if (isMatched) {
          // the user actually authenticated
          // 4. JWT create and store jwt in db then return the user {} with jwt token

          const accessJWT = singJWT({
            email,
          });

          user.password = undefined; // password String becomes invalid, donot show on browser console.
          res.json({
            status: 200,
            message: "User is Logged in.",
            user,
            accessJWT,
          });
          return;
        }
      }
    }

    res.status(401).json({
      error: "Invalid email or password",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: error.message,
    });
  }
});

// User profile from the accessJWT 
router.get("/", auth, (req, res, next) => {
  try {
    /// 1. receive the token or jwt
///2. create auth middleware
// validate if the token is valid
// get user email from the token
// get user email

    const user = req.userInfo;
    res.json({
      status: "success", 
      message: "User profile is here.",
      user
    })
  } catch (error) {
     res.status(500).json({
      error: error.message,
    });
  }
})
export default router;
