const StatusBadge = ({ status }) => {
    const config = {
        "Completed": "bg-emerald-50 text-emerald-600 border border-emerald-200",
        "In Progress": "bg-blue-50 text-blue-600 border border-blue-200",
        "Pending Approval": "bg-amber-50 text-amber-600 border border-amber-200",
        "Cancelled": "bg-red-50 text-red-500 border border-red-200",
    };
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${config[status] || ""}`}>
      {status}
    </span>
    );
};
export default StatusBadge;