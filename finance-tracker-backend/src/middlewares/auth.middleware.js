import jwt from 'jsonwebtoken';
import { getToken } from '../utils/helpers.js';
import { baseUrl } from '../utils/constants.js';

const getDecoded = (token, isRefreshed) => {
    const key = isRefreshed ? process.env.JWT_REFRESH_TOKEN_SECRET : process.env.JWT_ACCESS_TOKEN_SECRET;
    const decoded = jwt.verify(token, key);

    return decoded;
}

export const authMiddleWare = async (req, res, next) => {
    const url = req.path
    const authHeader = req.headers.cookie;
    const isRefresh = url === "/refresh-token";
    
    if (!authHeader) {
        res.status(401).json({ message: "Unauthorized" });
        return;
    }
    console.log(isRefresh)

    const token = getToken(authHeader, isRefresh);

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try {
        const decoded = getDecoded(token, isRefresh)
        req.user = decoded;
        
        next();
    } catch (error) {

        console.log(error)
        res.status(401).json({ message: "Invalid token" });
        return;
    }
}