import  TransactionSchema  from "./TransactionSchema.js";

// insert

export const insertTransaction = obj => {
    return TransactionSchema(obj).save();
}

export const getTransactions = (userId) => {
    if (!userId) {
        throw new Error("Your userId is required!")
    }
    return TransactionSchema.find({ userId });
}