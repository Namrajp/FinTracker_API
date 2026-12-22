import express from "express";
import userRouter from "./routers/userRouter.js";
import transactionRouter from "./routers/transactionRouter.js"
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 8000;

// Connect DB
import { conMongoDB } from "./config/mongodbConfig.js";
import { auth } from "./middlewares/authMiddleware.js";

conMongoDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API endpoints
app.use("/api/v1/users", userRouter);
app.use("/api/v1/transactions", auth, transactionRouter);

app.get("/", (req, res) => {
  res.json({
    message: "We are Live",
  });
  console.log("We are Live!");
});

app.listen(PORT, (error) => {
  error
    ? console.log(error.message)
    : console.log(` Server is Running at http://localhost:${PORT}`);
});
