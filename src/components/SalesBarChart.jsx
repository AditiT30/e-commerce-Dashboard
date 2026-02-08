import {ResponsiveContainer,CartesianGrid,BarChart,Tooltip,XAxis,YAxis,Bar} from "recharts";

const SalesBarChart = (data) => (
    <div className="bg-white rounded-xl border border-gray-200 p-5" style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
        <div className="flex items-center justify-between mb-5">
            <div>
                <h3 className="text-base font-semibold text-gray-900">Total Sales</h3>
                <p className="text-xs text-gray-400 mt-0.5">Revenue from product sales</p>
            </div>
            <select className="text-xs font-medium text-gray-500 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2"
                    style={{ focusRingColor: "rgba(91,90,247,0.3)" }}
                    onFocus={(e) => { e.target.style.boxShadow = "0 0 0 3px rgba(91,90,247,0.15)"; }}
                    onBlur={(e) => { e.target.style.boxShadow = "none"; }}>
                <option>Last 30 days</option>
                <option>Last 7 days</option>
                <option>Last 90 days</option>
            </select>
        </div>
        <div style={{ width: "100%", height: 256 }}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} barCategoryGap="20%">
                    <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                    <XAxis dataKey="date" tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} width={45}
                           tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                    <Tooltip
                        contentStyle={{ borderRadius: 10, border: "1px solid #E5E7EB", boxShadow: "0 4px 12px rgba(0,0,0,0.08)", fontSize: 13 }}
                        formatter={(v) => [`$${v.toLocaleString()}`, "Sales"]}
                    />
                    <Bar dataKey="sales" fill="#5B5AF7" radius={[6, 6, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    </div>
);
export default SalesBarChart;