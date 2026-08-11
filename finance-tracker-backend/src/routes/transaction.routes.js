import {Router} from "express";
import { authMiddleWare } from "../middlewares/auth.middleware.js";
import { createTransaction, deleteTransaction, editTransaction, getAllTransactions, getDataGrouping, getDownloadData, getMontlyStats, getSpecificTransaction } from "../controllers/transaction.controllers.js";

const router = Router();

router.get("/all", authMiddleWare, getAllTransactions);
router.get("/download-all", authMiddleWare, getDownloadData);
router.get("/groupings", authMiddleWare, getDataGrouping);
router.get("/stats", authMiddleWare, getMontlyStats);
router.post("/", authMiddleWare, createTransaction);
router.get("/:id", authMiddleWare, getSpecificTransaction);
router.put("/:id", authMiddleWare, editTransaction);
router.delete("/:id", authMiddleWare, deleteTransaction);

export default router;