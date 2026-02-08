import SidebarSection from './SidebarSection.jsx';
import {ShoppingBag,Store,ChevronDown,LogOut,X} from "lucide-react";
import Avatar from "./Avatar.jsx";

const Sidebar = ({ open, onClose, collapsed, onToggleCollapse ,navGeneral,navTools,navProfile}) => {
    return (
        <>
            {/* Mobile overlay */}
            {open && (
                <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden" onClick={onClose} />
            )}

            <aside
                className={`fixed top-0 left-0 z-50 h-full bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:z-auto
          ${collapsed ? "lg:w-20" : "lg:w-64"}`}
                style={{ width: open && window.innerWidth < 1024 ? 280 : undefined, boxShadow: open ? "4px 0 24px rgba(0,0,0,0.08)" : undefined }}
            >
                {/* Logo + Store */}
                <div className="p-5 pb-4">
                    <div className="flex items-center justify-between mb-5">
                        <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #5B5AF7, #7C7AF9)" }}>
                                <ShoppingBag size={18} className="text-white" />
                            </div>
                            {!collapsed && <span className="text-lg font-bold text-gray-900 tracking-tight">ShopSpace</span>}
                        </div>
                        <button onClick={onClose} className="lg:hidden p-1 rounded-lg hover:bg-gray-100">
                            <X size={18} className="text-gray-500" />
                        </button>
                    </div>

                    {!collapsed && (
                        <button className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors text-left">
                            <Store size={16} className="text-gray-400" />
                            <span className="text-sm font-medium text-gray-700 flex-1 truncate">Your store</span>
                            <ChevronDown size={14} className="text-gray-400" />
                        </button>
                    )}
                </div>

                {/* Nav */}
                <nav className="flex-1 overflow-y-auto px-3 space-y-5">
                    <SidebarSection title="General" items={navGeneral} collapsed={collapsed} />
                    <div className="border-t border-gray-100 pt-4">
                        <SidebarSection title="Tools" items={navTools} collapsed={collapsed} />
                    </div>
                    <div className="border-t border-gray-100 pt-4">
                        <SidebarSection title="Profile" items={navProfile} collapsed={collapsed} />
                    </div>
                </nav>

                {/* User Footer */}
                <div className="p-4 border-t border-gray-100">
                    <div className="flex items-center gap-3">
                        <Avatar initials="AC" bg="#5B5AF7" size="lg" />
                        {!collapsed && (
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-800 truncate">Alex Carter</p>
                                <p className="text-xs text-gray-400 truncate">alex@capstore.com</p>
                            </div>
                        )}
                        {!collapsed && (
                            <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                                <LogOut size={16} className="text-gray-400" />
                            </button>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
};
export default Sidebar;