import express from 'express';
const router = express.Router();

// insert transaction controller
 router.post("/", (req, res, next) => {
    try {
        // console.log(req.body);
        const {_id} = req.userInfo;
        // console.log(user);
        req.body.userId = _id; /// creating a new property inside body, assciation between user and transactions
        console.log(req.body);


        res.json({
            status: "success",
            message: "Todo insert new transaction"
        })
    } catch (error) {
        console.log(error);
        
    }
})


export default router;