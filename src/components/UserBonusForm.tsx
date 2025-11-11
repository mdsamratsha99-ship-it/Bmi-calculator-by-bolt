import React, { useState } from 'react';
import { getBengaliDate, getYesterdayDate, getTodayDate, getTomorrowDate, formatDateForDB, getBengaliNumber } from '../utils/dateUtils';
import { checkDuplicateApplication, createBonusApplication, uploadScreenshot, getUserByUid } from '../lib/supabase';

const UserBonusForm: React.FC = () => {
  const [uid, setUid] = useState('');
  const [bettingAmount, setBettingAmount] = useState('');
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const yesterday = getYesterdayDate();
  const today = getTodayDate();
  const tomorrow = getTomorrowDate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setMessage({ type: 'error', text: 'ফাইলের সাইজ ৫ MB এর বেশি হতে পারবে না' });
        return;
      }
      setScreenshot(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    try {
      // Validation
      if (!uid.trim()) {
        setMessage({ type: 'error', text: 'অনুগ্রহ করে UID প্রদান করুন' });
        setLoading(false);
        return;
      }

      if (!bettingAmount || parseFloat(bettingAmount) <= 0) {
        setMessage({ type: 'error', text: 'অনুগ্রহ করে সঠিক ব্যাটিং পরিমাণ প্রদান করুন' });
        setLoading(false);
        return;
      }

      if (!screenshot) {
        setMessage({ type: 'error', text: 'অনুগ্রহ করে স্ক্রিনশট আপলোড করুন' });
        setLoading(false);
        return;
      }

      // Check if user exists
      const user = await getUserByUid(uid.trim());
      if (!user) {
        setMessage({ type: 'error', text: 'এই UID টি রেজিস্টার করা নেই। অনুগ্রহ করে এডমিনের সাথে যোগাযোগ করুন।' });
        setLoading(false);
        return;
      }

      // Check for duplicate application
      const bettingDate = formatDateForDB(yesterday);
      const isDuplicate = await checkDuplicateApplication(uid.trim(), bettingDate);
      
      if (isDuplicate) {
        setMessage({ type: 'error', text: 'আপনি ইতিমধ্যে এই তারিখের জন্য আবেদন করেছেন' });
        setLoading(false);
        return;
      }

      // Upload screenshot
      const screenshotUrl = await uploadScreenshot(screenshot, uid.trim(), bettingDate);

      // Create application
      const application = await createBonusApplication({
        uid: uid.trim(),
        betting_date: bettingDate,
        betting_amount: parseFloat(bettingAmount),
        screenshot_url: screenshotUrl,
        status: 'pending'
      });

      if (application) {
        setMessage({ type: 'success', text: 'আপনার আবেদন সফলভাবে জমা হয়েছে! শীঘ্রই প্রসেস করা হবে।' });
        // Reset form
        setUid('');
        setBettingAmount('');
        setScreenshot(null);
        setPreviewUrl(null);
        // Reset file input
        const fileInput = document.getElementById('screenshot') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
      } else {
        setMessage({ type: 'error', text: 'আবেদন জমা দিতে সমস্যা হয়েছে। আবার চেষ্টা করুন।' });
      }
    } catch (error) {
      console.error('Submission error:', error);
      setMessage({ type: 'error', text: 'একটি ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-t-2xl p-8 text-white shadow-xl">
          <h1 className="text-4xl font-bold text-center mb-2">🎰 ব্যাটিং বোনাস আবেদন</h1>
          <p className="text-center text-purple-100 text-lg">আপনার দৈনিক বোনাস দাবি করুন</p>
        </div>

        {/* Notice Board */}
        <div className="bg-white border-l-4 border-yellow-500 p-6 shadow-lg">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <svg className="h-8 w-8 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="text-xl font-bold text-gray-900 mb-3">📢 গুরুত্বপূর্ণ নোটিশ</h3>
              <div className="space-y-2 text-gray-700">
                <p className="flex items-center">
                  <span className="text-2xl mr-2">📅</span>
                  <span className="font-semibold">আজকের তারিখ:</span>
                  <span className="ml-2 text-purple-600 font-bold">{getBengaliDate(today)}</span>
                </p>
                <p className="flex items-center">
                  <span className="text-2xl mr-2">💰</span>
                  <span className="font-semibold">আবেদনযোগ্য বোনাস:</span>
                  <span className="ml-2 text-pink-600 font-bold">{getBengaliDate(yesterday)} তারিখের</span>
                </p>
                <div className="bg-yellow-50 p-4 rounded-lg mt-4 border border-yellow-200">
                  <p className="text-sm leading-relaxed">
                    <strong>⚠️ মনে রাখবেন:</strong> আজকে ({getBengaliDate(today)}) আপনি শুধুমাত্র গতকালের ({getBengaliDate(yesterday)}) ব্যাটিং এর জন্য বোনাস আবেদন করতে পারবেন।
                  </p>
                  <p className="text-sm leading-relaxed mt-2">
                    <strong>📌 উদাহরণ:</strong> আজকের ({getBengaliDate(today)}) ব্যাটিং এর বোনাস আগামীকাল ({getBengaliDate(tomorrow)}) আবেদন করতে পারবেন।
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Application Form */}
        <div className="bg-white rounded-b-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            {getBengaliDate(yesterday)} তারিখের বোনাস আবেদন ফর্ম
          </h2>

          {message && (
            <div className={`mb-6 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'}`}>
              <p className="font-semibold">{message.text}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* UID Input */}
            <div>
              <label htmlFor="uid" className="block text-lg font-semibold text-gray-700 mb-2">
                🆔 ইউজার আইডি (UID)
              </label>
              <input
                type="text"
                id="uid"
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-lg"
                placeholder="আপনার UID লিখুন"
                required
              />
            </div>

            {/* Betting Amount Input */}
            <div>
              <label htmlFor="amount" className="block text-lg font-semibold text-gray-700 mb-2">
                💵 গতকালের ব্যাটিং পরিমাণ (টাকা)
              </label>
              <input
                type="number"
                id="amount"
                value={bettingAmount}
                onChange={(e) => setBettingAmount(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-lg"
                placeholder="যেমন: 1000"
                min="1"
                step="0.01"
                required
              />
            </div>

            {/* Screenshot Upload */}
            <div>
              <label htmlFor="screenshot" className="block text-lg font-semibold text-gray-700 mb-2">
                📸 ব্যাটিং স্ক্রিনশট
              </label>
              <input
                type="file"
                id="screenshot"
                onChange={handleFileChange}
                accept="image/*"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                required
              />
              <p className="text-sm text-gray-500 mt-2">সর্বোচ্চ ফাইল সাইজ: ৫ MB</p>
              
              {previewUrl && (
                <div className="mt-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">প্রিভিউ:</p>
                  <img src={previewUrl} alt="Preview" className="max-w-full h-auto rounded-lg border-2 border-gray-300 max-h-96 object-contain" />
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-6 rounded-lg text-white font-bold text-xl transition-all transform hover:scale-105 ${
                loading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg'
              }`}
            >
              {loading ? '⏳ জমা হচ্ছে...' : '✅ আবেদন জমা দিন'}
            </button>
          </form>
        </div>

        {/* Footer Info */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">ℹ️ আবেদন সম্পর্কিত তথ্য</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>প্রতিটি UID দিয়ে প্রতিদিন শুধুমাত্র একবার আবেদন করা যাবে</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>আবেদন জমা দেওয়ার পর এডমিন যাচাই করে বোনাস প্রদান করবেন</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>স্ক্রিনশট অবশ্যই স্পষ্ট এবং পাঠযোগ্য হতে হবে</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">✓</span>
              <span>যেকোনো সমস্যার জন্য এডমিনের সাথে যোগাযোগ করুন</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserBonusForm;
