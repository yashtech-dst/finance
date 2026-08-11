import mongoose from 'mongoose';
import { categoryEnum, typeEnum } from '../utils/constants.js';

const { Schema } = mongoose;

const transactionSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    type: {
        type: String,
        enum: typeEnum,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        enum: categoryEnum,
        required: true
    },
    note: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true
    },

})

const Transaction = mongoose.model("Transaction", transactionSchema);

export default Transaction