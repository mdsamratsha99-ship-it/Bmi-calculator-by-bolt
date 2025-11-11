import React, { useState } from 'react';
import UserBonusForm from './components/UserBonusForm';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

type View = 'user' | 'admin-login' | 'admin-dashboard';

function App() {
  const [currentView, setCurrentView] = useState<View>('user');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  const handleAdminLogin = (password: string) => {
    setIsAdminLoggedIn(true);
    setCurrentView('admin-dashboard');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    setCurrentView('user');
  };

  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      {currentView !== 'admin-login' && currentView !== 'admin-dashboard' && (
        <div className="fixed top-4 right-4 z-50">
          <button
            onClick={() => setCurrentView('admin-login')}
            className="px-6 py-3 bg-gradient-to-r from-gray-800 to-gray-900 text-white rounded-lg font-semibold hover:from-gray-900 hover:to-black transition-all shadow-lg"
          >
            🔐 এডমিন লগইন
          </button>
        </div>
      )}

      {currentView === 'admin-dashboard' && (
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => setCurrentView('user')}
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg"
          >
            👤 ইউজার ভিউ
          </button>
        </div>
      )}

      {/* Main Content */}
      {currentView === 'user' && <UserBonusForm />}
      {currentView === 'admin-login' && <AdminLogin onLogin={handleAdminLogin} />}
      {currentView === 'admin-dashboard' && <AdminDashboard onLogout={handleAdminLogout} />}
    </div>
  );
}

export default App;
