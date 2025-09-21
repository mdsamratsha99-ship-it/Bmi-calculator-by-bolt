import React, { useState, useEffect } from 'react';
import { Calculator, History, Target, Activity, Globe, TrendingUp } from 'lucide-react';
import BMICalculator from './components/BMICalculator';
import BMRCalculator from './components/BMRCalculator';
import HistoryTracker from './components/HistoryTracker';
import HealthInsights from './components/HealthInsights';
import LanguageSelector from './components/LanguageSelector';

export type Language = 'en' | 'bn';

export interface BMIRecord {
  id: string;
  date: string;
  height: number;
  weight: number;
  bmi: number;
  category: string;
  age: number;
}

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState('calculator');
  const [bmiHistory, setBmiHistory] = useState<BMIRecord[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('bmiHistory');
    if (savedHistory) {
      setBmiHistory(JSON.parse(savedHistory));
    }
  }, []);

  const saveBMIRecord = (record: Omit<BMIRecord, 'id' | 'date'>) => {
    const newRecord: BMIRecord = {
      ...record,
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
    };
    
    const updatedHistory = [newRecord, ...bmiHistory].slice(0, 50); // Keep last 50 records
    setBmiHistory(updatedHistory);
    localStorage.setItem('bmiHistory', JSON.stringify(updatedHistory));
  };

  const translations = {
    en: {
      title: 'Advanced BMI Calculator',
      subtitle: 'Designed for Bangladesh',
      calculator: 'BMI Calculator',
      bmr: 'BMR Calculator',
      history: 'History',
      insights: 'Health Insights',
    },
    bn: {
      title: 'উন্নত বিএমআই ক্যালকুলেটর',
      subtitle: 'বাংলাদেশের জন্য ডিজাইন করা',
      calculator: 'বিএমআই ক্যালকুলেটর',
      bmr: 'বিএমআর ক্যালকুলেটর',
      history: 'ইতিহাস',
      insights: 'স্বাস্থ্য পরামর্শ',
    },
  };

  const t = translations[language];

  const tabs = [
    { id: 'calculator', label: t.calculator, icon: Calculator },
    { id: 'bmr', label: t.bmr, icon: Activity },
    { id: 'history', label: t.history, icon: History },
    { id: 'insights', label: t.insights, icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-red-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-600 to-red-600 text-white shadow-xl">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">{t.title}</h1>
              <p className="text-green-100 text-lg">{t.subtitle}</p>
            </div>
            <LanguageSelector language={language} setLanguage={setLanguage} />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-green-500 text-green-600 bg-green-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon size={18} />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'calculator' && (
          <BMICalculator language={language} onSaveBMI={saveBMIRecord} />
        )}
        {activeTab === 'bmr' && (
          <BMRCalculator language={language} />
        )}
        {activeTab === 'history' && (
          <HistoryTracker language={language} history={bmiHistory} />
        )}
        {activeTab === 'insights' && (
          <HealthInsights language={language} history={bmiHistory} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="mb-4">
              {language === 'en' 
                ? '🇧🇩 Made with ❤️ for Bangladesh' 
                : '🇧🇩 বাংলাদেশের জন্য ❤️ দিয়ে তৈরি'}
            </p>
            <p className="text-gray-400 text-sm">
              {language === 'en'
                ? 'This calculator uses Asian-specific BMI categories for more accurate health assessment.'
                : 'এই ক্যালকুলেটর আরো সঠিক স্বাস্থ্য মূল্যায়নের জন্য এশীয়-নির্দিষ্ট বিএমআই বিভাগ ব্যবহার করে।'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;