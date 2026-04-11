import React from "react";
import { CheckCircle, AlertCircle } from "lucide-react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

// ASSETS
import arrowDown from "../../assets/icons/arrow-down.png";
import tuningIcon from "../../assets/icons/solar_tuning-2-linear.png";
import Group from "../../assets/images/Group.png";
import Bill from "../../assets/icons/Bill.png";
import Unread from "../../assets/icons/Unread.png";

function Dashboard() {
    /* ---------------- DATA ---------------- */

    const chartData = [
        { date: "1 FEB", value: 200 },
        { date: "7 FEB", value: 210 },
        { date: "14 FEB", value: 160 },
        { date: "21 FEB", value: 220 },
        { date: "28 FEB", value: 200 },
        { date: "7 MAR", value: 180 },
        { date: "14 MAR", value: 250 },
        { date: "21 MAR", value: 230 },
        { date: "28 MAR", value: 210 },
        { date: "4 APR", value: 240 },
        { date: "11 APR", value: 220 },
        { date: "18 APR", value: 200 },
        { date: "25 APR", value: 190 },
        { date: "2 MAY", value: 170 },
        { date: "9 MAY", value: 120 },
        { date: "16 MAY", value: 150 },
        { date: "23 MAY", value: 180 },
        { date: "30 MAY", value: 160 },
        { date: "6 JUN", value: 140 },
        { date: "13 JUN", value: 130 },
        { date: "20 JUN", value: 150 },
        { date: "27 JUN", value: 120 },
        { date: "4 JUL", value: 110 },
        { date: "11 JUL", value: 100 },
        { date: "18 JUL", value: 90 },
    ];

    const kpiData = [
        {
            title: "Nombre d'innovations lancées",
            value: "2,420",
            color: "blue",
            workshops: [
                { name: "Atelier 1", value: "766" },
                { name: "Atelier 2", value: "820" },
                { name: "Atelier 3", value: "512" },
            ],
        },
        {
            title: "Taux de réussite des projets R&D",
            value: "94.2%",
            color: "yellow",
            workshops: [
                { name: "Atelier 1", value: "96.6%" },
                { name: "Atelier 2", value: "82.0%" },
                { name: "Atelier 3", value: "91.2%" },
            ],
        },
        {
            title: "Délai de mise sur le marché",
            value: "12 Jours",
            color: "indigo",
            workshops: [
                { name: "Atelier 1", value: "10 Jours" },
                { name: "Atelier 2", value: "14 Jours" },
                { name: "Atelier 3", value: "12 Jours" },
            ],
        },
    ];

    const adviceItems = [
        {
            type: "success",
            text:
                "Félicitations ! Votre leadership a permis à votre équipe d’atteindre des résultats remarquables.",
        },
        {
            type: "success",
            text:
                "Continuez sur cette lancée pour maintenir la dynamique positive.",
        },
        {
            type: "danger",
            text:
                "Attention ! Votre parc machines n’est pas optimisé.",
        },
        {
            type: "danger",
            text:
                "Une meilleure allocation des ressources améliorera la rentabilité.",
        },
    ];

    const colors = {
        blue: { ring: "stroke-blue-500", bg: "stroke-blue-200", dot: "bg-blue-500" },
        yellow: {
            ring: "stroke-yellow-600",
            bg: "stroke-yellow-200",
            dot: "bg-yellow-600",
        },
        indigo: {
            ring: "stroke-indigo-500",
            bg: "stroke-indigo-200",
            dot: "bg-indigo-500",
        },
    };

    /* ---------------- UI ---------------- */

return (
    <div className="w-full h-full flex flex-col pb-10">

            {/* Header */}
            <div className="px-4 md:px-6 lg:px-8 pt-4 md:pt-6 pb-5 transition-colors duration-300">
                <h1 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white tracking-tight">
                    Tableau de Bord
                </h1>
            </div>

            <div className="px-4 md:px-6 lg:px-8 pb-6">
                <div className="grid grid-cols-1 xl:grid-cols-4 gap-4 sm:gap-6">

                    {/* LEFT CONTENT */}
                    <div className="xl:col-span-3 space-y-4 sm:space-y-6">
                        {/* KPI CARDS */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {kpiData.map((kpi, i) => (
                                <div key={i} className="bg-white dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl p-4 sm:p-5 hover:shadow-md transition-all duration-300">
                                    <div className="flex justify-between mb-2">
                                        <h3 className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 leading-tight">{kpi.title}</h3>
                                        <span className="text-gray-400 dark:text-slate-500 text-lg">…</span>
                                    </div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <span className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white">{kpi.value}</span>
                                        <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2 py-0.5 rounded-full font-semibold whitespace-nowrap">▲ 3.3%</span>
                                    </div>
                                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0">
                                            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                                <circle cx="50" cy="50" r="40" fill="none" strokeWidth="8" className={`${colors[kpi.color].bg} dark:stroke-slate-800`} />
                                                <circle cx="50" cy="50" r="40" fill="none" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round" className={colors[kpi.color].ring} />
                                            </svg>
                                        </div>
                                        <ul className="text-[11px] sm:text-xs space-y-2 w-full">
                                            {kpi.workshops.map((workshop, j) => (
                                                <li key={j} className="flex items-center justify-between gap-2 border-b border-gray-50 dark:border-[#2E3440]/50 pb-1 last:border-0 last:pb-0">
                                                    <div className="flex items-center gap-2 min-w-0">
                                                        <span className={`w-1.5 h-1.5 rounded-full ${colors[kpi.color].dot} flex-shrink-0`}></span>
                                                        <span className="text-gray-500 dark:text-slate-400 truncate">{workshop.name}</span>
                                                    </div>
                                                    <span className="font-bold text-gray-900 dark:text-gray-200 whitespace-nowrap">{workshop.value}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* CHART */}
                        <div className="bg-white dark:bg-[#21252D] rounded-xl border border-gray-200 dark:border-[#2E3440] p-4 sm:p-6 transition-all duration-300">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="font-semibold text-gray-800 dark:text-gray-100 text-sm sm:text-base">Effectif</h2>

                                {/* New Filter Button */}
                                <div className="h-9 px-3.5 bg-gray-100 dark:bg-[#272B35] rounded-lg inline-flex justify-center items-center gap-3.5 cursor-pointer hover:bg-gray-200 dark:hover:bg-[#31364A] transition-colors">
                                    <img
                                        src={tuningIcon}
                                        alt="filter"
                                        className="w-5 h-5 object-contain dark:invert"
                                    />
                                    <div className="text-gray-800 dark:text-gray-200 text-sm font-semibold leading-5">
                                        Filter
                                    </div>
                                    <img
                                        src={arrowDown}
                                        alt="arrow down"
                                        className="w-5 h-5 object-contain dark:invert"
                                    />
                                </div>
                            </div>

                            {/* Chart with shadow */}
                            <div className="w-full h-64 sm:h-72 md:h-80 relative">
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-50/30 to-transparent rounded-lg pointer-events-none"></div>
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart
                                        data={chartData}
                                        margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
                                    >
                                        <defs>
                                            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.1" />
                                                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-slate-800" vertical={false} />
                                        <XAxis dataKey="date" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#E5E7EB' }} className="dark:axis-line-slate" tickLine={false} interval="preserveStartEnd" />
                                        <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 300]} ticks={[0, 100, 150, 200, 250, 300]} />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: 'rgba(33,37,45,0.96)',
                                                border: '1px solid #2E3440',
                                                borderRadius: '8px',
                                                padding: '8px 12px',
                                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.3)'
                                            }}
                                            labelStyle={{ color: '#E8ECF0', fontWeight: 600 }}
                                            itemStyle={{ color: '#3B82F6' }}
                                        />
                                        {/* Changed type to 'linear' to make the line sharp */}
                                        <Line
                                            type="linear"  // This makes the line sharp, not smooth
                                            dataKey="value"
                                            stroke="#3B82F6"
                                            strokeWidth={2.5}
                                            strokeLinecap="butt"  // Sharp line ends
                                            strokeLinejoin="miter"  // Sharp corners
                                            dot={false}  // No dots, just a sharp line
                                            activeDot={{ r: 5, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                                            fill="url(#blueGradient)"
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                    </div>

                    {/* RIGHT SIDEBAR */}
                    <aside className="bg-white dark:bg-[#21252D] border border-gray-200 dark:border-[#2E3440] rounded-xl p-5 space-y-6 h-fit transition-all duration-300">
                        <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">Conseils de l'expert</h2>
                        {adviceItems.map((advice, i) => {
                            const isSuccess = advice.type === "success";
                            const styles = isSuccess 
                                ? "bg-green-50 dark:bg-green-950/20 text-green-800 dark:text-green-400 border-green-100 dark:border-green-900/30" 
                                : "bg-red-50 dark:bg-red-950/20 text-red-800 dark:text-red-400 border-red-100 dark:border-red-900/30";
                            return (
                                <div key={i} className={`border rounded-lg p-3 sm:p-4 text-xs sm:text-sm flex items-start gap-2 sm:gap-3 transition-colors ${styles}`}>
                                    <div className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center ${isSuccess ? 'bg-green-100 dark:bg-green-900/40' : 'bg-red-100 dark:bg-red-900/40'}`}>
                                        {isSuccess ? <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-800 dark:text-green-400" /> : <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-800 dark:text-red-400" />}
                                    </div>
                                    <p className="leading-relaxed flex-1 font-medium">{advice.text}</p>
                                </div>
                            );
                        })}
                        <div className="h-40 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-[#272B35] dark:to-[#1A1D23] border border-gray-100 dark:border-[#2E3440] rounded-lg flex items-center justify-center transition-colors">
                            <img
                                src={Group}
                                alt="Group"
                                className="dark:opacity-80 dark:mix-blend-normal"
                            />
                        </div>
                    </aside>
                </div>

                <br />



                <br />
                <div className="w-full max-w-[1707px] h-20 relative bg-blue-600 rounded-tl-[20px] rounded-tr-[20px] shadow-[0_-4px_10px_rgba(22,122,188,0.25)] mx-auto">

                    {/* Center content */}
                    <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 flex justify-center items-center gap-3.5 px-4 md:px-0">

                        {/* Left icon */}
                        <img
                            src={Bill}
                            alt="Bill icon"
                            className="w-6 h-6 object-contain"
                        />

                        {/* Title */}
                        <div className="flex justify-center items-center gap-2">
                            <div className="text-white text-xl font-bold leading-6 font-inter">
                                Tutoriel Commerciale
                            </div>
                        </div>

                        {/* Right icon */}
                        <img
                            src={Unread}
                            alt="Unread icon"
                            className="w-7 h-7 object-contain"
                        />

                    </div>
                </div>

                <br />
            </div>
        </div>
);
}

export default Dashboard;