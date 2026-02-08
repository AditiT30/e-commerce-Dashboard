import NavItem from './NavItem.jsx'
const SidebarSection = ({ title, items, collapsed }) => (
    <div className="mb-2">
        {!collapsed && (
            <p className="px-3 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</p>
        )}
        <div className="flex flex-col gap-0.5">
            {items.map((item) => (
                <NavItem key={item.label} {...item} collapsed={collapsed} />
            ))}
        </div>
    </div>
);

export default SidebarSection;