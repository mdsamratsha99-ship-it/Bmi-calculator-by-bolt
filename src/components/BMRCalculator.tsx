import React, { useState } from 'react';
import { Activity, Zap, Target } from 'lucide-react';
import { Language } from '../App';

interface BMRCalculatorProps {
  language: Language;
}

const BMRCalculator: React.FC<BMRCalculatorProps> = ({ language }) => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activityLevel, setActivityLevel] = useState('1.2');
  const [bmr, setBMR] = useState<number | null>(null);
  const [dailyCalories, setDailyCalories] = useState<number | null>(null);

  const translations = {
    en: {
      title: 'BMR & Calorie Calculator',
      subtitle: 'Calculate your Basal Metabolic Rate and daily calorie needs',
      height: 'Height (cm)',
      weight: 'Weight (kg)',
      age: 'Age',
      gender: 'Gender',
      male: 'Male',
      female: 'Female',
      activityLevel: 'Activity Level',
      calculate: 'Calculate BMR',
      bmrResult: 'Your BMR',
      caloriesResult: 'Daily Calories Needed',
      bmrExplanation: 'BMR is the number of calories your body burns at rest',
      caloriesExplanation: 'Based on your activity level',
      activities: {
        '1.2': 'Sedentary (little or no exercise)',
        '1.375': 'Lightly active (light exercise 1-3 days/week)',
        '1.55': 'Moderately active (moderate exercise 3-5 days/week)',
        '1.725': 'Very active (hard exercise 6-7 days/week)',
        '1.9': 'Extremely active (very hard exercise, physical job)',
      },
    },
    bn: {
      title: 'বিএমআর ও ক্যালোরি ক্যালকুলেটর',
      subtitle: 'আপনার মূল বিপাকীয় হার এবং দৈনিক ক্যালোরির প্রয়োজন গণনা করুন',
      height: 'উচ্চতা (সেমি)',
      weight: 'ওজন (কেজি)',
      age: 'বয়স',
      gender: 'লিঙ্গ',
      male: 'পুরুষ',
      female: 'মহিলা',
      activityLevel: 'কার্যকলাপের মাত্রা',
      calculate: 'বিএমআর গণনা করুন',
      bmrResult: 'আপনার বিএমআর',
      caloriesResult: 'দৈনিক প্রয়োজনীয় ক্যালোরি',
      bmrExplanation: 'বিএমআর হল আপনার শরীর বিশ্রামে যে ক্যালোরি পোড়ায়',
      caloriesExplanation: 'আপনার কার্যকলাপের মাত্রার উপর ভিত্তি করে',
      activities: {
        '1.2': 'নিষ্ক্রিয় (সামান্য বা কোন ব্যায়াম নেই)',
        '1.375': 'হালকা সক্রিয় (সপ্তাহে ১-৩ দিন হালকা ব্যায়াম)',
        '1.55': 'মাঝারি সক্রিয় (সপ্তাহে ৩-৫ দিন মাঝারি ব্যায়াম)',
        '1.725': 'খুব সক্রিয় (সপ্তাহে ৬-৭ দিন কঠিন ব্যায়াম)',
        '1.9': 'অত্যন্ত সক্রিয় (খুব কঠিন ব্যায়াম, শারীরিক কাজ)',
      },
    },
  };

  const t = translations[language];

  const calculateBMR = () => {
    const heightValue = parseFloat(height);
    const weightValue = parseFloat(weight);
    const ageValue = parseInt(age);

    if (!heightValue || !weightValue || !ageValue) return;

    // Mifflin-St Jeor Equation
    let bmrValue: number;
    if (gender === 'male') {
      bmrValue = 10 * weightValue + 6.25 * heightValue - 5 * ageValue + 5;
    } else {
      bmrValue = 10 * weightValue + 6.25 * heightValue - 5 * ageValue - 161;
    }

    const dailyCaloriesValue = bmrValue * parseFloat(activityLevel);

    setBMR(bmrValue);
    setDailyCalories(dailyCaloriesValue);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
            <Activity className="mr-3 text-green-600" size={32} />
            {t.title}
          </h2>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.height}
              </label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="170"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.weight}
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="65"
                step="0.1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.age}
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="25"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.gender}
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="male"
                    checked={gender === 'male'}
                    onChange={(e) => setGender(e.target.value as 'male' | 'female')}
                    className="mr-2 text-green-600"
                  />
                  {t.male}
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="female"
                    checked={gender === 'female'}
                    onChange={(e) => setGender(e.target.value as 'male' | 'female')}
                    className="mr-2 text-green-600"
                  />
                  {t.female}
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.activityLevel}
              </label>
              <select
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              >
                {Object.entries(t.activities).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={calculateBMR}
              disabled={!height || !weight || !age}
              className="w-full bg-gradient-to-r from-green-600 to-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t.calculate}
            </button>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {bmr && dailyCalories ? (
              <div className="space-y-6">
                {/* BMR Result */}
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Zap className="mr-2 text-blue-600" size={24} />
                    <h3 className="text-xl font-semibold text-gray-800">{t.bmrResult}</h3>
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {Math.round(bmr)} cal/day
                  </div>
                  <p className="text-sm text-gray-600">{t.bmrExplanation}</p>
                </div>

                {/* Daily Calories Result */}
                <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-lg">
                  <div className="flex items-center mb-3">
                    <Target className="mr-2 text-green-600" size={24} />
                    <h3 className="text-xl font-semibold text-gray-800">{t.caloriesResult}</h3>
                  </div>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    {Math.round(dailyCalories)} cal/day
                  </div>
                  <p className="text-sm text-gray-600">{t.caloriesExplanation}</p>
                </div>

                {/* Bangladeshi Food Recommendations */}
                <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">
                    {language === 'en' ? 'Traditional Food Recommendations' : 'ঐতিহ্যবাহী খাবারের সুপারিশ'}
                  </h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {language === 'en' ? (
                      <>
                        <li>• Rice: 3-4 cups per day (main carbohydrate source)</li>
                        <li>• Fish: 100-150g per day (protein and omega-3)</li>
                        <li>• Vegetables: 3-4 servings of seasonal vegetables</li>
                        <li>• Lentils: 1 cup per day (protein and fiber)</li>
                        <li>• Milk/Yogurt: 1-2 glasses per day (calcium)</li>
                      </>
                    ) : (
                      <>
                        <li>• ভাত: দিনে ৩-৪ কাপ (প্রধান কার্বোহাইড্রেটের উৎস)</li>
                        <li>• মাছ: দিনে ১০০-১৫০ গ্রাম (প্রোটিন এবং ওমেগা-৩)</li>
                        <li>• সবজি: মৌসুমী সবজির ৩-৪টি পরিবেশন</li>
                        <li>• ডাল: দিনে ১ কাপ (প্রোটিন এবং ফাইবার)</li>
                        <li>• দুধ/দই: দিনে ১-২ গ্লাস (ক্যালসিয়াম)</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <Activity size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">
                  {language === 'en' 
                    ? 'Enter your details to calculate BMR' 
                    : 'বিএমআর গণনা করতে আপনার বিবরণ লিখুন'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMRCalculator;