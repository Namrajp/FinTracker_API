import express from 'express';
import { getTransactions, insertTransaction } from '../models/transaction/TransactionModel.js';
const router = express.Router();
import { auth } from "../middlewares/authMiddleware.js"

// insert transaction controller
 router.post("/", auth, async (req, res, next) => {
    try {
        // console.log(req.body);
        const {_id} = req.userInfo;
        // console.log(user);
        req.body.userId = _id; /// creating a new property inside body, assciation between user and transactions
        // console.log(req.body);
        const result = await insertTransaction(req.body);

        const { type, title, amount, tDate } = result;
            console.log(type, title, amount, tDate);

        result?._id ?
        (

            res.json({
                status: "success",
                message: "New transaction added successfully"
            })
        )
        :
        res.json( {
            status: 'error',
            message: "Error inserting transaction data. Try again later."
        })
    } catch (error) {
        console.log(error);
        res.json( {
            status: 'error',
            message: error.message
        })
    }
})

// Return all the transactions fro a specific user
router.get("/", async (req, res) => {
    try {
        // get all transaction 
        const { _id } = req.userInfo;
        // console.log('userid:', _id);
        // console.log(req.userInfo);

        const transactions = await getTransactions(_id) || []
        res.json({
            status: 'success',
            message: "Here are the transactions", 
            transactions
        })
    } catch (error) {
        console.log(error);
        res.json( {
            status: 'error',
            message: error.message
        })
    }
})
export default router;