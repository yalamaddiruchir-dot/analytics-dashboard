import React from 'react';
import { useFilters } from '../context/FilterContext';
import { Menu, Calendar, SlidersHorizontal, RefreshCw } from 'lucide-react';

const Header = ({ currentPage, onToggleSidebar, isRefreshing, onRefresh }) => {
  const { dateRange, setDateRange, department, setDepartment } = useFilters();

  const getPageTitle = () => {
    switch (currentPage) {
      case 'overview': return 'Executive Overview';
      case 'sales': return 'Sales Performance';
      case 'users': return 'User Growth & Retention';
      case 'settings': return 'System Settings';
      default: return 'Dashboard';
    }
  };

  const dates = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '12mo', label: '12 Months' }
  ];

  return (
    <header className="h-16 border-b border-white/5 bg-sidebarBg/50 backdrop-blur-md sticky top-0 z-30 px-6 flex items-center justify-between">
      {/* Page Title & Mobile Toggle */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onToggleSidebar}
          className="lg:hidden text-gray-400 hover:text-white p-1 rounded-lg bg-white/5"
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="text-base font-bold text-white tracking-tight font-display">{getPageTitle()}</h1>
        </div>
      </div>

      {/* Global Filters Control Bar */}
      <div className="flex items-center gap-3">
        {/* Refresh Button */}
        <button
          onClick={onRefresh}
          className={`p-2 rounded-xl border border-white/5 bg-white/[0.02] text-gray-400 hover:text-white transition-all cursor-pointer ${isRefreshing ? 'animate-spin text-accentCyan' : ''}`}
          title="Refresh statistics"
        >
          <RefreshCw size={13} />
        </button>

        {/* Department Filter */}
        <div className="relative flex items-center">
          <SlidersHorizontal size={12} className="absolute left-3 text-gray-500 pointer-events-none" />
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="pl-8 pr-3 py-1.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] text-[11px] font-semibold text-gray-300 hover:text-white outline-none cursor-pointer appearance-none min-w-[100px]"
          >
            <option value="All" className="bg-darkBg">All Sectors</option>
            <option value="SaaS" className="bg-darkBg">SaaS Product</option>
            <option value="E-commerce" className="bg-darkBg">E-Commerce</option>
            <option value="Enterprise" className="bg-darkBg">Enterprise</option>
          </select>
        </div>

        {/* Date Selector */}
        <div className="relative flex items-center">
          <Calendar size={12} className="absolute left-3 text-gray-500 pointer-events-none" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="pl-8 pr-3 py-1.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] text-[11px] font-semibold text-gray-300 hover:text-white outline-none cursor-pointer appearance-none min-w-[100px]"
          >
            {dates.map(d => (
              <option key={d.value} value={d.value} className="bg-darkBg">{d.label}</option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
