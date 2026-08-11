import cors from "cors";
import express from 'express'

const app = express()
const port = process.env.PORT;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());

import healthRoutes from './routes/health.routes.js'
import authRoutes from './routes/auth.routes.js'
import meRoutes from "./routes/me.routes.js";
import transactionRoutes from "./routes/transaction.routes.js";
import { baseUrl } from './utils/constants.js'

app.use(baseUrl + "/health", healthRoutes)
app.use(baseUrl + "/auth", authRoutes)
app.use(baseUrl + "/transactions", transactionRoutes)
app.use(baseUrl + "/me", meRoutes)

export default app;