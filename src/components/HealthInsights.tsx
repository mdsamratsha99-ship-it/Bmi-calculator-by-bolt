import React from 'react';
import { TrendingUp, Heart, Apple, Activity, AlertCircle, CheckCircle } from 'lucide-react';
import { Language, BMIRecord } from '../App';

interface HealthInsightsProps {
  language: Language;
  history: BMIRecord[];
}

const HealthInsights: React.FC<HealthInsightsProps> = ({ language, history }) => {
  const translations = {
    en: {
      title: 'Health Insights',
      subtitle: 'Personalized recommendations based on your BMI data',
      noData: 'No data available',
      noDataDesc: 'Track your BMI for at least a week to get personalized insights',
      currentStatus: 'Current Health Status',
      recommendations: 'Recommendations',
      dietaryTips: 'Traditional Bangladeshi Diet Tips',
      exerciseTips: 'Exercise Recommendations',
      warning: 'Health Alert',
      good: 'Good Progress',
      needsAttention: 'Needs Attention',
      stable: 'Stable',
    },
    bn: {
      title: 'স্বাস্থ্য পরামর্শ',
      subtitle: 'আপনার বিএমআই ডেটার উপর ভিত্তি করে ব্যক্তিগত সুপারিশ',
      noData: 'কোন ডেটা উপলব্ধ নেই',
      noDataDesc: 'ব্যক্তিগত অন্তর্দৃষ্টি পেতে অন্তত এক সপ্তাহের জন্য আপনার বিএমআই ট্র্যাক করুন',
      currentStatus: 'বর্তমান স্বাস্থ্যের অবস্থা',
      recommendations: 'সুপারিশ',
      dietaryTips: 'ঐতিহ্যবাহী বাঙালি খাদ্য পরামর্শ',
      exerciseTips: 'ব্যায়ামের সুপারিশ',
      warning: 'স্বাস্থ্য সতর্কতা',
      good: 'ভাল অগ্রগতি',
      needsAttention: 'মনোযোগ প্রয়োজন',
      stable: 'স্থিতিশীল',
    },
  };

  const t = translations[language];

  if (history.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <TrendingUp size={64} className="mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.noData}</h2>
          <p className="text-gray-600">{t.noDataDesc}</p>
        </div>
      </div>
    );
  }

  const latestRecord = history[0];
  const isUnderweight = latestRecord.bmi < 18.5;
  const isNormal = latestRecord.bmi >= 18.5 && latestRecord.bmi < 23;
  const isOverweight = latestRecord.bmi >= 23 && latestRecord.bmi < 27.5;
  const isObese = latestRecord.bmi >= 27.5;

  const getTrend = () => {
    if (history.length < 2) return 'stable';
    const recent = history.slice(0, 3);
    const bmiChange = recent[0].bmi - recent[recent.length - 1].bmi;
    
    if (Math.abs(bmiChange) < 0.5) return 'stable';
    return bmiChange < 0 ? 'improving' : 'declining';
  };

  const getDietaryRecommendations = () => {
    if (language === 'en') {
      if (isUnderweight) {
        return [
          'Increase rice portions with ghee or mustard oil',
          'Include more fish (hilsa, rohu, katla) for healthy fats',
          'Add nuts, dates, and milk-based sweets',
          'Eat 5-6 small meals throughout the day',
          'Include more dal (lentils) with rice',
        ];
      } else if (isNormal) {
        return [
          'Maintain balanced portions of rice, fish, and vegetables',
          'Continue eating seasonal vegetables and fruits',
          'Keep moderate portions of sweets and fried foods',
          'Include yogurt and buttermilk in daily diet',
          'Stay hydrated with coconut water and lime water',
        ];
      } else if (isOverweight) {
        return [
          'Reduce rice portions and increase vegetable intake',
          'Choose steamed fish over fried preparations',
          'Limit oil usage in cooking',
          'Replace sweets with seasonal fruits',
          'Increase green leafy vegetables in meals',
        ];
      } else {
        return [
          'Significantly reduce rice and refined carbs',
          'Focus on steamed and boiled preparations',
          'Avoid fried foods and sweets completely',
          'Include more salads and raw vegetables',
          'Consult a nutritionist for structured meal plan',
        ];
      }
    } else {
      if (isUnderweight) {
        return [
          'ঘি বা সরিষার তেল দিয়ে ভাতের পরিমাণ বাড়ান',
          'স্বাস্থ্যকর চর্বির জন্য আরো মাছ (ইলিশ, রুই, কাতলা) অন্তর্ভুক্ত করুন',
          'বাদাম, খেজুর এবং দুধের মিষ্টি যোগ করুন',
          'দিনে ৫-৬টি ছোট খাবার খান',
          'ভাতের সাথে আরো ডাল অন্তর্ভুক্ত করুন',
        ];
      } else if (isNormal) {
        return [
          'ভাত, মাছ এবং সবজির সুষম অংশ বজায় রাখুন',
          'মৌসুমী সবজি এবং ফল খেতে থাকুন',
          'মিষ্টি এবং ভাজা খাবারের পরিমিত অংশ রাখুন',
          'দৈনিক খাদ্যে দই এবং ছাচ অন্তর্ভুক্ত করুন',
          'নারকেল জল এবং লেবুর জল দিয়ে হাইড্রেটেড থাকুন',
        ];
      } else if (isOverweight) {
        return [
          'ভাতের পরিমাণ কমান এবং সবজির পরিমাণ বাড়ান',
          'ভাজার পরিবর্তে ভাপে মাছ বেছে নিন',
          'রান্নায় তেলের ব্যবহার সীমিত করুন',
          'মিষ্টির পরিবর্তে মৌসুমী ফল খান',
          'খাবারে সবুজ পাতার সবজি বাড়ান',
        ];
      } else {
        return [
          'ভাত এবং পরিশোধিত কার্বোহাইড্রেট উল্লেখযোগ্যভাবে কমান',
          'ভাপে এবং সিদ্ধ প্রস্তুতিতে ফোকাস করুন',
          'ভাজা খাবার এবং মিষ্টি সম্পূর্ণভাবে এড়িয়ে চলুন',
          'আরো সালাদ এবং কাঁচা সবজি অন্তর্ভুক্ত করুন',
          'কাঠামোগত খাদ্য পরিকল্পনার জন্য একজন পুষ্টিবিদের সাথে পরামর্শ করুন',
        ];
      }
    }
  };

  const getExerciseRecommendations = () => {
    if (language === 'en') {
      if (isUnderweight) {
        return [
          'Light strength training 3 times per week',
          'Morning walks for 20-30 minutes',
          'Yoga or stretching exercises',
          'Avoid excessive cardio',
          'Focus on muscle building activities',
        ];
      } else if (isNormal) {
        return [
          'Regular walking or cycling 30 minutes daily',
          'Swimming twice a week if possible',
          'Traditional exercises like Kho-Kho or Kabaddi',
          'Yoga or meditation for mental health',
          'Weekend outdoor activities',
        ];
      } else {
        return [
          'Brisk walking 45-60 minutes daily',
          'Swimming or water aerobics',
          'High-intensity interval training (HIIT)',
          'Cycling or stationary bike',
          'Strength training 3 times per week',
        ];
      }
    } else {
      if (isUnderweight) {
        return [
          'সপ্তাহে ৩ বার হালকা শক্তি প্রশিক্ষণ',
          '২০-৩০ মিনিট সকালের হাঁটা',
          'যোগব্যায়াম বা স্ট্রেচিং ব্যায়াম',
          'অতিরিক্ত কার্ডিও এড়িয়ে চলুন',
          'পেশী তৈরির কার্যকলাপে ফোকাস করুন',
        ];
      } else if (isNormal) {
        return [
          'প্রতিদিন ৩০ মিনিট নিয়মিত হাঁটা বা সাইক্লিং',
          'সম্ভব হলে সপ্তাহে দুইবার সাঁতার',
          'খো-খো বা কাবাডির মতো ঐতিহ্যবাহী ব্যায়াম',
          'মানসিক স্বাস্থ্যের জন্য যোগব্যায়াম বা ধ্যান',
          'সপ্তাহান্তে বহিরঙ্গন কার্যকলাপ',
        ];
      } else {
        return [
          'প্রতিদিন ৪৫-৬০ মিনিট দ্রুত হাঁটা',
          'সাঁতার বা জল এ্যারোবিক্স',
          'উচ্চ-তীব্রতা ইন্টারভাল ট্রেনিং (HIIT)',
          'সাইক্লিং বা স্টেশনারি বাইক',
          'সপ্তাহে ৩ বার শক্তি প্রশিক্ষণ',
        ];
      }
    }
  };

  const getHealthStatus = () => {
    const trend = getTrend();
    
    if (isNormal && trend === 'stable') {
      return { status: 'good', icon: CheckCircle, color: 'text-green-600' };
    } else if ((isOverweight || isObese) && trend === 'improving') {
      return { status: 'good', icon: CheckCircle, color: 'text-green-600' };
    } else if (isObese || trend === 'declining') {
      return { status: 'warning', icon: AlertCircle, color: 'text-red-600' };
    } else {
      return { status: 'needsAttention', icon: AlertCircle, color: 'text-yellow-600' };
    }
  };

  const healthStatus = getHealthStatus();
  const StatusIcon = healthStatus.icon;

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
            <TrendingUp className="mr-3 text-green-600" size={32} />
            {t.title}
          </h2>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        {/* Current Status */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-800">{t.currentStatus}</h3>
            <div className={`flex items-center ${healthStatus.color}`}>
              <StatusIcon size={24} className="mr-2" />
              <span className="font-medium">
                {healthStatus.status === 'good' ? t.good : 
                 healthStatus.status === 'warning' ? t.warning : t.needsAttention}
              </span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-purple-600">{latestRecord.bmi.toFixed(1)}</p>
              <p className="text-sm text-gray-600">{language === 'en' ? 'Current BMI' : 'বর্তমান বিএমআই'}</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{latestRecord.weight} kg</p>
              <p className="text-sm text-gray-600">{language === 'en' ? 'Weight' : 'ওজন'}</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{latestRecord.age}</p>
              <p className="text-sm text-gray-600">{language === 'en' ? 'Age' : 'বয়স'}</p>
            </div>
            <div>
              <p className="text-lg font-bold text-orange-600">{latestRecord.category}</p>
              <p className="text-sm text-gray-600">{language === 'en' ? 'Category' : 'বিভাগ'}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Dietary Tips */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center mb-6">
            <Apple className="mr-3 text-green-600" size={28} />
            <h3 className="text-xl font-semibold text-gray-800">{t.dietaryTips}</h3>
          </div>
          <ul className="space-y-3">
            {getDietaryRecommendations().map((tip, index) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Exercise Tips */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center mb-6">
            <Activity className="mr-3 text-red-600" size={28} />
            <h3 className="text-xl font-semibold text-gray-800">{t.exerciseTips}</h3>
          </div>
          <ul className="space-y-3">
            {getExerciseRecommendations().map((tip, index) => (
              <li key={index} className="flex items-start">
                <div className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                <span className="text-gray-700">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Health Goals */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-center mb-6">
          <Heart className="mr-3 text-red-500" size={28} />
          <h3 className="text-xl font-semibold text-gray-800">
            {language === 'en' ? 'Health Goals for Bangladesh' : 'বাংলাদেশের জন্য স্বাস্থ্য লক্ষ্য'}
          </h3>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">
              {language === 'en' ? 'Ideal BMI Range' : 'আদর্শ বিএমআই পরিসীমা'}
            </h4>
            <p className="text-2xl font-bold text-green-600">18.5 - 23.0</p>
            <p className="text-sm text-gray-600">
              {language === 'en' ? 'Asian-specific range' : 'এশীয়-নির্দিষ্ট পরিসীমা'}
            </p>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">
              {language === 'en' ? 'Weekly Goal' : 'সাপ্তাহিক লক্ষ্য'}
            </h4>
            <p className="text-2xl font-bold text-blue-600">0.5 kg</p>
            <p className="text-sm text-gray-600">
              {language === 'en' ? 'Safe weight change' : 'নিরাপদ ওজন পরিবর্তন'}
            </p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">
              {language === 'en' ? 'Activity Target' : 'কার্যকলাপের লক্ষ্য'}
            </h4>
            <p className="text-2xl font-bold text-purple-600">150 min</p>
            <p className="text-sm text-gray-600">
              {language === 'en' ? 'Exercise per week' : 'প্রতি সপ্তাহে ব্যায়াম'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthInsights;