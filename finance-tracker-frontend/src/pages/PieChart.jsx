import Chart from "chart.js/auto";
import { CategoryScale } from "chart.js";
import { useEffect, useMemo, useState } from "react";
import { Pie } from "react-chartjs-2";
import TransactionsApi from "../api/transactions.api.js";
import BarChart from "./BarChart.jsx";

Chart.register(CategoryScale);


const PieChart = () => {
    const [groupings, setGroupings] = useState({})
    const [loading, setLoading] = useState(true);

    const chartData = useMemo(() => {

        console.log(groupings)

        const food = groupings?.food?.reduce((acc, curr) => {
            acc += curr.amount;

            return acc;
        }, 0) || 0
        const rent = groupings?.rent?.reduce((acc, curr) => {
            acc += curr.amount;

            return acc;
        }, 0) || 0
        const freelance = groupings?.freelance?.reduce((acc, curr) => {
            acc += curr.amount;

            return acc;
        }, 0) || 0
        const salary = groupings?.salary?.reduce((acc, curr) => {
            acc += curr.amount;

            return acc;
        }, 0) || 0

        return {
            labels: ["Food", "Rent", "Freelance", "Salary"],
            datasets: [
                {
                    label: "Amount ",
                    data: [food, rent, freelance, salary],
                    backgroundColor: [
                        "rgb(249, 115, 22)",  
                        "rgb(59, 130, 246)",  
                        "rgb(139, 92, 246)",  
                        "rgb(34, 197, 94)",   
                    ],
                    borderColor: "black",
                    borderWidth: 2
                }
            ]
        }
    }, [groupings]);


    const fetchGroupings = async () => {
        try {
            const data = await TransactionsApi.getDataGrouping();

            setGroupings(data?.data?.transactions)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchGroupings();
    }, [])

    return (
        <div>
            <div>
            <Pie
                width={100}
                height={500}
                data={chartData}
                options={{
                    maintainAspectRatio: false,
                    plugins: {
                        title: {
                            display: true,
                            text: "Category Wise Distribution"
                        }
                    }
                }}
            />
            </div>

            <div>
                <BarChart />
            </div>
        </div>
    );
}

export default PieChart;