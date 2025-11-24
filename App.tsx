import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import SalesForm from './components/SalesForm';
import { SalesRecord, SalesRecordFormData } from './types';
import { LayoutDashboard, Car, LogOut } from 'lucide-react';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [view, setView] = useState<'dashboard' | 'form'>('dashboard');

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  const handleSaveRecord = (data: SalesRecordFormData) => {
    const newRecord: SalesRecord = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
    };

    // Persistence Logic (mock DB)
    const existing = localStorage.getItem('sales_records');
    const records = existing ? JSON.parse(existing) : [];
    const updatedRecords = [newRecord, ...records];
    localStorage.setItem('sales_records', JSON.stringify(updatedRecords));

    setView('dashboard');
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      
      {/* Sidebar (Desktop) / Header (Mobile) */}
      <aside className="bg-indigo-900 text-white w-full md:w-64 flex-shrink-0 md:h-screen sticky top-0 md:fixed z-20 shadow-xl">
        <div className="p-6 flex items-center justify-between md:justify-start gap-3">
          <div className="bg-white/10 p-2 rounded-lg">
            <Car className="w-6 h-6 text-indigo-300" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">AutoSales Pro</h1>
        </div>
        
        <nav className="px-4 py-2 space-y-2">
          <button 
            onClick={() => setView('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              view === 'dashboard' ? 'bg-indigo-800 text-white' : 'text-indigo-200 hover:bg-indigo-800/50'
            }`}
          >
            <LayoutDashboard size={20} />
            銷售儀表板
          </button>
          
          <button 
             onClick={() => setView('form')}
             className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              view === 'form' ? 'bg-indigo-800 text-white' : 'text-indigo-200 hover:bg-indigo-800/50'
            }`}
          >
            <Car size={20} />
            新車登記
          </button>
        </nav>

        <div className="absolute bottom-0 w-full p-6 border-t border-indigo-800 hidden md:block">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-2 text-indigo-300 hover:text-white transition-colors text-sm"
          >
            <LogOut size={16} />
            登出系統
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 p-6 md:p-10 pb-24 max-w-7xl mx-auto w-full">
        {view === 'dashboard' ? (
          <div className="max-w-7xl">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800">歡迎回來, Sales Admin</h2>
              <p className="text-gray-500">這裡是您的銷售概覽與數據管理中心。</p>
            </div>
            <Dashboard onNewEntry={() => setView('form')} />
          </div>
        ) : (
          <SalesForm 
            onSave={handleSaveRecord} 
            onCancel={() => setView('dashboard')} 
          />
        )}
      </main>

      {/* Mobile Logout (Header version handled by layout usually, this is just a quick add if needed) */}
      <div className="md:hidden fixed top-6 right-6 z-30">
        <button onClick={handleLogout} className="text-indigo-200">
           <LogOut size={20} />
        </button>
      </div>
    </div>
  );
};

export default App;