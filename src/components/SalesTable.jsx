import {useState} from "react";
import {Check} from "lucide-react";
import OrderTableRow from './OrderTableRow.jsx';
import Pagination from './Pagination.jsx';

const SalesTable = ({allOrders,tabLabels}) => {
    const [activeTab, setActiveTab] = useState("All Orders");
    const [page, setPage] = useState(1);
    const [checked, setChecked] = useState({});

    const filtered = activeTab === "All Orders"
        ? allOrders
        : allOrders.filter((o) => o.status === activeTab);

    const paginated = filtered.slice((page - 1) * 5, page * 5);
    const allChecked = paginated.length > 0 && paginated.every((o) => checked[o.id]);

    return (
        <div className="bg-white rounded-xl border border-gray-200" style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
            {/* Tabs */}
            <div className="flex items-center gap-0 px-5 pt-4 pb-0 border-b border-gray-200 overflow-x-auto">
                {tabLabels.map((tab) => (
                    <button key={tab} onClick={() => { setActiveTab(tab); setPage(1); }}
                            className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-all -mb-px
              ${activeTab === tab
                                ? "border-[#5B5AF7] text-gray-900"
                                : "border-transparent text-gray-400 hover:text-gray-600"}`}>
                        {tab}
                        {tab !== "All Orders" && (
                            <span className="ml-2 text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">
                {allOrders.filter((o) => o.status === tab).length}
              </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full min-w-[800px]">
                    <thead>
                    <tr className="border-b border-gray-100">
                        <th className="pl-5 py-3 w-10 text-left">
                            <label className="relative flex items-center cursor-pointer">
                                <input type="checkbox" checked={allChecked}
                                       onChange={(e) => {
                                           const next = { ...checked };
                                           paginated.forEach((o) => { next[o.id] = e.target.checked; });
                                           setChecked(next);
                                       }}
                                       className="sr-only peer" />
                                <div className="w-4 h-4 rounded border-2 border-gray-300 peer-checked:border-transparent peer-checked:bg-[#5B5AF7] flex items-center justify-center transition-all">
                                    {allChecked && <Check size={11} className="text-white" strokeWidth={3} />}
                                </div>
                            </label>
                        </th>
                        {["Client Name", "Date", "Price", "Category", "Product", "City", "Status", "Actions"].map((h) => (
                            <th key={h} className="py-3 pr-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider whitespace-nowrap">
                                {h}
                            </th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {paginated.map((order) => (
                        <OrderTableRow key={order.id} order={order} checked={!!checked[order.id]}
                                       onCheck={() => setChecked((p) => ({ ...p, [order.id]: !p[order.id] }))} />
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="px-5">
                <Pagination current={page} total={filtered.length} onChange={setPage} />
            </div>
        </div>
    );
};
export default SalesTable;