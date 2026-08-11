import { useState } from "react";
import { Link, useNavigate } from "react-router";
import AuthApi from "../api/auth.api";
import useAuth from "../hooks/useAuth";

function LoginPage() {
  const { handleSetUser } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    try {
      event.preventDefault();
      console.log("Login submit", formData);

      const user = await AuthApi.login(formData)
      handleSetUser(user);
      navigate("/transactions")
    } catch { }

  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]sm border border-slate-200">
      <h1 className="text-2xl font-semibold text-slate-800">Login</h1>
      <p className="mt-2 text-sm text-slate-600">Access your interview dashboard.</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-sky-500"
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-sky-500"
            placeholder="Enter password"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-sky-600 px-4 py-2 font-medium text-white transition hover:bg-sky-700"
        >
          Sign in
        </button>
      </form>

      <p className="mt-4 text-sm text-slate-600">
        New here? <Link to="/register" className="font-medium text-sky-600">Create an account</Link>
      </p>
    </div>
  );
}

export default LoginPage;
