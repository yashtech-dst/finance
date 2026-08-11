import transactionService from "../services/transaction.service.js";
import { normaliseQueryFilters, setQueryFilters } from "../utils/helpers.js";

export const createTransaction = async (req, res) => {
    const { _id } = req.user;
    const { type, amount, category, note, date } = req.body;

    const transaction = await transactionService.createTransaction({ user: _id, type, amount, category, note, date })

    res.status(201).json({
        transaction,
        message: "Transaction created successfully",
        status: 201
    });
}

export const editTransaction = async (req, res) => {
    const { _id } = req.user;
    const { id } = req.params;
    const payload = req.body;

    const transaction = await transactionService.updateTransaction({
        user: _id,
        _id: id
    }, payload);

    if (!transaction) {
        res.status(404).json({
            message: "Transaction not found",
            status: 404
        });
        return;
    }

    res.json({
        transaction,
        message: "Transaction updated successfully",
        status: 200
    })
}

export const getAllTransactions = async (req, res) => {
    const { _id } = req.user;
    const normalisedFilters = normaliseQueryFilters(req.query);
    const { page = 1, limit = 10, ...filterParams } = normalisedFilters;
    const queryFilters = setQueryFilters(filterParams);
    const pageNumber = Number(page) >= 1 ? Number(page) : 1;
    const limitNumber = Number(limit) >= 1 ? Number(limit) : 10;
    const { allTransactions, totalCnt } = await transactionService.getAll(_id, queryFilters, pageNumber, limitNumber);

    res.json({
        data: {
            allTransactions, totalCnt
        },
        message: "Transactions fetched successfully",
        status: 200
    })
}

export const getDownloadData = async (req, res) => {
    const { _id } = req.user;
    const normalisedFilters = normaliseQueryFilters(req.query);
    const queryFilters = setQueryFilters(normalisedFilters);
    const data = await transactionService.getData(_id, queryFilters);

    res.json({
        data,
        message: "Transactions fetched successfully",
        status: 200
    })
}

export const deleteTransaction = async (req, res) => {
    const { _id } = req.user;
    const { id } = req.params;

    const transaction = await transactionService.deleteTransaction({
        user: _id,
        _id: id
    });

    if (!transaction) {
        res.status(404).json({
            message: "Transaction not found",
            status: 404
        });
        return;
    }

    res.json({
        id,
        message: "Transaction deleted successfully",
        status: 200
    })
}

export const getSpecificTransaction = async (req, res) => {
    const { _id } = req.user;
    const { id } = req.params;

    const transaction = await transactionService.getSpecific({
        user: _id,
        _id: id
    });

    if (!transaction) {
        res.status(404).json({
            message: "Transaction not found",
            status: 404
        });
        return;
    }

    res.json({
        transaction,
        message: "Transaction fetched successfully",
        status: 200
    })
}

export const getDataGrouping = async (req, res) => {
    const {_id} = req.user;

    const groupings = await transactionService.getDataGrouping(_id);
    // console.log(groupings)

    res.json({
        transactions: groupings,
        message: "Transaction fetched successfully",
        status: 200
    })

}

export const getMontlyStats = async (req, res) => {
    const {_id} = req.user;
    const {date} = req.query;

    console.log(date)

    const stats = await transactionService.getStats(_id, date);

    res.json({
        data: stats,
        message: "Transaction fetched successfully",
        status: 200
    })

}