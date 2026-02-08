import {Zap} from "lucide-react";
const UpgradeBanner = () => (
    <div className="rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
         style={{ background: "linear-gradient(135deg, #5B5AF7 0%, #7C7AF9 50%, #9B8AFB 100%)" }}>
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center shrink-0">
                <Zap size={20} className="text-white" />
            </div>
            <div>
                <p className="text-white font-semibold text-sm sm:text-base">Upgrade to Pro for unlimited analytics & real-time insights</p>
                <p className="text-white/70 text-xs mt-0.5">Get advanced reports, team collaboration, and priority support.</p>
            </div>
        </div>
        <button className="px-5 py-2.5 bg-white text-sm font-semibold rounded-lg hover:bg-gray-50 transition-all shrink-0 focus:outline-none focus:ring-2 focus:ring-white/50"
                style={{ color: "#5B5AF7" }}>
            Upgrade Now
        </button>
    </div>
);
export default UpgradeBanner;