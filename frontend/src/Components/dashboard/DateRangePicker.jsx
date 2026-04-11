import React, { useState, useEffect, useRef } from 'react';

const MONTHS_FR = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];
const DAYS_FR = ['Lu','Ma','Me','Je','Ve','Sa','Di'];

const DateRangePicker = ({ currentRange, onUpdate, onClose }) => {
    const [selectedStart, setSelectedStart] = useState(currentRange?.startDate || null);
    const [selectedEnd, setSelectedEnd] = useState(currentRange?.endDate || null);
    const [viewDate, setViewDate] = useState(new Date(currentRange?.startDate || new Date()));
    const [position, setPosition] = useState({ x: window.innerWidth / 2 - 340, y: 80 });
    // 'calendar' | 'month-picker' | 'year-picker'
    const [pickerMode, setPickerMode] = useState('calendar');
    const [yearRangeStart, setYearRangeStart] = useState(Math.floor(viewDate.getFullYear() / 12) * 12);

    // Cancel: discard any unsaved picks, restore confirmed range, close
    const handleCancel = () => {
        setSelectedStart(currentRange?.startDate || null);
        setSelectedEnd(currentRange?.endDate || null);
        onClose();
    };


    const handleDateClick = (dateStr) => {
        if (!selectedStart || (selectedStart && selectedEnd)) {
            setSelectedStart(dateStr);
            setSelectedEnd(null);
        } else if (selectedStart && !selectedEnd) {
            if (dateStr < selectedStart) {
                setSelectedEnd(selectedStart);
                setSelectedStart(dateStr);
            } else {
                setSelectedEnd(dateStr);
            }
        }
    };

    const handleUpdate = () => {
        onUpdate({ startDate: selectedStart, endDate: selectedEnd });
    };

    const goToToday = () => {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        setSelectedStart(todayStr);
        setSelectedEnd(null);
        setViewDate(today);
        setPickerMode('calendar');
    };

    const isDateSelected = (dateStr) => dateStr === selectedStart || dateStr === selectedEnd;
    const isDateInRange = (dateStr) => selectedStart && selectedEnd && dateStr > selectedStart && dateStr < selectedEnd;

    const getDaysInMonth = (month, year) => {
        const date = new Date(year, month, 1);
        const days = [];
        // Monday-based: 0=Mon…6=Sun, getDay() → 0=Sun,1=Mon,...,6=Sat
        let firstDayOfWeek = date.getDay(); // 0=Sun
        const offset = (firstDayOfWeek + 6) % 7; // convert to Mon-based
        for (let i = 0; i < offset; i++) days.push(null);
        const lastDay = new Date(year, month + 1, 0).getDate();
        for (let i = 1; i <= lastDay; i++) days.push(i);
        return days;
    };

    const renderMonth = (monthOffset) => {
        const date = new Date(viewDate.getFullYear(), viewDate.getMonth() + monthOffset, 1);
        const month = date.getMonth();
        const year = date.getFullYear();
        const days = getDaysInMonth(month, year);
        const today = new Date().toISOString().split('T')[0];

        return (
            <div className="flex flex-col gap-3">
                {/* Month/Year Header — clickable */}
                <div className="flex justify-between items-center px-1">
                    {monthOffset === 0 && (
                        <button
                            onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}
                            className="p-1.5 hover:bg-zinc-100 rounded-full transition-colors"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </button>
                    )}
                    <button
                        className="flex-1 text-center font-semibold text-sm text-zinc-800 hover:text-[#126296] hover:bg-blue-50 rounded-lg px-2 py-1 transition-colors capitalize"
                        onClick={() => setPickerMode(pickerMode === 'calendar' ? 'month-picker' : 'calendar')}
                    >
                        {MONTHS_FR[month]} {year}
                    </button>
                    {monthOffset === 1 && (
                        <button
                            onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}
                            className="p-1.5 hover:bg-zinc-100 rounded-full transition-colors"
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </button>
                    )}
                </div>

                {/* Day headers */}
                <div className="grid grid-cols-7 gap-0.5 w-64">
                    {DAYS_FR.map(d => (
                        <div key={d} className="text-center text-xs font-semibold text-zinc-400 pb-1">{d}</div>
                    ))}
                    {days.map((day, i) => {
                        if (day === null) return <div key={`empty-${i}`} className="h-8 w-8" />;
                        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                        const selected = isDateSelected(dateStr);
                        const inRange = isDateInRange(dateStr);
                        const isToday = dateStr === today;
                        return (
                            <div
                                key={dateStr}
                                onClick={() => handleDateClick(dateStr)}
                                className={`h-8 w-8 flex items-center justify-center text-sm rounded-full cursor-pointer transition-colors
                                    ${selected ? 'bg-[#126296] text-white font-semibold shadow-sm' : ''}
                                    ${inRange && !selected ? 'bg-[#CDE3F2] text-[#126296] rounded-none' : ''}
                                    ${!selected && !inRange ? 'hover:bg-zinc-100 text-zinc-800' : ''}
                                    ${isToday && !selected ? 'ring-2 ring-[#126296] ring-offset-1' : ''}
                                `}
                            >
                                {day}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    // Month picker overlay
    const renderMonthPicker = () => (
        <div className="flex flex-col gap-3 p-2">
            <div className="flex justify-between items-center px-1 mb-1">
                <button
                    onClick={() => setViewDate(new Date(viewDate.getFullYear() - 1, viewDate.getMonth(), 1))}
                    className="p-1.5 hover:bg-zinc-100 rounded-full"
                >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button
                    className="font-semibold text-sm text-[#126296] hover:bg-blue-50 rounded-lg px-3 py-1 transition-colors"
                    onClick={() => setPickerMode('year-picker')}
                >
                    {viewDate.getFullYear()}
                </button>
                <button
                    onClick={() => setViewDate(new Date(viewDate.getFullYear() + 1, viewDate.getMonth(), 1))}
                    className="p-1.5 hover:bg-zinc-100 rounded-full"
                >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
            </div>
            <div className="grid grid-cols-3 gap-2 w-full px-2">
                {MONTHS_FR.map((m, idx) => (
                    <button
                        key={m}
                        onClick={() => { setViewDate(new Date(viewDate.getFullYear(), idx, 1)); setPickerMode('calendar'); }}
                        className={`py-2 text-xs font-medium rounded-lg transition-colors
                            ${viewDate.getMonth() === idx ? 'bg-[#126296] text-white' : 'hover:bg-blue-50 text-zinc-700'}`}
                    >
                        {m.slice(0, 3)}
                    </button>
                ))}
            </div>
        </div>
    );

    // Year picker overlay
    const renderYearPicker = () => {
        const years = Array.from({ length: 12 }, (_, i) => yearRangeStart + i);
        return (
            <div className="flex flex-col gap-3 p-2">
                <div className="flex justify-between items-center px-1 mb-1">
                    <button onClick={() => setYearRangeStart(y => y - 12)} className="p-1.5 hover:bg-zinc-100 rounded-full">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M10 12L6 8L10 4" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                    <span className="text-sm font-semibold text-zinc-700">{yearRangeStart} – {yearRangeStart + 11}</span>
                    <button onClick={() => setYearRangeStart(y => y + 12)} className="p-1.5 hover:bg-zinc-100 rounded-full">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 4L10 8L6 12" stroke="#71717A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </button>
                </div>
                <div className="grid grid-cols-3 gap-2 w-full px-2">
                    {years.map(y => (
                        <button
                            key={y}
                            onClick={() => { setViewDate(new Date(y, viewDate.getMonth(), 1)); setPickerMode('month-picker'); }}
                            className={`py-2 text-xs font-medium rounded-lg transition-colors
                                ${viewDate.getFullYear() === y ? 'bg-[#126296] text-white' : 'hover:bg-blue-50 text-zinc-700'}`}
                        >
                            {y}
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    // Dragging
    const isDragging = useRef(false);
    const dragOffset = useRef({ x: 0, y: 0 });
    const pickerRef = useRef(null);

    const handleMouseDown = (e) => {
        if (e.target.closest('button') || e.target.closest('.grid')) return;
        isDragging.current = true;
        const rect = pickerRef.current.getBoundingClientRect();
        dragOffset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (isDragging.current) {
                setPosition({ x: e.clientX - dragOffset.current.x, y: e.clientY - dragOffset.current.y });
            }
        };
        const handleMouseUp = () => { isDragging.current = false; };
        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, []);

    return (
        <div
            ref={pickerRef}
            className="fixed z-[9999] flex flex-col justify-start items-start"
            style={{ left: `${position.x}px`, top: `${position.y}px` }}
        >
            <div className="bg-white rounded-xl shadow-2xl flex flex-col justify-start items-start overflow-hidden border border-zinc-200 min-w-[620px]">
                {/* Drag handle */}
                <div
                    className="w-full h-8 bg-zinc-50 cursor-move border-b border-zinc-200 flex items-center px-4 gap-2"
                    onMouseDown={handleMouseDown}
                >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="4" cy="4" r="1.5" fill="#A1A1AA"/>
                        <circle cx="4" cy="10" r="1.5" fill="#A1A1AA"/>
                        <circle cx="10" cy="4" r="1.5" fill="#A1A1AA"/>
                        <circle cx="10" cy="10" r="1.5" fill="#A1A1AA"/>
                    </svg>
                    <span className="text-zinc-400 text-[10px]">Déplacer</span>
                </div>

                <div className="inline-flex justify-center items-start">
                    {/* Sidebar Presets */}
                    <div className="w-44 p-4 bg-zinc-50 border-r border-zinc-200 flex flex-col gap-1 self-stretch">
                        <div className="text-zinc-600 text-xs font-bold uppercase tracking-wide mb-2">Raccourcis</div>
                        {[
                            { label: 'Aujourd\'hui', fn: () => goToToday() },
                            { label: '7 derniers jours', fn: () => {
                                const now = new Date();
                                const start = new Date(now); start.setDate(now.getDate() - 7);
                                setSelectedStart(start.toISOString().split('T')[0]);
                                setSelectedEnd(now.toISOString().split('T')[0]);
                                setViewDate(start); setPickerMode('calendar');
                            }},
                            { label: '30 derniers jours', fn: () => {
                                const now = new Date();
                                const start = new Date(now); start.setDate(now.getDate() - 30);
                                setSelectedStart(start.toISOString().split('T')[0]);
                                setSelectedEnd(now.toISOString().split('T')[0]);
                                setViewDate(start); setPickerMode('calendar');
                            }},
                            { label: 'Ce mois', fn: () => {
                                const now = new Date();
                                const first = new Date(now.getFullYear(), now.getMonth(), 1);
                                const last = new Date(now.getFullYear(), now.getMonth() + 1, 0);
                                setSelectedStart(first.toISOString().split('T')[0]);
                                setSelectedEnd(last.toISOString().split('T')[0]);
                                setViewDate(first); setPickerMode('calendar');
                            }},
                            { label: 'Cette année', fn: () => {
                                const y = new Date().getFullYear();
                                setSelectedStart(`${y}-01-01`);
                                setSelectedEnd(`${y}-12-31`);
                                setViewDate(new Date(y, 0, 1)); setPickerMode('calendar');
                            }},
                            { label: 'Personnalisé', fn: () => setPickerMode('calendar') },
                        ].map(({ label, fn }) => (
                            <button
                                key={label}
                                onClick={fn}
                                className="w-full text-left px-3 py-2 rounded-lg hover:bg-blue-50 hover:text-[#126296] text-sm text-zinc-700 transition-colors"
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* Main calendar area */}
                    <div className="flex-1 p-5">
                        {pickerMode === 'calendar' && (
                            <div className="flex gap-8">
                                {renderMonth(0)}
                                {renderMonth(1)}
                            </div>
                        )}
                        {pickerMode === 'month-picker' && renderMonthPicker()}
                        {pickerMode === 'year-picker' && renderYearPicker()}

                        {/* Footer */}
                        <div className="flex justify-between items-center border-t border-zinc-100 pt-4 mt-5">
                            <div className="flex items-center gap-2 text-sm">
                                <span className="bg-zinc-100 px-3 py-1.5 rounded-lg font-medium text-zinc-700">
                                    {selectedStart
                                        ? new Date(selectedStart + 'T00:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
                                        : 'Début'}
                                </span>
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                <span className="bg-zinc-100 px-3 py-1.5 rounded-lg font-medium text-zinc-700">
                                    {selectedEnd
                                        ? new Date(selectedEnd + 'T00:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
                                        : 'Fin'}
                                </span>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={handleCancel} className="px-4 py-2 border border-zinc-200 rounded-lg text-sm font-medium text-zinc-600 hover:bg-zinc-50 transition-colors">
                                    Annuler
                                </button>
                                <button
                                    onClick={handleUpdate}
                                    disabled={!selectedStart}
                                    className="px-4 py-2 bg-[#126296] text-white rounded-lg text-sm font-medium hover:bg-[#0e4e78] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                                >
                                    Appliquer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DateRangePicker;
