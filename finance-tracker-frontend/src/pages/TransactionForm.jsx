import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import TransactionsApi from "../api/transactions.api.js";

const initialForm = {
  type: "income",
  amount: "",
  category: "food",
  note: "",
  date: "",
};

const TransactionForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadTransaction = async () => {
      setLoading(true);
      try {
        const response = await TransactionsApi.getTransaction(id);
        const transaction = response?.data?.transaction;
        if (transaction) {
          setForm({
            type: transaction.type || "income",
            amount: transaction.amount || "",
            category: transaction.category || "food",
            note: transaction.note || "",
            date: transaction.date ? transaction.date.split("T")[0] : "",
          });
        }
      } catch (fetchError) {
        console.error(fetchError);
        setError("Unable to load transaction.");
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
    if (!id) return;

    loadTransaction();
  }, [id]);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const payload = {
        type: form.type,
        amount: Number(form.amount),
        category: form.category,
        note: form.note,
        date: form.date,
      };

      if (id) {
        await TransactionsApi.updateTransaction(id, payload);
      } else {
        await TransactionsApi.createTransaction(payload);
      }

      navigate("/transactions");
    } catch (saveError) {
      console.error(saveError);
      setError("Unable to save transaction. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">
            {id ? "Update Transaction" : "Add Transaction"}
          </h1>
          <p className="text-sm text-slate-600">
            {id ? "Edit transaction details and save changes." : "Create a new transaction."}
          </p>
        </div>
      </div>

      {error && <div className="mb-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium">Type</span>
          <select
            className="rounded border border-gray-300 px-3 py-2"
            value={form.type}
            onChange={handleChange("type")}
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium">Category</span>
          <select
            className="rounded border border-gray-300 px-3 py-2"
            value={form.category}
            onChange={handleChange("category")}
          >
            <option value="food">Food</option>
            <option value="rent">Rent</option>
            <option value="freelance">Freelance</option>
            <option value="salary">Salary</option>
          </select>
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium">Amount</span>
          <input
            type="number"
            className="rounded border border-gray-300 px-3 py-2"
            value={form.amount}
            onChange={handleChange("amount")}
            required
            min="0"
            step="0.01"
          />
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 font-medium">Date</span>
          <input
            type="date"
            className="rounded border border-gray-300 px-3 py-2"
            value={form.date}
            onChange={handleChange("date")}
            required
          />
        </label>

        <label className="flex flex-col text-sm md:col-span-2">
          <span className="mb-1 font-medium">Note</span>
          <textarea
            className="h-24 rounded border border-gray-300 px-3 py-2"
            value={form.note}
            onChange={handleChange("note")}
          />
        </label>

        <div className="md:col-span-2 flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
            disabled={saving || loading}
          >
            {saving ? "Saving..." : id ? "Update Transaction" : "Add Transaction"}
          </button>
          <button
            type="button"
            className="rounded border border-gray-300 bg-white px-5 py-2 text-gray-700 hover:bg-gray-50"
            onClick={() => navigate("/transactions")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;
