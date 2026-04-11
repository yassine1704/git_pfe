import React, { useState, useEffect } from 'react';
import { FiMenu, FiChevronDown, FiBell } from 'react-icons/fi';
import { Trophy, Hourglass, Calendar, Sun, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import language from '../assets/images/language.png';
import DefaultAvatar from '../assets/images/avatar.png';

function Navbar({ isDarkMode, onToggleDarkMode, onEventsClick, onMenuClick }) {
    const navigate = useNavigate();
    const [userAvatar, setUserAvatar] = useState(DefaultAvatar);

    useEffect(() => {
        const userString = localStorage.getItem("user") || sessionStorage.getItem("user");
        if (userString) {
            try {
                const user = JSON.parse(userString);
                if (user.avatarUrl) {
                    setUserAvatar(user.avatarUrl);
                }
            } catch (err) {}
        }
    }, []);

    return (
        <nav className="w-full h-16 bg-white/95 dark:bg-[#21252D]/95 backdrop-blur-md flex items-center justify-between px-4 sm:px-6 sticky top-0 z-40 border-b border-gray-100 dark:border-[#2E3440] shadow-sm transition-colors duration-300">

            {/* Left: Menu & Title */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="lg:hidden p-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                    <FiMenu className="w-6 h-6" />
                </button>

                <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 truncate">
                    Dashboard
                </h1>
            </div>

            {/* Middle: Game Stats */}
            <div className="hidden lg:flex items-center gap-12 flex-1 justify-end pr-8">
                {/* Ranking */}
                <div className="flex items-center gap-3">
                    <Trophy className="w-5 h-5 text-[#746D38] dark:text-[#D2CEAB]" />
                    <span className="text-[14px] font-bold text-[#1D1D1D] dark:text-gray-200">Classement : 3</span>
                </div>

                {/* Countdown Timer */}
                <div className="flex items-center gap-3">
                    <Hourglass className="w-6 h-6 text-[#167ABC] dark:text-[#60A5FA]" fill="currentColor" strokeWidth={1} />
                    <div className="flex flex-col">
                        <span className="text-[13px] font-bold text-[#1D1D1D] dark:text-gray-300">Passage du trimestre :</span>
                        <span className="text-[13px] font-bold text-[#167ABC] dark:text-[#60A5FA]">04:56:03</span>
                    </div>
                </div>

                {/* Progress Circle & Quarters */}
                <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 40 40">
                            <circle cx="20" cy="20" r="16" stroke="#D2CEAB" strokeWidth="3" fill="transparent" />
                            <circle cx="20" cy="20" r="16" stroke="#6C6634" strokeWidth="3" fill="transparent" strokeDasharray="100.5" strokeDashoffset="50.25" strokeLinecap="round" />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[9px] font-bold text-[#6C6634]">50%</span>
                        </div>
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="text-[12px] font-bold text-[#645D2D] dark:text-[#D2CEAB] leading-none mb-0.5">6/12</span>
                        <span className="text-[11px] font-bold text-[#645D2D] dark:text-[#D2CEAB] whitespace-nowrap">Trimestres</span>
                    </div>
                </div>
            </div>

            {/* Right: User controls */}
            <div className="flex items-center gap-1.5 sm:gap-4 ml-auto">
                {/* Events Button */}
                <button
                    onClick={onEventsClick}
                    className="flex items-center gap-2 px-4 h-[38px] rounded-xl border border-gray-300 dark:border-[#2E3440] text-[#4B5563] dark:text-gray-300 text-[13px] font-bold hover:bg-gray-50 dark:hover:bg-[#272B35] transition"
                >
                    <Calendar className="w-4 h-4 text-[#167ABC] dark:text-[#60A5FA]" />
                    <span className="hidden sm:inline">Events</span>
                </button>

                {/* Theme Toggle Button */}
                <button
                    onClick={onToggleDarkMode}
                    title={isDarkMode ? "Passer au mode clair" : "Passer au mode sombre"}
                    aria-label="Toggle Dark Mode"
                    className="hidden sm:flex w-9 h-9 items-center justify-center rounded-lg text-gray-400 dark:text-yellow-400 hover:bg-gray-100 dark:hover:bg-slate-800 transition-all duration-300"
                >
                    {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                {/* Language / Flag */}
                <button className="w-9 h-9 flex items-center justify-center hover:opacity-80 transition overflow-hidden">
                    <img src={language} alt="Language" className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
                </button>

                {/* User Info / Avatar */}
                <div 
                    className="flex items-center gap-2 pl-1 sm:pl-2 cursor-pointer group"
                    onClick={() => navigate('/profile')}
                >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden bg-slate-800 flex items-center justify-center border-2 border-transparent dark:border-[#2E3440] group-hover:ring-2 group-hover:ring-blue-500 transition-all">
                        <img
                            src={userAvatar}
                            alt="User Avatar"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <FiChevronDown className="text-gray-400 hidden lg:block group-hover:text-blue-500 transition-colors" />
                </div>
            </div>
        </nav>
    );
}

export default Navbar;