import React, { useState, useEffect } from 'react';
import { BonusApplication, User, getAllApplications, updateApplicationStatus, getAllUsers, createUser, updateUser, deleteUser } from '../lib/supabase';
import { formatDateDisplay, getBengaliNumber } from '../utils/dateUtils';

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'applications' | 'users'>('applications');
  const [applications, setApplications] = useState<BonusApplication[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState<BonusApplication | null>(null);
  const [cancellationReason, setCancellationReason] = useState('');
  const [showUserForm, setShowUserForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [userForm, setUserForm] = useState({
    uid: '',
    username: '',
    bkash_number: '',
    nagad_number: ''
  });

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    setLoading(true);
    if (activeTab === 'applications') {
      const apps = await getAllApplications();
      setApplications(apps);
    } else {
      const usersData = await getAllUsers();
      setUsers(usersData);
    }
    setLoading(false);
  };

  const groupApplicationsByDate = () => {
    const grouped: { [key: string]: BonusApplication[] } = {};
    applications.forEach(app => {
      if (!grouped[app.betting_date]) {
        grouped[app.betting_date] = [];
      }
      grouped[app.betting_date].push(app);
    });
    return grouped;
  };

  const handleStatusUpdate = async (id: string, status: 'completed' | 'cancelled') => {
    if (status === 'cancelled' && !cancellationReason.trim()) {
      alert('অনুগ্রহ করে বাতিলের কারণ লিখুন');
      return;
    }

    const success = await updateApplicationStatus(
      id,
      status,
      status === 'cancelled' ? cancellationReason : undefined
    );

    if (success) {
      alert(status === 'completed' ? 'বোনাস সফলভাবে সম্পন্ন হয়েছে!' : 'আবেদন বাতিল করা হয়েছে');
      setSelectedApp(null);
      setCancellationReason('');
      loadData();
    } else {
      alert('একটি ত্রুটি ঘটেছে');
    }
  };

  const handleUserSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingUser) {
      const success = await updateUser(editingUser.uid, userForm);
      if (success) {
        alert('ইউজার সফলভাবে আপডেট হয়েছে!');
      } else {
        alert('আপডেট করতে সমস্যা হয়েছে');
      }
    } else {
      const newUser = await createUser(userForm);
      if (newUser) {
        alert('নতুন ইউজার সফলভাবে যোগ করা হয়েছে!');
      } else {
        alert('ইউজার যোগ করতে সমস্যা হয়েছে। UID ইতিমধ্যে বিদ্যমান থাকতে পারে।');
      }
    }
    
    setShowUserForm(false);
    setEditingUser(null);
    setUserForm({ uid: '', username: '', bkash_number: '', nagad_number: '' });
    loadData();
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setUserForm({
      uid: user.uid,
      username: user.username,
      bkash_number: user.bkash_number,
      nagad_number: user.nagad_number
    });
    setShowUserForm(true);
  };

  const handleDeleteUser = async (uid: string) => {
    if (confirm('আপনি কি নিশ্চিত এই ইউজার মুছে ফেলতে চান?')) {
      const success = await deleteUser(uid);
      if (success) {
        alert('ইউজার সফলভাবে মুছে ফেলা হয়েছে!');
        loadData();
      } else {
        alert('মুছে ফেলতে সমস্যা হয়েছে');
      }
    }
  };

  const groupedApplications = groupApplicationsByDate();
  const sortedDates = Object.keys(groupedApplications).sort((a, b) => b.localeCompare(a));

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">🎯 এডমিন ড্যাশবোর্ড</h1>
              <p className="text-purple-100 mt-1">ব্যাটিং বোনাস ম্যানেজমেন্ট সিস্টেম</p>
            </div>
            <button
              onClick={onLogout}
              className="px-6 py-2 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-all"
            >
              🚪 লগআউট
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex space-x-4">
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-6 py-4 font-semibold border-b-2 transition-all ${
                activeTab === 'applications'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              📋 বোনাস আবেদনসমূহ
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-4 font-semibold border-b-2 transition-all ${
                activeTab === 'users'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              👥 ইউজার ম্যানেজমেন্ট
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
            <p className="mt-4 text-gray-600">লোড হচ্ছে...</p>
          </div>
        ) : activeTab === 'applications' ? (
          <div className="space-y-6">
            {sortedDates.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-500 text-lg">কোনো আবেদন পাওয়া যায়নি</p>
              </div>
            ) : (
              sortedDates.map(date => (
                <div key={date} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-4">
                    <h2 className="text-xl font-bold">
                      📅 {formatDateDisplay(date)} তারিখের আবেদন ({getBengaliNumber(groupedApplications[date].length)}টি)
                    </h2>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {groupedApplications[date].map(app => (
                      <div key={app.id} className="p-6 hover:bg-gray-50 transition-all">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                          <div className="flex-1 space-y-2">
                            <div className="flex items-center gap-4">
                              <span className="font-bold text-lg text-purple-600">UID: {app.uid}</span>
                              {app.user && (
                                <span className="text-gray-600">({app.user.username})</span>
                              )}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                              <p><strong>ব্যাটিং পরিমাণ:</strong> ৳{getBengaliNumber(app.betting_amount)}</p>
                              {app.user && (
                                <>
                                  <p><strong>বিকাশ:</strong> {app.user.bkash_number}</p>
                                  <p><strong>নগদ:</strong> {app.user.nagad_number}</p>
                                </>
                              )}
                              <p>
                                <strong>স্ট্যাটাস:</strong>{' '}
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                  app.status === 'completed' ? 'bg-green-100 text-green-800' :
                                  app.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {app.status === 'completed' ? '✅ সম্পন্ন' :
                                   app.status === 'cancelled' ? '❌ বাতিল' :
                                   '⏳ পেন্ডিং'}
                                </span>
                              </p>
                            </div>
                            {app.cancellation_reason && (
                              <p className="text-sm text-red-600">
                                <strong>বাতিলের কারণ:</strong> {app.cancellation_reason}
                              </p>
                            )}
                          </div>
                          <div className="flex flex-col gap-2">
                            <button
                              onClick={() => window.open(app.screenshot_url, '_blank')}
                              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all text-sm font-semibold"
                            >
                              🖼️ স্ক্রিনশট দেখুন
                            </button>
                            {app.status === 'pending' && (
                              <>
                                <button
                                  onClick={() => handleStatusUpdate(app.id!, 'completed')}
                                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all text-sm font-semibold"
                                >
                                  ✅ সম্পন্ন করুন
                                </button>
                                <button
                                  onClick={() => setSelectedApp(app)}
                                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all text-sm font-semibold"
                                >
                                  ❌ বাতিল করুন
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div>
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">রেজিস্টার্ড ইউজার ({getBengaliNumber(users.length)})</h2>
              <button
                onClick={() => {
                  setShowUserForm(true);
                  setEditingUser(null);
                  setUserForm({ uid: '', username: '', bkash_number: '', nagad_number: '' });
                }}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all"
              >
                ➕ নতুন ইউজার যোগ করুন
              </button>
            </div>

            {users.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-500 text-lg">কোনো ইউজার পাওয়া যায়নি</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">UID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ইউজারনেম</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">বিকাশ নাম্বার</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">নগদ নাম্বার</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">অ্যাকশন</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map(user => (
                      <tr key={user.uid} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap font-semibold text-purple-600">{user.uid}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{user.username}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{user.bkash_number}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{user.nagad_number}</td>
                        <td className="px-6 py-4 whitespace-nowrap space-x-2">
                          <button
                            onClick={() => handleEditUser(user)}
                            className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                          >
                            ✏️ সম্পাদনা
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.uid)}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                          >
                            🗑️ মুছুন
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Cancel Modal */}
      {selectedApp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">আবেদন বাতিল করুন</h3>
            <p className="text-gray-600 mb-4">UID: {selectedApp.uid}</p>
            <textarea
              value={cancellationReason}
              onChange={(e) => setCancellationReason(e.target.value)}
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              rows={4}
              placeholder="বাতিলের কারণ লিখুন..."
              required
            />
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleStatusUpdate(selectedApp.id!, 'cancelled')}
                className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-semibold"
              >
                নিশ্চিত করুন
              </button>
              <button
                onClick={() => {
                  setSelectedApp(null);
                  setCancellationReason('');
                }}
                className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-semibold"
              >
                বাতিল
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Form Modal */}
      {showUserForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">
              {editingUser ? 'ইউজার সম্পাদনা করুন' : 'নতুন ইউজার যোগ করুন'}
            </h3>
            <form onSubmit={handleUserSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">UID</label>
                <input
                  type="text"
                  value={userForm.uid}
                  onChange={(e) => setUserForm({ ...userForm, uid: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                  disabled={!!editingUser}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">ইউজারনেম</label>
                <input
                  type="text"
                  value={userForm.username}
                  onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">বিকাশ নাম্বার</label>
                <input
                  type="text"
                  value={userForm.bkash_number}
                  onChange={(e) => setUserForm({ ...userForm, bkash_number: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">নগদ নাম্বার</label>
                <input
                  type="text"
                  value={userForm.nagad_number}
                  onChange={(e) => setUserForm({ ...userForm, nagad_number: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  required
                />
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 font-semibold"
                >
                  {editingUser ? 'আপডেট করুন' : 'যোগ করুন'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserForm(false);
                    setEditingUser(null);
                    setUserForm({ uid: '', username: '', bkash_number: '', nagad_number: '' });
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-semibold"
                >
                  বাতিল
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
