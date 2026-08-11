import {Router} from "express"
import { authMiddleWare } from "../middlewares/auth.middleware.js";
import { getMe } from "../controllers/me.controllers.js";

const router =  Router();

router.get("/", authMiddleWare, getMe);

export default router;