import {ChevronRight,ChevronLeft} from "lucide-react";

const Pagination = ({ current, total, onChange }) => (
    <div className="flex items-center justify-between pt-4 pb-2 px-1">
        <p className="text-xs text-gray-400">Showing {Math.min((current - 1) * 5 + 1, total)}–{Math.min(current * 5, total)} of {total} results</p>
        <div className="flex items-center gap-1">
            <button onClick={() => onChange(Math.max(1, current - 1))}
                    disabled={current === 1}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft size={15} className="text-gray-500" />
            </button>
            {Array.from({ length: Math.ceil(total / 5) }, (_, i) => i + 1).map((page) => (
                <button key={page} onClick={() => onChange(page)}
                        className={`w-8 h-8 rounded-lg text-xs font-semibold transition-all
            ${page === current ? "text-white" : "text-gray-500 hover:bg-gray-100"}`}
                        style={page === current ? { backgroundColor: "#5B5AF7" } : {}}>
                    {page}
                </button>
            ))}
            <button onClick={() => onChange(Math.min(Math.ceil(total / 5), current + 1))}
                    disabled={current === Math.ceil(total / 5)}
                    className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors">
                <ChevronRight size={15} className="text-gray-500" />
            </button>
        </div>
    </div>
);
export default Pagination;