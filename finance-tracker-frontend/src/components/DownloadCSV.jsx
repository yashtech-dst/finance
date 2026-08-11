import { mkConfig, generateCsv, download } from "export-to-csv";
import { useState } from "react";
import TransactionsApi from "../api/transactions.api.js";
const csvConfig = mkConfig({ useKeysAsHeaders: true });

const DownloadCSV = ({appliedFilters}) => {
    const [loading, setLoading] = useState(false)
    const handleDownload = async () => {

        try {
            setLoading(true)
            const data = await TransactionsApi.downloadAll(appliedFilters);
            console.log(data?.data?.data)
            const csv = generateCsv(csvConfig)(data?.data?.data)

download(csvConfig)(csv)

            console.log(csv)

        } catch {}
        finally {
            setLoading(false);
        }
    }

    return (
        <button
        disabled={loading}
            className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            onClick={handleDownload}
        >
            Download CSV
        </button>
    )
}

export default DownloadCSV;