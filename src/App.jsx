import React, { useState, useEffect, Suspense, lazy } from 'react';
import { FilterProvider, useFilters } from './context/FilterContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import { fetchDashboardData } from './data/mockData';
import { Loader2 } from 'lucide-react';

// Lazy loading pages for performance optimization
const Overview = lazy(() => import('./pages/Overview'));
const Sales = lazy(() => import('./pages/Sales'));
const Users = lazy(() => import('./pages/Users'));
const Settings = lazy(() => import('./pages/Settings'));

const DashboardLayout = () => {
  const [currentPage, setCurrentPage] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const { dateRange, department } = useFilters();

  const loadData = (showRefreshIndicator = false) => {
    if (showRefreshIndicator) setIsRefreshing(true);
    else setIsLoading(true);
    
    // Simulate API request delay
    setTimeout(() => {
      const data = fetchDashboardData(dateRange, department);
      setDashboardData(data);
      setIsLoading(false);
      setIsRefreshing(false);
    }, 450);
  };

  // Re-fetch when dateRange or department filters change
  useEffect(() => {
    loadData();
  }, [dateRange, department]);

  const handleRefresh = () => {
    loadData(true);
  };

  const renderPage = () => {
    if (!dashboardData) return null;
    
    switch (currentPage) {
      case 'overview':
        return <Overview data={dashboardData} isLoading={isLoading} />;
      case 'sales':
        return <Sales data={dashboardData} isLoading={isLoading} />;
      case 'users':
        return <Users data={dashboardData} isLoading={isLoading} />;
      case 'settings':
        return <Settings />;
      default:
        return <Overview data={dashboardData} isLoading={isLoading} />;
    }
  };

  return (
    <div className="min-h-screen bg-darkBg text-gray-100 flex">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
      />

      {/* Main Workspace */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        <Header 
          currentPage={currentPage} 
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
          isRefreshing={isRefreshing}
          onRefresh={handleRefresh}
        />
        
        <main className="flex-1 p-6 overflow-y-auto">
          <Suspense fallback={
            <div className="h-[calc(100vh-180px)] flex flex-col items-center justify-center">
              <Loader2 size={32} className="text-accentCyan animate-spin mb-3" />
              <span className="text-xxs font-bold text-gray-500 uppercase tracking-widest">Rendering workspace...</span>
            </div>
          }>
            {isLoading && !dashboardData ? (
              <div className="h-[calc(100vh-180px)] flex flex-col items-center justify-center">
                <Loader2 size={32} className="text-accentCyan animate-spin mb-3" />
                <span className="text-xxs font-bold text-gray-500 uppercase tracking-widest">Querying databases...</span>
              </div>
            ) : (
              renderPage()
            )}
          </Suspense>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <FilterProvider>
      <DashboardLayout />
    </FilterProvider>
  );
}

export default App;
