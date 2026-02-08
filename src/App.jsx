import './App.css'
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import KPICard from './components/KPICard.jsx';
import UpgradeBanner from './components/UpgradeBanner.jsx';
import SalesBarChart from './components/SalesBarChart.jsx';
import RevenueLineChart from './components/RevenueLineChart.jsx';
import SalesTable from './components/SalesTable.jsx';
import {LayoutDashboard,ShoppingCart,Package,Users,BarChart3,CreditCard,Megaphone,Tag,MessageSquare,FileText,UserCircle,Settings,HelpCircle,DollarSign,TrendingUp,ShoppingBag} from "lucide-react";
import {useState} from "react";


//DATA CONSTANTS

const salesChartData = [
    { date: "Jan 5", sales: 4200 }, { date: "Jan 12", sales: 3800 },
    { date: "Jan 19", sales: 5100 }, { date: "Jan 26", sales: 4600 },
    { date: "Feb 2", sales: 6200 }, { date: "Feb 9", sales: 5800 },
    { date: "Feb 16", sales: 7100 }, { date: "Feb 23", sales: 6400 },
    { date: "Mar 2", sales: 8200 }, { date: "Mar 9", sales: 7500 },
    { date: "Mar 16", sales: 9100 }, { date: "Mar 23", sales: 8400 },
];

const revenueChartData = [
    { date: "Jan 5", revenue: 12400 }, { date: "Jan 12", revenue: 15800 },
    { date: "Jan 19", revenue: 14200 }, { date: "Jan 26", revenue: 18600 },
    { date: "Feb 2", revenue: 16800 }, { date: "Feb 9", revenue: 21200 },
    { date: "Feb 16", revenue: 19400 }, { date: "Feb 23", revenue: 24100 },
    { date: "Mar 2", revenue: 22200 }, { date: "Mar 9", revenue: 26800 },
    { date: "Mar 16", revenue: 25400 }, { date: "Mar 23", revenue: 29100 },
];

const allOrders = [
    { id: 1, client: "Sarah Mitchell", initials: "SM", date: "Feb 8, 2026", price: "$249.99", category: "Electronics", product: "AirPods Pro 3", city: "New York", status: "Completed", avatarBg: "#8B5CF6" },
    { id: 2, client: "James Rodriguez", initials: "JR", date: "Feb 7, 2026", price: "$189.50", category: "Apparel", product: "Nike Air Max 270", city: "Los Angeles", status: "In Progress", avatarBg: "#3B82F6" },
    { id: 3, client: "Emily Chen", initials: "EC", date: "Feb 7, 2026", price: "$79.00", category: "Books", product: "Design Thinking Pro", city: "Chicago", status: "Completed", avatarBg: "#10B981" },
    { id: 4, client: "Michael Brown", initials: "MB", date: "Feb 6, 2026", price: "$549.00", category: "Electronics", product: 'MacBook Sleeve 16"', city: "Houston", status: "Pending Approval", avatarBg: "#F59E0B" },
    { id: 5, client: "Olivia Williams", initials: "OW", date: "Feb 6, 2026", price: "$124.99", category: "Home", product: "Ceramic Vase Set", city: "Phoenix", status: "Completed", avatarBg: "#EC4899" },
    { id: 6, client: "Daniel Kim", initials: "DK", date: "Feb 5, 2026", price: "$349.00", category: "Electronics", product: "Sony WH-1000XM6", city: "Seattle", status: "Cancelled", avatarBg: "#06B6D4" },
    { id: 7, client: "Ava Johnson", initials: "AJ", date: "Feb 5, 2026", price: "$67.50", category: "Beauty", product: "Glow Serum Bundle", city: "Denver", status: "In Progress", avatarBg: "#F43F5E" },
    { id: 8, client: "Liam Patel", initials: "LP", date: "Feb 4, 2026", price: "$199.00", category: "Sports", product: "Yoga Mat Premium", city: "Miami", status: "Completed", avatarBg: "#14B8A6" },
    { id: 9, client: "Sophia Turner", initials: "ST", date: "Feb 3, 2026", price: "$425.00", category: "Electronics", product: "Kindle Oasis 4", city: "Boston", status: "Pending Approval", avatarBg: "#A855F7" },
    { id: 10, client: "Noah Garcia", initials: "NG", date: "Feb 3, 2026", price: "$92.00", category: "Home", product: "Scented Candle Set", city: "Austin", status: "Completed", avatarBg: "#EF4444" },
];

const navGeneral = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: ShoppingCart, label: "Orders", active: false },
    { icon: Package, label: "Products", active: false },
    { icon: Users, label: "Customers", active: false },
    { icon: BarChart3, label: "Analytics", active: false },
    { icon: CreditCard, label: "Payments", active: false },
];

const navTools = [
    { icon: Megaphone, label: "Campaigns", active: false },
    { icon: Tag, label: "Discounts", active: false },
    { icon: MessageSquare, label: "Messages", active: false },
    { icon: FileText, label: "Reports", active: false },
];

const navProfile = [
    { icon: UserCircle, label: "Account", active: false },
    { icon: Settings, label: "Settings", active: false },
    { icon: HelpCircle, label: "Help Center", active: false },
];

const tabLabels = ["All Orders", "Completed", "In Progress", "Pending Approval", "Cancelled"];

export default function Dashboard() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    return (

        <div className="flex h-screen overflow-hidden" style={{  backgroundColor:"#F8F9FC" , fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif" }}>
            {/* Google Fonts */}
            <style>
                {`@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
                * { font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif; }
                ::-webkit-scrollbar { width: 6px; height: 6px; }
                ::-webkit-scrollbar-track { background: transparent; }
                ::-webkit-scrollbar-thumb { background: #D1D5DB; border-radius: 3px; }
                ::-webkit-scrollbar-thumb:hover { background: #9CA3AF; }
                @keyframes fadeInUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
                .fade-in { animation: fadeInUp 0.45s ease-out both; }
                .fade-in-d1 { animation-delay: 0.05s; }
                .fade-in-d2 { animation-delay: 0.1s; }
                .fade-in-d3 { animation-delay: 0.15s; }
                .fade-in-d4 { animation-delay: 0.2s; }
                .fade-in-d5 { animation-delay: 0.25s; }
                .fade-in-d6 { animation-delay: 0.3s; }
              `}
            </style>

            {/* Sidebar */}
            <Sidebar navGeneral={navGeneral} navTools={navTools} navProfile={navProfile} open={sidebarOpen} onClose={() => setSidebarOpen(false)}
                     collapsed={collapsed} onToggleCollapse={() => setCollapsed(!collapsed)} />

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden min-w-0">
                <TopBar onMenuClick={() => setSidebarOpen(true)} />

                <main className="flex-1 overflow-y-auto">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-7">
                        {/* Upgrade Banner */}
                        <div className="fade-in fade-in-d1">
                            <UpgradeBanner />
                        </div>

                        {/* KPI Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 fade-in fade-in-d2">
                            <KPICard icon={DollarSign} label="Total Revenue" value="$284,520"
                                     change="12.5%" positive iconBg="#5B5AF7" />
                            <KPICard icon={TrendingUp} label="Total Sales" value="8,432"
                                     change="8.2%" positive iconBg="#22C55E" />
                            <KPICard icon={ShoppingBag} label="Total Orders" value="6,218"
                                     change="3.1%" positive iconBg="#F59E0B" />
                            <KPICard icon={CreditCard} label="Net Profit" value="$94,215"
                                     change="2.4%" positive={false} iconBg="#EF4444" />
                        </div>

                        {/* Charts */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 fade-in fade-in-d4">
                            <SalesBarChart data={salesChartData} />
                            <RevenueLineChart data={revenueChartData} />
                        </div>

                        {/* Table */}
                        <div className="fade-in fade-in-d6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-semibold text-gray-900">Recent Sales</h2>
                                <button className="text-sm font-medium px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors
                  focus:outline-none focus:ring-2" style={{ focusRingColor: "rgba(91,90,247,0.3)" }}>
                                    View All
                                </button>
                            </div>
                            <SalesTable allOrders={allOrders} tabLabels={tabLabels} />
                        </div>

                        {/* Footer spacer */}
                        <div className="h-4" />
                    </div>
                </main>
            </div>
        </div>
    );
}
