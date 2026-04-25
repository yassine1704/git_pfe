import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Logo from '../assets/images/logo.png';

// ICONS
import Chart from '../assets/icons/chart.png';
import Settings from '../assets/icons/settings.png';
import Widget from '../assets/icons/Widget.png';
import Dollar from '../assets/icons/Dollar.png';
import Graph from '../assets/icons/GraphUp.png';
import Gamepad from '../assets/icons/gamepad.png';
import CalculatorIcon from '../assets/icons/Calculator Minimalistic.png';
import Chat from '../assets/icons/ChatDots.png';
import Logout from '../assets/icons/logout.png';
import ToggleArrow from '../assets/icons/DoubleAltArrowRight.png';
import ArrowDown from '../assets/icons/arrow-down.png';
import Bill from '../assets/icons/Bill.png';
import Tuning from '../assets/icons/solar_tuning-2-linear.png';

import {
  ProductionIcon,
  RHIcon,
  QualiteIcon,
  RDIcon,
  LogistiqueIcon,
  AchatIcon,
  ComptabiliteIcon,
  MarketingIcon,
  DirectionCommercialeIcon,
  BourseIcon,
  BankIcon
} from './ModuleIcons';

function Sidebar({ isMobileOpen, setIsMobileOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user') || sessionStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isExpanded, setIsExpanded] = useState(() => {
    const saved = localStorage.getItem('sidebar-expanded');
    return saved === null ? true : JSON.parse(saved);
  });

  const [openMenus, setOpenMenus] = useState({});

  useEffect(() => {
    localStorage.setItem('sidebar-expanded', JSON.stringify(isExpanded));
  }, [isExpanded]);

  const toggleMenu = (name) => {
    if (!isExpanded) setIsExpanded(true);
    setOpenMenus(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const joueurItems = [
    { name: 'Dashboard', icon: Widget, path: '/Dashboards' },
    {
      name: 'Gestion de projet',
      icon: Settings,
      isSubmenu: true,
      children: [
        { name: 'Production', icon: ProductionIcon, path: '/ProductionDecision' },
        { name: 'RH', icon: RHIcon, path: '/PageRH' },
        { name: 'Qualité', icon: QualiteIcon, path: '/qualite' },
        { name: 'R&D', icon: RDIcon, path: '/rnd' },
        { name: 'Logistique', icon: LogistiqueIcon, path: '/logistique' },
        { name: 'Achat', icon: AchatIcon, path: '/achat' },
        { name: 'Comptabilité', icon: ComptabiliteIcon, path: '/Comptabilite' },
        { name: 'Marketing', icon: MarketingIcon, path: '/marketing' },
        { name: 'Direction commerciale', icon: DirectionCommercialeIcon, path: '/DirectionCommerciale' },
      ]
    },
    { name: 'Sales', icon: Dollar, path: '/BilanFinancier' },
    { name: 'Bank', icon: BankIcon, path: '/Banque' },
    { name: 'Bourse', icon: Graph, path: '/Bourse' },
    { name: 'Jeux', icon: Gamepad, path: '/ListGames' },
    { name: 'Calculatrice', icon: CalculatorIcon, path: '/Calculator' },
    { name: 'Chat', icon: Chat, path: '/chat' },
  ];

  const superAdminItems = [
    { name: 'Dashboard', icon: Widget, path: '/Dashboard-super-admin' },
    { name: 'Gérer utilisateurs', icon: Bill, path: '/super-admin/users' },
    { name: 'Ajouter article', icon: Widget, path: '/add-article' },
    { name: 'Liste articles', icon: Widget, path: '/list-article' },
    { name: 'Événements', icon: Widget, path: '/List-Evenement' },
  ];

  const adminItems = [
    { name: 'Dashboard', icon: Widget, path: '/Dashboard-super-admin' },
    { name: 'Marketing', icon: MarketingIcon, path: '/marketing' },
    { name: 'Ajouter article', icon: Widget, path: '/add-article' },
    { name: 'Liste articles', icon: Widget, path: '/list-article' },
    { name: 'Événements', icon: Widget, path: '/List-Evenement' },
  ];

  const menuItems =
    user?.role === 'super admin'
      ? superAdminItems
      : user?.role === 'admin'
        ? adminItems
        : joueurItems;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col transition-all duration-300
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'} 
        lg:translate-x-0
        ${isExpanded ? 'w-64' : 'w-20'}
        shadow-lg min-h-screen
        bg-gradient-to-b from-[#F4F4F5] via-[#9FC9E4] to-[#C9DFED]
        dark:from-[#1A1D23] dark:via-[#21252D] dark:to-[#1A1D23] transition-colors duration-500 dark:border-r dark:border-[#2E3440]`}
      >
        {/* HEADER */}
        <div className="flex items-center gap-3 px-5 py-5 relative">
          <img
            src={Logo}
            alt="Logo"
            className="w-10 h-10 rounded-full object-cover flex-shrink-0"
          />

          {isExpanded && (
            <h1 className="text-base font-bold text-black dark:text-white whitespace-nowrap transition-colors">
              Business Land
            </h1>
          )}

          {/* DESKTOP TOGGLE */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 bg-blue-600 p-1.5 rounded-full shadow-lg z-50"
          >
            <img
              src={ToggleArrow}
              alt="Toggle"
              className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : 'rotate-0'}`}
            />
          </button>
        </div>

        {/* MENU */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const isOpen = openMenus[item.name];

            if (item.isSubmenu) {
              return (
                <div key={item.name} className="space-y-1">
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={`w-full flex items-center gap-3 py-3 rounded-lg transition
                      ${isExpanded ? 'px-3' : 'justify-center px-2'}
                      ${isOpen ? 'bg-[#F3F0DF] dark:bg-[#272B35] text-[#746D38] dark:text-[#E2E8F0]' : 'hover:bg-white/30 dark:hover:bg-[#272B35]/60 text-black dark:text-[#8B95A5] dark:hover:text-[#C4CDD8]'}`}
                  >
                    <img
                      src={item.icon}
                      alt={item.name}
                      className={`w-5 h-5 flex-shrink-0 transition ${isOpen ? '' : 'brightness-0 opacity-70 dark:opacity-50 dark:invert'}`}
                    />
                    {isExpanded && (
                      <>
                        <span className={`text-sm flex-1 text-left ${isOpen ? 'font-medium' : 'font-normal'}`}>
                          {item.name}
                        </span>
                        <img
                          src={ArrowDown}
                          alt="arrow"
                          className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : 'dark:invert'}`}
                        />
                      </>
                    )}
                  </button>
                  {isExpanded && isOpen && (
                    <div className="pl-6 pr-2 space-y-1">
                      {item.children.map(child => {
                        const isChildActive = location.pathname === child.path;
                        return (
                          <button
                            key={child.name}
                            onClick={() => {
                              navigate(child.path);
                              setIsMobileOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 py-2.5 px-4 rounded-xl text-xs transition
                              ${isChildActive ? 'bg-white/50 dark:bg-[#272B35] font-semibold text-[#1E5C8F] dark:text-[#60A5FA]' : 'hover:bg-white/20 dark:hover:bg-[#272B35]/60 text-gray-700 dark:text-[#5A6478] dark:hover:text-[#8B95A5]'}`}
                          >
                            {typeof child.icon === 'string' ? (
                              <img
                                src={child.icon}
                                alt={child.name}
                                className="w-4 h-4 flex-shrink-0"
                                style={{
                                  filter: 'brightness(0) saturate(100%) invert(27%) sepia(91%) saturate(1452%) hue-rotate(190deg) brightness(95%) contrast(93%)'
                                }}
                              />
                            ) : (
                              <child.icon
                                className="w-4 h-4 flex-shrink-0"
                                style={{
                                  color: '#1E5C8F'
                                }}
                              />
                            )}
                            <span className="text-[13px] whitespace-nowrap">{child.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.name}
                onClick={() => {
                  navigate(item.path);
                  setIsMobileOpen(false);
                }}
                className={`w-full flex items-center gap-3 py-3 rounded-lg transition
                  ${isExpanded ? 'px-3' : 'justify-center px-2'}
                  ${isActive ? 'bg-[#F3F0DF] dark:bg-[#272B35] text-[#746D38] dark:text-[#E2E8F0]' : 'hover:bg-white/30 dark:hover:bg-[#272B35]/60 text-black dark:text-[#8B95A5] dark:hover:text-[#C4CDD8]'}`}
              >
                {typeof item.icon === 'string' ? (
                  <img
                    src={item.icon}
                    alt={item.name}
                    className={`w-5 h-5 flex-shrink-0 transition ${isActive ? '' : 'brightness-0 opacity-70 dark:opacity-50 dark:invert'}`}
                  />
                ) : (
                  <item.icon
                    className={`w-5 h-5 flex-shrink-0 transition ${isActive ? 'text-[#746D38] dark:text-[#E2E8F0]' : 'text-black dark:text-[#8B95A5]'}`}
                  />
                )}

                {isExpanded && (
                  <span className={`text-sm ${isActive ? 'font-medium' : 'font-normal'}`}>
                    {item.name}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* LOGOUT */}
        <div className="px-3 py-4">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 py-3 rounded-lg hover:bg-white/30 dark:hover:bg-white/5 transition text-black dark:text-gray-300
              ${isExpanded ? 'px-3' : 'justify-center px-2'}`}
          >
            <img
              src={Logout}
              alt="Logout"
              className="w-5 h-5 flex-shrink-0 brightness-0 opacity-70 dark:opacity-50 dark:invert"
            />
            {isExpanded && <span className="text-sm">Se déconnecter</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
