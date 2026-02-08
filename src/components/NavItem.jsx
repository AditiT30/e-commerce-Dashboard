const NavItem = ({ icon: Icon, label, active, onClick, collapsed }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
      ${active
            ? "text-white shadow-md"
            : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
        }
      focus:outline-none focus:ring-2 focus:ring-offset-1`}
        style={active ? { backgroundColor: "#5B5AF7", boxShadow: "0 4px 12px rgba(91,90,247,0.3)" } : {}}
        title={collapsed ? label : undefined}
    >
        <Icon size={19} className={active ? "text-white" : "text-gray-400"} />
        {!collapsed && <span>{label}</span>}
    </button>
);
export default NavItem;