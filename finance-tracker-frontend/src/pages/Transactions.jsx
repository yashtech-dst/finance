import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router";
import TransactionsApi from "../api/transactions.api.js";
import { formatDate } from "../utils/helpers.js";
import DownloadCSV from "../components/DownloadCSV.jsx";

const Transactions = () => {
    const [page, setPage] = useState(1);
    const [limit] = useState(10);
    const [filters, setFilters] = useState({ type: "", category: "", startDate: "", endDate: "" });
    const [appliedFilters, setAppliedFilters] = useState({ type: "", category: "", startDate: "", endDate: "" });
    const [allTransactions, setAllTransactions] = useState({ allTransactions: [], totalCnt: 0 });
    const [loading, setLoading] = useState(true);

    const fetchTransactions = async (pageNumber = 1, queryFilters = {}) => {
        setLoading(true);
        try {
            const data = await TransactionsApi.getAll({ page: pageNumber, limit, ...queryFilters });
            const transactions = data?.data?.data?.allTransactions || [];
            const totalCnt = data?.data?.data?.totalCnt || 0;
            setAllTransactions({ allTransactions: transactions, totalCnt });
        } catch (error) {
            console.error(error);
            setAllTransactions({ allTransactions: [], totalCnt: 0 });
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchTransactions(page, appliedFilters);
    }, [page, appliedFilters]);

    const navigate = useNavigate();

    const totalPages = useMemo(() => {
        return Math.max(1, Math.ceil(allTransactions.totalCnt / limit));
    }, [allTransactions.totalCnt, limit]);

    const handleApplyFilters = () => {
        setPage(1);
        setAppliedFilters(filters);
    }

    const handleClearFilters = () => {
        const emptyFilters = { type: "", category: "", startDate: "", endDate: "" };
        setFilters(emptyFilters);
        setPage(1);
        setAppliedFilters(emptyFilters);
    }

    const deleteTransaction = async (id) => {
        try {
            await TransactionsApi.deleteTransaction(id);

            setPage(1);

            if(page === 1) fetchTransactions();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div>
            <div className="mb-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex gap-3">
                    <button
                        className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                        onClick={() => navigate("/transactions/new")}
                    >
                        Add Transaction
                    </button>
                    <DownloadCSV appliedFilters={appliedFilters} />
                    
                </div>
            </div>
            <div className="mb-4 rounded border border-gray-200 bg-white p-4 shadow-sm">
                <div className="grid gap-4 md:grid-cols-4">
                    <label className="flex flex-col text-sm">
                        <span className="mb-1 font-medium">Type</span>
                        <select
                            className="rounded border border-gray-300 px-3 py-2"
                            value={filters.type}
                            onChange={(e) => setFilters((prev) => ({ ...prev, type: e.target.value }))}
                        >
                            <option value="">All</option>
                            <option value="income">Income</option>
                            <option value="expense">Expense</option>
                        </select>
                    </label>

                    <label className="flex flex-col text-sm">
                        <span className="mb-1 font-medium">Category</span>
                        <select
                            className="rounded border border-gray-300 px-3 py-2"
                            value={filters.category}
                            onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}
                        >
                            <option value="">All</option>
                            <option value="food">Food</option>
                            <option value="rent">Rent</option>
                            <option value="freelance">Freelance</option>
                            <option value="salary">Salary</option>
                        </select>
                    </label>

                    <label className="flex flex-col text-sm">
                        <span className="mb-1 font-medium">Start Date</span>
                        <input
                            type="date"
                            className="rounded border border-gray-300 px-3 py-2"
                            value={filters.startDate}
                            onChange={(e) => setFilters((prev) => ({ ...prev, startDate: e.target.value }))}
                        />
                    </label>

                    <label className="flex flex-col text-sm">
                        <span className="mb-1 font-medium">End Date</span>
                        <input
                            type="date"
                            className="rounded border border-gray-300 px-3 py-2"
                            value={filters.endDate}
                            onChange={(e) => setFilters((prev) => ({ ...prev, endDate: e.target.value }))}
                        />
                    </label>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                        onClick={handleApplyFilters}
                        disabled={loading}
                    >
                        Apply filters
                    </button>
                    <button
                        className="rounded border border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-50"
                        onClick={handleClearFilters}
                        disabled={loading}
                    >
                        Clear
                    </button>
                </div>
            </div>

            <div className="flex items-center justify-between mb-4">
                <div>
                    <button
                        className="mr-2 rounded border border-gray-300 bg-white px-3 py-1 disabled:opacity-50"
                        disabled={page <= 1 || loading}
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    >
                        Previous
                    </button>
                    <button
                        className="rounded border border-gray-300 bg-white px-3 py-1 disabled:opacity-50"
                        disabled={page >= totalPages || loading}
                        onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                    >
                        Next
                    </button>
                </div>
                <div>
                    Page {page} of {totalPages} ({allTransactions.totalCnt} total)
                </div>
            </div>

            <table className="w-full border-collapse">
                <thead>
                    <tr className="odd:bg-white even:bg-gray-100">
                        <th className="border border-[#dddddd] font-semibold py-2 px-4">Type</th>
                        <th className="border border-[#dddddd] font-semibold py-2 px-4">Amount</th>
                        <th className="border border-[#dddddd] font-semibold py-2 px-4">Category</th>
                        <th className="border border-[#dddddd] font-semibold py-2 px-4">Date</th>
                        <th className="border border-[#dddddd] font-semibold py-2 px-4">Notes</th>
                        <th className="border border-[#dddddd] font-semibold py-2 px-4">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {loading ? (
                        <tr>
                            <td colSpan={4} className="text-center py-8">Loading...</td>
                        </tr>
                    ) : allTransactions.allTransactions.length > 0 ? (
                        allTransactions.allTransactions.map((el) => (
                            <tr className="odd:bg-white even:bg-gray-100" key={el._id}>
                                <td className="text-center border border-[#dddddd] capitalize py-2 px-4">{el.type}</td>
                                <td className="text-center border border-[#dddddd] py-2 px-4">₹{el.amount}</td>
                                <td className="text-center border border-[#dddddd] capitalize py-2 px-4">{el.category}</td>
                                <td className="text-center border border-[#dddddd] py-2 px-4">{formatDate(el.date)}</td>
                                <td className="text-center border border-[#dddddd] py-2 px-4">{el.note.length > 20 ? el.note.substr(0, 20) + "..." : el.note}</td>
                                <td className="text-center border border-[#dddddd] py-2 px-4 justify-center flex gap-4">
                                    <button
                                        className="rounded cursor-pointer bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                                        onClick={() => navigate(`/transactions/${el._id}/edit`)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="rounded cursor-pointer bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                                        onClick={() => deleteTransaction(el._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} className="text-center py-8">No transactions found.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default Transactions;