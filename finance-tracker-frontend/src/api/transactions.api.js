import axiosClient from "../config/axiosClient.js"

const TransactionsApi = {
    getAll: async (filters) => {
        const data = axiosClient.get("/transactions/all", {
            params: filters
        });
        return data;
    },
    downloadAll: async (filters) => {
        const data = axiosClient.get("/transactions/download-all", {
            params: filters
        });
        return data;
    },
    getDataGrouping: async () => {
        const data = axiosClient.get("/transactions/groupings",);
        return data;
    },
    getStats: async (payload) => {
        const data = axiosClient.get("/transactions/stats", {
            params: payload
        });
        return data;
    },
    createTransaction: async (payload) =>{
        const data = axiosClient.post("/transactions", payload);
        return data;
    },
    getTransaction: async (id) => {
        const data = axiosClient.get("/transactions/" + id);
        return data;
    },
    updateTransaction: async (id, payload) =>{
        const data = axiosClient.put("/transactions/" + id, payload);
        return data;
    },
    deleteTransaction: async (id) =>{
        const data = axiosClient.delete("/transactions/" + id);
        return data;
    },

}

export default TransactionsApi;