import { useEffect, useMemo, useState } from "react";
import TransactionsApi from "../api/transactions.api.js";
import { Bar } from "react-chartjs-2";

const BarChart = () => {
    const [month, setMonth] = useState("2026-08")
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    const chartsData = useMemo(() => {
        return {
            labels: ["Income", "Expenses"],
            datasets: [
                {
                    label: "Amount ",
                    data: [stats.income || 0, stats.expenses || 0],
                    backgroundColor: [
                        "rgba(75,192,192,1)",
                        "&quot;#ecf0f1",
                    ],
                    borderColor: "black",
                    borderWidth: 2
                }
            ]
        }
    }, [stats]);

    console.log(chartsData)

    const fetchStats = async () => {
        try {
            const data = await TransactionsApi.getStats({ date: month });

            setStats(data?.data?.data);
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchStats()
    }, [month])

    return (
        <div>
            <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="border rounded-md px-3 py-2"
            />

            <Bar
                data={chartsData}
                options={{
                    plugins: {
                        title: {
                            display: true,
                            text: "Income & Expenses Distribution"
                        },
                        legend: {
                            display: false
                        }
                    }
                }}
            />
        </div>
    )
}

export default BarChart;