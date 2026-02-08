import {ArrowUpRight,ArrowDownRight} from "lucide-react";

const KPICard = ({ icon: Icon, label, value, change, positive, iconBg }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:-translate-y-0.5 transition-all duration-200 group"
         style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
        <div className="flex items-start justify-between mb-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ backgroundColor: iconBg }}>
                <Icon size={20} className="text-white" />
            </div>
            <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${positive ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
                {positive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
                {change}
            </div>
        </div>
        <p className="text-2xl font-bold text-gray-900 tracking-tight">{value}</p>
        <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
);
export default KPICard;