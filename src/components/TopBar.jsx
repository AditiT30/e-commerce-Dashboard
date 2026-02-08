import Avatar from './Avatar.jsx';
import {Menu,ChevronRight,Search,ChevronDown,Bell,Settings} from "lucide-react";

const TopBar = ({ onMenuClick }) => (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5">
            <div className="flex items-center gap-3">
                <button onClick={onMenuClick} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Menu size={20} className="text-gray-600" />
                </button>
                <nav className="hidden sm:flex items-center gap-1.5 text-sm">
                    <span className="text-gray-400 font-medium">Pages</span>
                    <ChevronRight size={14} className="text-gray-300" />
                    <span className="text-gray-800 font-semibold">Dashboard</span>
                </nav>
            </div>

            <div className="flex items-center gap-2">
                <div className="relative hidden md:block">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="w-56 lg:w-72 pl-9 pr-4 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50/60
              placeholder:text-gray-400 text-gray-700
              focus:outline-none focus:ring-2 focus:border-transparent transition-all"
                        style={{ focusRingColor: "rgba(91,90,247,0.3)" }}
                        onFocus={(e) => { e.target.style.boxShadow = "0 0 0 3px rgba(91,90,247,0.15)"; e.target.style.borderColor = "#5B5AF7"; }}
                        onBlur={(e) => { e.target.style.boxShadow = "none"; e.target.style.borderColor = "#E5E7EB"; }}
                    />
                </div>

                <button className="relative p-2.5 rounded-xl hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2"
                        style={{ focusRingColor: "rgba(91,90,247,0.3)" }}>
                    <Bell size={19} className="text-gray-500" />
                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full" style={{ backgroundColor: "#EF4444" }} />
                </button>

                <button className="p-2.5 rounded-xl hover:bg-gray-100 transition-colors">
                    <Settings size={19} className="text-gray-500" />
                </button>

                <div className="w-px h-8 bg-gray-200 mx-1 hidden sm:block" />

                <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl hover:bg-gray-100 transition-colors">
                    <Avatar initials="AC" bg="#5B5AF7" size="md" />
                    <ChevronDown size={14} className="text-gray-400 hidden sm:block" />
                </button>
            </div>
        </div>
    </header>
);
export default TopBar;