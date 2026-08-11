import { NavLink, Route, Routes } from "react-router";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import Homepage from "./pages/Homepage.jsx";
import Protected from "./components/Protected.jsx";
import MainLayout from "./layout/MainLayout.jsx";
import Transactions from "./pages/Transactions.jsx";
import TransactionForm from "./pages/TransactionForm.jsx";
import MainCharts from "./pages/PieChart.jsx";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <main className="mx-auto max-w-6xl px-6 py-10">
        <MainLayout>
          <Routes>

            <Route path="/" element={<Homepage />} />
            <Route element={<Protected />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>
            <Route element={<Protected needAuthenticate={true} />}>
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/charts" element={<MainCharts />} />
              <Route path="/transactions/new" element={<TransactionForm />} />
              <Route path="/transactions/:id/edit" element={<TransactionForm />} />
            </Route>
          </Routes>
        </MainLayout>
      </main>
    </div>
  );
}

export default App;
