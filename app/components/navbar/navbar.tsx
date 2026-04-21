import { useState } from "react";
import { NavLink, Link } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu, X, Bell, User, LogOut,
    LayoutDashboard, Users, FolderKanban, Calendar
} from "lucide-react";
import logoWhite from "./logo.png";

export function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null); // 'notifications' | 'profile' | null

    const navItems = [
        { to: "/", label: "Главная" },
        { to: "/matrix", label: "Матрица" },
        { to: "/natal", label: "Натал" },
        { to: "/fate", label: "Рок" },
    ];

    // @ts-ignore
    const toggleDropdown = (name) => {
        setActiveDropdown(activeDropdown === name ? null : name);
    };

    return (
        <header className="relative bg-[#111827] border-b border-gray-800 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

                {/* Левая часть: Бургер + Лого + Десктоп меню */}
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-1 hover:text-white transition-colors"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <Link to="/" className="flex-shrink-0">
                        <img src={logoWhite} alt="logo" className="h-8 w-auto" />
                    </Link>

                    <nav className="hidden md:flex items-center gap-1 ml-4">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.to === "/"}
                                className={({ isActive }) => `
                  flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
                  ${isActive ? "bg-gray-800 text-white" : "hover:bg-gray-800/50 hover:text-white"}
                `}
                            >
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* Правая часть: Уведомления + Профиль */}
                <div className="flex items-center gap-3">

                    {/* Уведомления */}
                    <div className="relative">
                        <button
                            onClick={() => toggleDropdown('notifications')}
                            className="relative p-2 hover:bg-gray-800 rounded-full transition-colors"
                        >
                            <Bell size={20} className="text-gray-300" />
                            <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white border-2 border-[#111827]">
                2
              </span>
                        </button>

                        <Dropdown isOpen={activeDropdown === 'notifications'}>
                            <div className="p-2 w-64">
                                <div className="px-3 py-2 text-xs font-semibold uppercase text-gray-500 tracking-wider">Notifications</div>
                                <NotificationItem title="New project assigned" time="2m ago" />
                                <NotificationItem title="Team meeting starts in 15m" time="10m ago" />
                            </div>
                        </Dropdown>
                    </div>

                    {/* Аватарка */}
                    <div className="relative">
                        <div className="relative">
                            <button
                                onClick={() => toggleDropdown('profile')}
                                className={`
      relative p-2 rounded-full transition-colors flex items-center justify-center
      ${activeDropdown === 'profile'
                                    ? "bg-gray-800 text-white"
                                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                                }
    `}
                            >
                                <User size={24} className="text-gray-300" />
                            </button>

                            <Dropdown isOpen={activeDropdown === 'profile'}>
                                <div className="p-1 w-48">
                                    <MenuButton icon={<User size={16} />} label="My Profile" />
                                    <div className="h-px bg-gray-800 my-1 mx-2" />
                                    <MenuButton icon={<LogOut size={16} />} label="Sign Out" variant="danger" />
                                </div>
                            </Dropdown>
                        </div>
                    </div>
                </div>
            </div>

            {/* Мобильное меню */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden border-t border-gray-800 bg-[#111827] overflow-hidden"
                    >
                        <div className="p-4 space-y-1">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.to}
                                    to={item.to}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-3 rounded-lg text-base
                    ${isActive ? "bg-gray-800 text-white" : "hover:bg-gray-800/40"}
                  `}
                                >
                                    {item.label}
                                </NavLink>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}

// --- Вспомогательные компоненты для чистоты кода ---

// @ts-ignore
function Dropdown({ children, isOpen }) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 bg-[#1f2937] border border-gray-700 rounded-xl shadow-2xl z-50 overflow-hidden"
                >
                    {children}
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// @ts-ignore
function MenuButton({ icon, label, variant = "default" }) {
    return (
        <button className={`
      w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors
      ${variant === "danger" ? "hover:bg-red-500/10 text-red-400" : "hover:bg-gray-700 text-gray-200"}
    `}>
            {icon} {label}
        </button>
    );
}

// @ts-ignore
function NotificationItem({ title, time }) {
    return (
        <div className="px-3 py-3 hover:bg-gray-700/50 rounded-lg cursor-pointer transition-colors">
            <p className="text-sm text-gray-200 leading-tight">{title}</p>
            <span className="text-[10px] text-gray-500">{time}</span>
        </div>
    );
}