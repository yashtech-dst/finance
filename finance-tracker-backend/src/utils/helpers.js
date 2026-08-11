import { allowedFilters } from "./constants.js";

export const getToken = (cookieStr, needRefresh = false) => {
    let token = "";

    cookieStr.split("; ").forEach((el) => {
        const split = el.split("=");
        if ((!needRefresh && split[0] === "token") || (needRefresh && split[0] === "refresh")) token = split[1];
    });

    console.log(token)

    return token;
}

export const normaliseQueryFilters = (filters) => {
    const obj = {};
    
    Object.entries(filters)?.forEach(([key, val]) => {
        if(val && allowedFilters.includes(key)) obj[key] = val;
    });

    return obj;
}

export const setQueryFilters = (filters) => {
    const obj = {};

    const {startDate, endDate, type, category} = filters;

    if(startDate) {
        obj.date = {
            $gte: new Date(startDate)
        }
    }
    if(endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        obj.date = {
            ...(obj.date ?? {}),
            $lte: end
        }
    }
    if(type) obj.type = type
    if(category) obj.category = category;

    console.log(obj)

    return obj;
} 

export const normaliseTransactions = (transactions) => {
    const baser = {}

    transactions.forEach((el) => baser[el._id] = el.mainData);

    return baser;
}