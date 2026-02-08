import {useEffect,useState,useRef} from "react";
import {Check,Eye,Pencil,Trash2} from "lucide-react";
import Avatar from "./Avatar.jsx";
import StatusBadge from "./StatusBadge.jsx";
import {MoreHorizontal} from "lucide-react";
const OrderTableRow = ({ order, checked, onCheck }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handler = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <tr className="border-b border-gray-100 hover:bg-gray-50/60 transition-colors group">
            <td className="pl-5 py-3.5 w-10">
                <label className="relative flex items-center cursor-pointer">
                    <input type="checkbox" checked={checked} onChange={onCheck}
                           className="sr-only peer" />
                    <div className="w-4 h-4 rounded border-2 border-gray-300 peer-checked:border-transparent peer-checked:bg-[#5B5AF7] flex items-center justify-center transition-all
            peer-focus:ring-2 peer-focus:ring-offset-1" style={{ focusRingColor: "rgba(91,90,247,0.3)" }}>
                        {checked && <Check size={11} className="text-white" strokeWidth={3} />}
                    </div>
                </label>
            </td>
            <td className="py-3.5 pr-3">
                <div className="flex items-center gap-3">
                    <Avatar initials={order.initials} bg={order.avatarBg} size="sm" />
                    <span className="text-sm font-medium text-gray-800 whitespace-nowrap">{order.client}</span>
                </div>
            </td>
            <td className="py-3.5 pr-3 text-sm text-gray-500 whitespace-nowrap">{order.date}</td>
            <td className="py-3.5 pr-3 text-sm font-semibold text-gray-800 whitespace-nowrap">{order.price}</td>
            <td className="py-3.5 pr-3 text-sm text-gray-500 whitespace-nowrap">{order.category}</td>
            <td className="py-3.5 pr-3 text-sm text-gray-600 whitespace-nowrap">{order.product}</td>
            <td className="py-3.5 pr-3 text-sm text-gray-500 whitespace-nowrap">{order.city}</td>
            <td className="py-3.5 pr-3"><StatusBadge status={order.status} /></td>
            <td className="py-3.5 pr-5 relative">
                <div ref={menuRef}>
                    <button onClick={() => setMenuOpen(!menuOpen)}
                            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors opacity-50 group-hover:opacity-100 focus:outline-none focus:ring-2"
                            style={{ focusRingColor: "rgba(91,90,247,0.3)" }}>
                        <MoreHorizontal size={16} className="text-gray-500" />
                    </button>
                    {menuOpen && (
                        <div className="absolute right-5 top-full mt-1 w-40 bg-white rounded-xl border border-gray-200 py-1.5 z-20"
                             style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.1)" }}>
                            {[
                                { icon: Eye, label: "View Details" },
                                { icon: Pencil, label: "Edit Order" },
                                { icon: Trash2, label: "Delete", danger: true },
                            ].map((action) => (
                                <button key={action.label}
                                        onClick={() => setMenuOpen(false)}
                                        className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-sm transition-colors
                    ${action.danger ? "text-red-500 hover:bg-red-50" : "text-gray-600 hover:bg-gray-50"}`}>
                                    <action.icon size={15} />
                                    {action.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </td>
        </tr>
    );
};
export default OrderTableRow;