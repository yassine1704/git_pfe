import React, { useState, useEffect } from 'react';
import memberService from '../../api/memberService';

import DateRangePicker from './DateRangePicker';
import FilterDropdown from './FilterDropdown';
import PersonnelManagementPanel from './PersonnelManagementPanel';

const InternalTalentManagement = () => {
    const [showDatePicker, setShowDatePicker] = React.useState(false);
    const [showFilterDropdown, setShowFilterDropdown] = React.useState(false);
    const [showPersonnelPanel, setShowPersonnelPanel] = React.useState(false);
    const [showPanelHeader, setShowPanelHeader] = React.useState(false);
    const [activeMembersForPanel, setActiveMembersForPanel] = useState([]);

    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalMembers, setTotalMembers] = useState(0);
    const [selectedMembers, setSelectedMembers] = useState(new Set());
    const [selectedMemberObjects, setSelectedMemberObjects] = useState([]);

    // Search and Filter States
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDepts, setSelectedDepts] = useState(new Set());
    const [selectedRoles, setSelectedRoles] = useState(new Set());
    const [dateRange, setDateRange] = useState({ startDate: null, endDate: null });

    const fetchMembers = async (page, search = searchQuery, depts = selectedDepts, roles = selectedRoles, range = dateRange) => {
        setLoading(true);
        try {
            const params = {
                page,
                search: search.trim(),
                depts: Array.from(depts).join(','),
                roles: Array.from(roles).join(','),
                startDate: range.startDate,
                endDate: range.endDate
            };
            const response = await memberService.getAll(params);
            const data = response.data;
            // Handle both old array format and new paginated object format
            if (Array.isArray(data)) {
                setMembers(data);
                setTotalPages(1);
                setTotalMembers(data.length);
                setCurrentPage(1);
            } else {
                setMembers(data.members || []);
                setTotalPages(data.totalPages || 1);
                setTotalMembers(data.total || 0);
                setCurrentPage(data.page || 1);
            }
        } catch (error) {
            console.error("Error fetching members:", error);
            setMembers([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const handler = setTimeout(() => {
            fetchMembers(1, searchQuery, selectedDepts, selectedRoles, dateRange);
        }, 300); // Debounce search
        return () => clearTimeout(handler);
    }, [searchQuery, selectedDepts, selectedRoles, dateRange]);

    const goToPage = (page) => {
        if (page < 1 || page > totalPages) return;
        fetchMembers(page);
    };

    const toggleMember = (member) => {
        const id = member._id;
        const isSelected = selectedMembers.has(id);

        setSelectedMembers(prev => {
            const next = new Set(prev);
            if (isSelected) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });

        setSelectedMemberObjects(prevList => {
            if (isSelected) {
                return prevList.filter(m => m._id !== id);
            } else {
                if (prevList.some(m => m._id === id)) return prevList;
                return [...prevList, member];
            }
        });
    };

    const toggleDept = (deptName) => {
        setSelectedDepts(prev => {
            const next = new Set(prev);
            next.has(deptName) ? next.delete(deptName) : next.add(deptName);
            return next;
        });
    };

    const toggleRole = (roleName) => {
        setSelectedRoles(prev => {
            const next = new Set(prev);
            next.has(roleName) ? next.delete(roleName) : next.add(roleName);
            return next;
        });
    };

    const toggleAll = () => {
        const allMemberIds = members.map(m => m._id);
        const allSelectedInCurrentView = allMemberIds.every(id => selectedMembers.has(id));

        setSelectedMembers(prev => {
            const next = new Set(prev);
            if (allSelectedInCurrentView) {
                allMemberIds.forEach(id => next.delete(id));
            } else {
                allMemberIds.forEach(id => next.add(id));
            }
            return next;
        });

        setSelectedMemberObjects(prevList => {
            if (allSelectedInCurrentView) {
                return prevList.filter(m => !allMemberIds.includes(m._id));
            } else {
                const currentIds = new Set(prevList.map(m => m._id));
                const newMembers = members.filter(m => !currentIds.has(m._id));
                return [...prevList, ...newMembers];
            }
        });
    };

    // Build page number list: show max 7 pages around current
    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 7;
        let start = Math.max(1, currentPage - 3);
        let end = Math.min(totalPages, start + maxVisible - 1);
        if (end - start < maxVisible - 1) start = Math.max(1, end - maxVisible + 1);
        for (let i = start; i <= end; i++) pages.push(i);
        return pages;
    };

    const handleOpenPersonnelPanelForMember = (member) => {
        setActiveMembersForPanel([member]);
        setShowPanelHeader(false);
        setShowPersonnelPanel(true);
    };

    const handleOpenPersonnelPanelForSelected = () => {
        setActiveMembersForPanel(selectedMemberObjects);
        setShowPanelHeader(true);
        if (selectedMemberObjects.length > 0) {
            setShowPersonnelPanel(true);
        }
    };

    return (
        <div className="w-full flex flex-col justify-start items-start gap-4">
            {/* Header */}
            <div className="w-full pl-1 inline-flex justify-start items-center gap-2">
                <div className="flex justify-center items-center gap-2">
                    <div className="justify-center text-zinc-900 text-xl font-bold font-['Inter'] leading-7">les membres de l'équipe</div>
                    <div className="h-6 px-1.5 bg-zinc-100 rounded-xl flex justify-center items-center">
                        <div className="justify-center text-zinc-500 text-xs font-normal font-['Inter'] leading-4">{totalMembers}</div>
                    </div>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="w-full p-2.5 bg-white rounded-2xl shadow-[0px_0px_1px_0px_rgba(0,0,0,0.30)] shadow-[0px_2px_10px_0px_rgba(0,0,0,0.06)] shadow-[0px_0px_5px_0px_rgba(0,0,0,0.02)] flex flex-col justify-start items-start">
                <div className="w-full flex flex-col justify-start items-start gap-3">
                    <div className="w-full px-1 py-1.5 inline-flex justify-start items-center gap-4 flex-wrap">
                        <div className="flex justify-start items-center gap-3">
                            <div className="flex justify-start items-center gap-4">
                                <div className="min-h-8 px-3 py-1.5 bg-zinc-100 rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex justify-start items-center gap-2">
                                    <div className="w-full max-w-[200px] inline-flex flex-col justify-start items-start">
                                        <input
                                            type="text"
                                            placeholder="Search"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full bg-transparent border-none outline-none text-zinc-500 text-xs font-normal font-['Inter'] leading-4 placeholder:text-zinc-500"
                                        />
                                    </div>
                                    <div className="relative">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M7.66732 14.0002C11.1651 14.0002 14.0007 11.1646 14.0007 7.66683C14.0007 4.16903 11.1651 1.3335 7.66732 1.3335C4.16951 1.3335 1.33398 4.16903 1.33398 7.66683C1.33398 11.1646 4.16951 14.0002 7.66732 14.0002Z" stroke="#A1A1AA" strokeWidth="1.5" />
                                            <path d="M12.334 12.3335L14.6673 14.6668" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="relative">
                                    <button
                                        className="h-8 px-3 bg-zinc-100 rounded-lg flex justify-center items-center gap-3 hover:bg-zinc-200 transition-colors"
                                        onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6.33398 9.33317C6.86442 9.33317 7.37313 9.54388 7.7482 9.91896C8.12327 10.294 8.33398 10.8027 8.33398 11.3332C8.33398 11.8636 8.12327 12.3723 7.7482 12.7474C7.37313 13.1225 6.86442 13.3332 6.33398 13.3332C5.80355 13.3332 5.29484 13.1225 4.91977 12.7474C4.5447 12.3723 4.33398 11.8636 4.33398 11.3332C4.33398 10.8027 4.5447 10.294 4.91977 9.91896C5.29484 9.54388 5.80355 9.33317 6.33398 9.33317ZM9.66732 2.6665C9.40467 2.6665 9.1446 2.71824 8.90195 2.81874C8.6593 2.91925 8.43882 3.06657 8.2531 3.25229C8.06739 3.43801 7.92007 3.65849 7.81956 3.90114C7.71905 4.14379 7.66732 4.40386 7.66732 4.6665C7.66732 4.92915 7.71905 5.18922 7.81956 5.43187C7.92007 5.67452 8.06739 5.895 8.2531 6.08072C8.43882 6.26643 8.6593 6.41375 8.90195 6.51426C9.1446 6.61477 9.40467 6.6665 9.66732 6.6665C10.1978 6.6665 10.7065 6.45579 11.0815 6.08072C11.4566 5.70565 11.6673 5.19694 11.6673 4.6665C11.6673 4.13607 11.4566 3.62736 11.0815 3.25229C10.7065 2.87722 10.1978 2.6665 9.66732 2.6665Z" stroke="#A1A1AA" strokeWidth="1.5" />
                                            <path d="M10.0007 11.3058H14.6673M6.00065 4.63916H1.33398M1.33398 11.3058H2.66732M14.6673 4.63916H13.334" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" />
                                        </svg>
                                        <div className="justify-center text-zinc-800 text-xs font-normal font-['Inter'] leading-4">Filter</div>
                                    </button>
                                    {showFilterDropdown && (
                                        <FilterDropdown
                                            selectedDepts={selectedDepts}
                                            toggleDept={toggleDept}
                                            selectedRoles={selectedRoles}
                                            toggleRole={toggleRole}
                                        />
                                    )}
                                </div>
                                <div className="relative flex items-center gap-1">
                                    <button
                                        className={`h-8 px-3 rounded-lg flex justify-center items-center gap-2 transition-colors ${dateRange.startDate ? 'bg-blue-100 text-[#167ABC]' : 'bg-zinc-100 hover:bg-zinc-200'}`}
                                        onClick={() => setShowDatePicker(!showDatePicker)}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M11.334 9.33317C11.7022 9.33317 12.0007 9.03469 12.0007 8.6665C12.0007 8.29831 11.7022 7.99984 11.334 7.99984C10.9658 7.99984 10.6673 8.29831 10.6673 8.6665C10.6673 9.03469 10.9658 9.33317 11.334 9.33317Z" fill={dateRange.startDate ? '#167ABC' : '#A1A1AA'} />
                                            <path d="M11.334 11.9998C11.7022 11.9998 12.0007 11.7014 12.0007 11.3332C12.0007 10.965 11.7022 10.6665 11.334 10.6665C10.9658 10.6665 10.6673 10.965 10.6673 11.3332C10.6673 11.7014 10.9658 11.9998 11.334 11.9998Z" fill={dateRange.startDate ? '#167ABC' : '#A1A1AA'} />
                                            <path d="M8.66732 8.6665C8.66732 9.03469 8.36884 9.33317 8.00065 9.33317C7.63246 9.33317 7.33399 9.03469 7.33399 8.6665C7.33399 8.29831 7.63246 7.99984 8.00065 7.99984C8.36884 7.99984 8.66732 8.29831 8.66732 8.6665Z" fill={dateRange.startDate ? '#167ABC' : '#A1A1AA'} />
                                            <path d="M8.66732 11.3332C8.66732 11.7014 8.36884 11.9998 8.00065 11.9998C7.63246 11.9998 7.33399 11.7014 7.33399 11.3332C7.33399 10.965 7.63246 10.6665 8.00065 10.6665C8.36884 10.6665 8.66732 10.965 8.66732 11.3332Z" fill={dateRange.startDate ? '#167ABC' : '#A1A1AA'} />
                                            <path d="M4.66732 9.33317C5.03551 9.33317 5.33399 9.03469 5.33399 8.6665C5.33399 8.29831 5.03551 7.99984 4.66732 7.99984C4.29913 7.99984 4.00065 8.29831 4.00065 8.6665C4.00065 9.03469 4.29913 9.33317 4.66732 9.33317Z" fill={dateRange.startDate ? '#167ABC' : '#A1A1AA'} />
                                            <path d="M4.66732 11.9998C5.03551 11.9998 5.33399 11.7014 5.33399 11.3332C5.33399 10.965 5.03551 10.6665 4.66732 10.6665C4.29913 10.6665 4.00065 10.965 4.00065 11.3332C4.00065 11.7014 4.29913 11.9998 4.66732 11.9998Z" fill={dateRange.startDate ? '#167ABC' : '#A1A1AA'} />
                                            <path fillRule="evenodd" clipRule="evenodd" d="M4.66732 1.1665C4.94346 1.1665 5.16732 1.39036 5.16732 1.6665V2.17498C5.60865 2.1665 6.09487 2.1665 6.62962 2.1665H9.3716C9.90636 2.1665 10.3927 2.1665 10.834 2.17498V1.6665C10.834 1.39036 11.0578 1.1665 11.334 1.1665C11.6101 1.1665 11.834 1.39036 11.834 1.6665V2.2179C12.0073 2.23111 12.1714 2.24772 12.3267 2.26859C13.1083 2.37368 13.7409 2.59509 14.2398 3.094C14.7387 3.59291 14.9601 4.22554 15.0652 5.00716C15.1673 5.76663 15.1673 6.73704 15.1673 7.9622V9.37078C15.1673 10.5959 15.1673 11.5664 15.0652 12.3259C14.9601 13.1075 14.7387 13.7401 14.2398 14.239C13.7409 14.7379 13.1083 14.9593 12.3267 15.0644C11.5672 15.1665 10.5968 15.1665 9.37162 15.1665H6.62971C5.40455 15.1665 4.43411 15.1665 3.67464 15.0644C2.89302 14.9593 2.26039 14.7379 1.76148 14.239C1.26257 13.7401 1.04116 13.1075 0.936074 12.3259C0.833966 11.5664 0.833974 10.596 0.833985 9.37078V7.96223C0.833974 6.73705 0.833966 5.76663 0.936074 5.00716C1.04116 4.22554 1.26257 3.59291 1.76148 3.094C2.26039 2.59509 2.89302 2.37368 3.67464 2.26859C3.82992 2.24772 3.99402 2.23111 4.16732 2.2179V1.6665C4.16732 1.39036 4.39118 1.1665 4.66732 1.1665Z" fill={dateRange.startDate ? '#167ABC' : '#A1A1AA'} />
                                        </svg>
                                        {dateRange.startDate && (
                                            <span className="text-xs font-medium text-[#167ABC]">
                                                {new Date(dateRange.startDate + 'T00:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                                                {dateRange.endDate && ` â€“ ${new Date(dateRange.endDate + 'T00:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}`}
                                            </span>
                                        )}
                                    </button>
                                    {dateRange.startDate && (
                                        <button
                                            onClick={() => setDateRange({ startDate: null, endDate: null })}
                                            className="h-5 w-5 flex items-center justify-center rounded-full hover:bg-zinc-200 text-zinc-500 hover:text-zinc-800 transition-colors"
                                            title="Effacer le filtre de date"
                                        >
                                            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                            </svg>
                                        </button>
                                    )}
                                    {showDatePicker && (
                                        <DateRangePicker
                                            currentRange={dateRange}
                                            onUpdate={(range) => {
                                                setDateRange(range);
                                                setShowDatePicker(false);
                                            }}
                                            onClose={() => setShowDatePicker(false)}
                                        />
                                    )}
                                </div>
                            </div>
                            <div className="w-5 h-0 origin-top-left rotate-90 border-[0.5px] border-zinc-200 hidden sm:block"></div>
                            <div className="h-8 px-3 bg-zinc-50 rounded-lg flex justify-center items-center gap-3">
                                <span className="text-zinc-800 text-xs font-normal">{selectedMembers.size} Selected</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Table Header */}
                <div className="w-full mt-3.5 hidden md:flex justify-start items-center bg-zinc-100 rounded-lg overflow-hidden">
                    <div className="w-12 px-1 flex justify-center items-center">
                        <div className="p-1 cursor-pointer" onClick={toggleAll}>
                            {members.length > 0 && members.every(m => selectedMembers.has(m._id)) ? (
                                <div data-svg-wrapper data-state="selected">
                                    <svg width="24" height="24" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="9" y="9" width="18" height="18" rx="6.2" fill="#167ABC" stroke="#167ABC" strokeWidth="2" />
                                        <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                    </svg>
                                </div>
                            ) : (
                                <div data-svg-wrapper data-state="unselected">
                                    <svg width="24" height="24" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect x="9" y="9" width="18" height="18" rx="6.2" fill="white" stroke="#D4D4D8" strokeWidth="2" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="flex-[4] p-3 flex justify-between items-center">
                        <span className="text-zinc-500 text-xs font-semibold font-['Inter'] leading-4">Membre</span>
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3 4.5L6 7.5L9 4.5" stroke="#A1A1AA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <div className="flex-[2] p-3 flex justify-start items-center">
                        <span className="text-zinc-500 text-xs font-semibold font-['Inter'] leading-4">Département</span>
                    </div>
                    <div className="flex-[2] p-3 flex justify-start items-center">
                        <span className="text-zinc-500 text-xs font-semibold font-['Inter'] leading-4">Date de début</span>
                    </div>
                    <div className="flex-[1] p-3 flex justify-start items-center">
                        <span className="text-zinc-500 text-xs font-semibold font-['Inter'] leading-4">Niveau</span>
                    </div>
                    <div className="flex-[2.5] p-3 flex justify-center items-center">
                        <span className="text-zinc-500 text-xs font-semibold font-['Inter'] leading-4 text-center">Actions</span>
                    </div>
                </div>

                {/* Member List */}
                <div className="self-stretch pt-1 flex flex-col justify-center items-start">
                    {loading ? (
                        <div className="w-full py-8 flex justify-center items-center">
                            <div className="text-zinc-400 text-sm font-['Inter']">Chargement...</div>
                        </div>
                    ) : members.map((member, index) => (
                        <div key={member._id || `member-${index}`} className={`self-stretch inline-flex justify-start items-center border-b border-zinc-100 transition-colors py-1 ${selectedMembers.has(member._id) ? 'bg-blue-50' : 'hover:bg-zinc-50'}`}>
                            {/* Checkbox */}
                            <div className="w-12 px-1 flex justify-center items-center">
                                <div className="p-1 cursor-pointer" onClick={() => toggleMember(member)}>
                                    {selectedMembers.has(member._id) ? (
                                        <div data-svg-wrapper data-state="selected">
                                            <svg width="24" height="24" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect x="9" y="9" width="18" height="18" rx="6.2" fill="#167ABC" stroke="#167ABC" strokeWidth="2" />
                                                <path d="M13 18.335L16.9986 21.67L22.33 15" stroke="white" strokeWidth="2" strokeLinecap="round" />
                                            </svg>
                                        </div>
                                    ) : (
                                        <div data-svg-wrapper data-state="unselected">
                                            <svg width="24" height="24" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect x="9" y="9" width="18" height="18" rx="6.2" fill="white" stroke="#D4D4D8" strokeWidth="2" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Member Name & Role */}
                            <div className="flex-1 md:flex-[4] pl-3 py-2 flex flex-col justify-start items-start min-w-0">
                                <div className="w-full rounded-lg inline-flex justify-start items-center gap-2 overflow-hidden">
                                    <img
                                        className="w-[38px] h-[38px] rounded-[19px] shrink-0 object-cover"
                                        src={member.avatar || `https://i.pravatar.cc/150?u=${member._id || index}`}
                                        alt={member.name}
                                        onError={(e) => { e.target.onerror = null; e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name || 'M')}&background=EBF4FF&color=167ABC`; }}
                                    />
                                    <div className="flex-1 min-w-0 flex flex-col justify-start items-start">
                                        <div className="w-full text-zinc-900 text-sm font-semibold font-['Inter'] leading-5 truncate">{member.name}</div>
                                        <div className="w-full text-zinc-400 text-[10px] font-normal font-['Inter'] leading-4 truncate">{member.role}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Department */}
                            <div className="hidden md:flex md:flex-[2] px-3 py-3 flex flex-col justify-start items-start overflow-hidden">
                                <div className="w-full text-zinc-900 text-sm font-normal font-['Inter'] leading-5 truncate">{member.dept}</div>
                            </div>

                            {/* Date */}
                            <div className="hidden md:flex md:flex-[2] px-3 py-3 flex flex-col justify-start items-start overflow-hidden">
                                <div className="inline-flex justify-start items-center gap-1.5 whitespace-nowrap">
                                    <svg className="shrink-0" width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1.16602 7.00016C1.16602 4.80041 1.16602 3.70025 1.84968 3.01716C2.53277 2.3335 3.63293 2.3335 5.83268 2.3335H8.16602C10.3658 2.3335 11.4659 2.3335 12.149 3.01716C12.8327 3.70025 12.8327 4.80041 12.8327 7.00016V8.16683C12.8327 10.3666 12.8327 11.4667 12.149 12.1498C11.4659 12.8335 10.3658 12.8335 8.16602 12.8335H5.83268C3.63293 12.8335 2.53277 12.8335 1.84968 12.1498C1.16602 11.4667 1.16602 10.3666 1.16602 8.16683V7.00016Z" stroke="#D4D4D8" />
                                        <path d="M4.08203 2.3335V1.4585M9.91536 2.3335V1.4585M1.45703 5.25016H12.5404" stroke="#D4D4D8" strokeLinecap="round" />
                                    </svg>
                                    <div className="text-zinc-900 text-xs xl:text-sm font-normal font-['Inter'] leading-5">
                                        {new Date(member.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: '2-digit' })}
                                    </div>
                                </div>
                            </div>

                            {/* Level */}
                            <div className="hidden md:flex md:flex-[1] px-3 py-3 flex flex-col justify-start items-start overflow-hidden">
                                <div className="w-full inline-flex justify-start items-center gap-1.5">
                                    <div className="flex-1 h-1.5 bg-zinc-200 rounded-full overflow-hidden">
                                        <div className="h-full bg-[#167ABC] rounded-full" style={{ width: `${(parseInt(member.level?.replace('Lvl ', '') || 1) / 5) * 100}%` }}></div>
                                    </div>
                                    <div className="text-zinc-900 text-xs font-medium font-['Inter'] whitespace-nowrap">{member.level}</div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex-[1.5] md:flex-[2.5] px-2 py-3 flex justify-center items-center shrink-0">
                                <button onClick={() => handleOpenPersonnelPanelForMember(member)} className="px-2 py-1.5 bg-[#EBF5FF] rounded-lg flex justify-center items-center gap-1.5 hover:bg-blue-100 transition-colors border border-blue-100 min-w-max">
                                    <span className="text-[#167ABC] text-[10px] xl:text-[11px] font-semibold font-['Inter'] whitespace-nowrap">Gestion du personnel</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="self-stretch px-2.5 pt-6 pb-2.5 inline-flex justify-between items-center overflow-hidden">
                    {/* Page Numbers */}
                    <div className="relative bg-white/0 rounded-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex justify-start items-center">
                        {/* Left Arrow */}
                        <button
                            className="size-9 min-w-9 p-2.5 bg-zinc-100 rounded-tl-xl rounded-bl-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex justify-center items-center overflow-hidden hover:bg-zinc-200 transition-colors disabled:opacity-40"
                            onClick={() => goToPage(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9.04232 11.0832L4.95898 6.99984L9.04232 2.9165" stroke={currentPage === 1 ? '#E4E4E7' : '#71717A'} strokeWidth="0.875" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>

                        {/* Page Buttons */}
                        {getPageNumbers().map((page) => (
                            <button
                                key={page}
                                onClick={() => goToPage(page)}
                                className={`size-9 min-w-9 px-3.5 py-2 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex justify-center items-center overflow-hidden transition-colors ${page === currentPage ? 'bg-[#167ABC]' : 'bg-zinc-100 hover:bg-zinc-200'}`}
                                style={page === currentPage ? { borderRadius: '12px' } : {}}
                            >
                                <span className={`text-sm font-normal font-['Inter'] leading-5 ${page === currentPage ? 'text-white' : 'text-zinc-900'}`}>{page}</span>
                            </button>
                        ))}

                        {/* Right Arrow */}
                        <button
                            className="size-9 min-w-9 p-2.5 bg-zinc-100 rounded-tr-xl rounded-br-xl shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] flex justify-center items-center overflow-hidden hover:bg-zinc-200 transition-colors disabled:opacity-40"
                            onClick={() => goToPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.95768 2.91683L9.04102 7.00016L4.95768 11.0835" stroke={currentPage === totalPages ? '#E4E4E7' : '#71717A'} strokeWidth="0.875" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>

                    {/* Selection Info & Previous/Next */}
                    <div className="flex justify-end items-center gap-6">
                        <div className="text-zinc-400 text-sm font-normal font-['Inter'] leading-5">
                            {selectedMembers.size} of {totalMembers} selected
                        </div>
                        <div className="flex justify-start items-center gap-2.5">
                            <button
                                className="h-8 px-3 bg-zinc-100 rounded-lg flex justify-center items-center gap-3 hover:bg-zinc-200 transition-colors disabled:opacity-40"
                                onClick={() => goToPage(currentPage - 1)}
                                disabled={currentPage === 1}
                            >
                                <span className="text-zinc-900 text-sm font-medium font-['Inter'] leading-5">Previous</span>
                            </button>
                            <button
                                className="w-20 h-8 px-3 bg-zinc-100 rounded-lg flex justify-center items-center gap-3 hover:bg-zinc-200 transition-colors disabled:opacity-40"
                                onClick={() => goToPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                            >
                                <span className="text-zinc-900 text-sm font-medium font-['Inter'] leading-5">Next</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="self-stretch flex flex-row items-center gap-2.5">
                <button className="flex-1 px-6 py-3.5 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#167ABC] flex justify-center items-center gap-2 hover:bg-blue-50 transition-colors"
                    onClick={() => setSelectedMembers(new Set())}>
                    <span className="text-[#167ABC] text-base font-semibold font-['Inter'] leading-6">Annuler</span>
                </button>
                <button
                    className="flex-1 px-6 py-3.5 bg-[#167ABC] rounded-2xl flex justify-center items-center gap-2 hover:bg-blue-700 transition-colors"
                    onClick={handleOpenPersonnelPanelForSelected}>
                    <span className="text-white text-base font-semibold font-['Inter'] leading-6">Confirmer</span>
                </button>
            </div>

            {/* Personnel Management Panel */}
            <PersonnelManagementPanel
                isOpen={showPersonnelPanel}
                onClose={() => setShowPersonnelPanel(false)}
                onConfirm={() => {
                    setSelectedMembers(prev => {
                        const next = new Set(prev);
                        activeMembersForPanel.forEach(m => next.add(m._id));
                        return next;
                    });
                    setSelectedMemberObjects(prevList => {
                        const currentIds = new Set(prevList.map(m => m._id));
                        const newMembers = activeMembersForPanel.filter(m => !currentIds.has(m._id));
                        return [...prevList, ...newMembers];
                    });
                    setShowPersonnelPanel(false);
                }}
                members={activeMembersForPanel}
                showHeader={showPanelHeader}
            />
        </div>
    );
};

export default InternalTalentManagement;
