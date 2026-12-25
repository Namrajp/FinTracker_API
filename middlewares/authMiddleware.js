import { verifyJWT } from "../util/jwt.js";
import { getUserByEmail } from "../models/user/UserModel.js"

export const auth = async(req, res, next) => {
    try {
    //1. receive the token
    //2. create auth middleware
        const {authorization} = req.headers
        console.log(authorization)
        
        const result = verifyJWT(authorization)
        console.log(result)

        //3. validate if the token is valid
        if (result?.email) {
            const user = await getUserByEmail(result.email)
            if (user?._id) {
                // user is authorized
                // store user info in the req headers so that it gets available for next()  // execution on userRouter.js where this middleware auth was called and follows next to res.json with user info
                
                req.userInfo = user;
                return next();
            }
        }  
        // console.log(result)

        // const isAuth = false;
    // - get user email from the token
    // - use getUserByEmail()
        // isAuth ? next() :
         res.status(403).json({
            error: "Unauthorized"
        });
    } catch (error) {
     res.status(500).json({
      error: error.message,
    });
    }
}