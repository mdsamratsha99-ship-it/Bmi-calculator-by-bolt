import React from 'react';
import { History, TrendingUp, TrendingDown, Minus, Calendar, Scale } from 'lucide-react';
import { Language, BMIRecord } from '../App';

interface HistoryTrackerProps {
  language: Language;
  history: BMIRecord[];
}

const HistoryTracker: React.FC<HistoryTrackerProps> = ({ language, history }) => {
  const translations = {
    en: {
      title: 'BMI History',
      subtitle: 'Track your progress over time',
      noData: 'No BMI records found',
      noDataDesc: 'Calculate your BMI to start tracking your progress',
      date: 'Date',
      height: 'Height',
      weight: 'Weight',
      bmi: 'BMI',
      category: 'Category',
      trend: 'Trend',
      records: 'records',
      latest: 'Latest',
      progress: 'Progress Analysis',
      improving: 'Improving',
      stable: 'Stable',
      declining: 'Needs Attention',
    },
    bn: {
      title: 'বিএমআই ইতিহাস',
      subtitle: 'সময়ের সাথে আপনার অগ্রগতি ট্র্যাক করুন',
      noData: 'কোন বিএমআই রেকর্ড পাওয়া যায়নি',
      noDataDesc: 'আপনার অগ্রগতি ট্র্যাক করতে আপনার বিএমআই গণনা করুন',
      date: 'তারিখ',
      height: 'উচ্চতা',
      weight: 'ওজন',
      bmi: 'বিএমআই',
      category: 'বিভাগ',
      trend: 'প্রবণতা',
      records: 'রেকর্ড',
      latest: 'সর্বশেষ',
      progress: 'অগ্রগতি বিশ্লেষণ',
      improving: 'উন্নতি হচ্ছে',
      stable: 'স্থিতিশীল',
      declining: 'মনোযোগ প্রয়োজন',
    },
  };

  const t = translations[language];

  const getTrendIcon = (current: number, previous: number) => {
    const diff = current - previous;
    if (Math.abs(diff) < 0.1) {
      return <Minus className="text-yellow-500" size={20} />;
    } else if (diff < 0) {
      return <TrendingDown className="text-green-500" size={20} />;
    } else {
      return <TrendingUp className="text-red-500" size={20} />;
    }
  };

  const getTrendText = (current: number, previous: number) => {
    const diff = current - previous;
    if (Math.abs(diff) < 0.1) {
      return t.stable;
    } else if (diff < 0) {
      return t.improving;
    } else {
      return t.declining;
    }
  };

  const getCategoryColor = (category: string) => {
    if (category.includes('Underweight') || category.includes('কম ওজন')) return 'text-blue-600 bg-blue-50';
    if (category.includes('Normal') || category.includes('স্বাভাবিক')) return 'text-green-600 bg-green-50';
    if (category.includes('Overweight') || category.includes('অতিরিক্ত')) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  if (history.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <History size={64} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.noData}</h2>
          <p className="text-gray-600">{t.noDataDesc}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
            <History className="mr-3 text-green-600" size={32} />
            {t.title}
          </h2>
          <p className="text-gray-600">{t.subtitle}</p>
          <p className="text-sm text-gray-500 mt-2">
            {history.length} {t.records}
          </p>
        </div>

        {/* Latest Record Summary */}
        {history.length > 0 && (
          <div className="bg-gradient-to-r from-green-50 to-red-50 p-6 rounded-lg mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.latest}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <Calendar className="mx-auto text-gray-400 mb-2" size={20} />
                <p className="text-sm text-gray-600">{t.date}</p>
                <p className="font-semibold">{history[0].date}</p>
              </div>
              <div className="text-center">
                <Scale className="mx-auto text-gray-400 mb-2" size={20} />
                <p className="text-sm text-gray-600">{t.weight}</p>
                <p className="font-semibold">{history[0].weight} kg</p>
              </div>
              <div className="text-center">
                <TrendingUp className="mx-auto text-gray-400 mb-2" size={20} />
                <p className="text-sm text-gray-600">{t.bmi}</p>
                <p className="font-semibold">{history[0].bmi.toFixed(1)}</p>
              </div>
              <div className="text-center">
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(history[0].category)}`}>
                  {history[0].category}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* History Table */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">{t.date}</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">{t.height}</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">{t.weight}</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">{t.bmi}</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">{t.category}</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">{t.trend}</th>
              </tr>
            </thead>
            <tbody>
              {history.map((record, index) => (
                <tr key={record.id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">
                    {new Date(record.date).toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US')}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">{record.height} cm</td>
                  <td className="px-4 py-3 text-sm text-gray-800">{record.weight} kg</td>
                  <td className="px-4 py-3 text-sm font-semibold text-gray-800">{record.bmi.toFixed(1)}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getCategoryColor(record.category)}`}>
                      {record.category}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {index < history.length - 1 ? (
                      <div className="flex items-center space-x-2">
                        {getTrendIcon(record.bmi, history[index + 1].bmi)}
                        <span className="text-sm text-gray-600">
                          {getTrendText(record.bmi, history[index + 1].bmi)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Progress Analysis */}
        {history.length > 1 && (
          <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.progress}</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">
                  {(history[0].bmi - history[history.length - 1].bmi).toFixed(1)}
                </p>
                <p className="text-sm text-gray-600">
                  {language === 'en' ? 'BMI Change' : 'বিএমআই পরিবর্তন'}
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">
                  {(history[0].weight - history[history.length - 1].weight).toFixed(1)} kg
                </p>
                <p className="text-sm text-gray-600">
                  {language === 'en' ? 'Weight Change' : 'ওজন পরিবর্তন'}
                </p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">
                  {history.length}
                </p>
                <p className="text-sm text-gray-600">
                  {language === 'en' ? 'Total Records' : 'মোট রেকর্ড'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryTracker;