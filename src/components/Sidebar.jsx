import React from 'react';
import { BarChart3, TrendingUp, Users, Settings, Database, Sparkles, Menu, X } from 'lucide-react';

const Sidebar = ({ currentPage, setCurrentPage, isOpen, setIsOpen }) => {
  const menuItems = [
    { id: 'overview', name: 'Overview', icon: BarChart3 },
    { id: 'sales', name: 'Sales Performance', icon: TrendingUp },
    { id: 'users', name: 'User Growth', icon: Users },
    { id: 'settings', name: 'System Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-sidebarBg border-r border-white/5 flex flex-col transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Header/Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="bg-gradient-to-tr from-accentBlue to-accentCyan p-1.5 rounded-lg text-darkBg">
              <Database size={18} className="stroke-[2.5]" />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white font-display">
              Aura<span className="text-accentCyan">Analytics</span>
            </span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white p-1"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 py-6 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsOpen(false); // Close mobile sidebar
                }}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer ${isActive ? 'bg-gradient-to-r from-accentBlue/10 to-accentCyan/5 text-white border-l-2 border-accentCyan shadow-[0_0_15px_rgba(0,242,254,0.05)]' : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'}`}
              >
                <Icon size={16} className={isActive ? 'text-accentCyan' : ''} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-white/5">
          <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-12 h-12 rounded-full bg-accentCyan/5 blur-xl group-hover:bg-accentCyan/10 transition-colors"></div>
            <div className="flex justify-center mb-1 text-accentCyan">
              <Sparkles size={16} className="animate-pulse" />
            </div>
            <p className="text-xxs font-bold text-white uppercase tracking-wider mb-0.5">SaaS Live Engine</p>
            <p className="text-[10px] text-gray-500 font-medium">Lighthouse Score 98%</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
