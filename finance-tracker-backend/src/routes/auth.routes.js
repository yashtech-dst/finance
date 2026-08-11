import {Router} from 'express'
import { login, logout, refreshToken, register } from '../controllers/auth.controllers.js';
import { authMiddleWare } from '../middlewares/auth.middleware.js';
const router = Router() 

router.post("/register", register)
router.post("/login", login)
router.post("/logout", logout);
router.post("/refresh-token", authMiddleWare, refreshToken);

export default router;