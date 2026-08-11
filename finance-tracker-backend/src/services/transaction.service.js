import mongoose from "mongoose";
import Transaction from "../models/transaction.model.js";
import { normaliseTransactions } from "../utils/helpers.js";

class TransactionService {
    async createTransaction({ user, type, amount, category, note, date }) {
        // console.log({user, type, amount, category, note, date})
        const transaction = new Transaction({ user, type, amount, category, note, date: new Date(date) });
        await transaction.save();

        return transaction;
    }

    async updateTransaction(filters, updatePayload) {
        const transaction = await Transaction.findOneAndUpdate(filters, updatePayload, {
            upsert: true,
            returnDocument: "after",
            runValidators: true
        });

        return transaction;
    }

    async deleteTransaction(filters = {}) {
        const { deletedCount } = await Transaction.deleteOne(filters);

        return deletedCount === 1;
    }

    async getAll(userId, filters = {}, page = 1, limit = 10) {
        const query = {
            user: userId,
            ...filters
        };
        console.log(query)
        const pageNumber = Number(page) >= 1 ? Number(page) : 1;
        const limitNumber = Number(limit) >= 1 ? Number(limit) : 10;
        const skip = (pageNumber - 1) * limitNumber;

        const [allTransactions, totalCnt] = await Promise.all([
            Transaction.find(query)
                .sort({ date: -1 })
                .skip(skip)
                .limit(limitNumber),
            Transaction.countDocuments(query)
        ]);

        return { allTransactions, totalCnt };
    }

    async getSpecific(filters = {}) {
        const transaction = await Transaction.findOne(filters);

        return transaction;
    }

    async getDataGrouping(userId) {
        const transactions = await Transaction.aggregate([
            {
                $match: {
                    user: new mongoose.Types.ObjectId(userId)
                }
            },
            {
                $group: {
                    _id: "$category",
                    mainData:  { $push: "$$ROOT" }
                }
            }
        ]);

        return normaliseTransactions(transactions)
    }

    async getStats(userId, date) {
        const startDate = new Date(date);
        const endDate = new Date(date);

        let expenses = 0;
        let income = 0;

        endDate.setMonth(endDate.getMonth() + 1);

        console.log(startDate)
        console.log(endDate)

        const transactions = await Transaction.find({
            user: userId,
            date: {
                $gte: startDate,
                $lte: endDate
            }
        });

        transactions.map((el) => {
            if(el.type === "income") income += el.amount;
            else expenses += el.amount;
        })

        return {income, expenses}
    }

    async getData(userId, filters) {
        const data =  await Transaction.find({user: userId, ...filters});
        return data;
    }
}

const transactionService = new TransactionService();

export default transactionService;