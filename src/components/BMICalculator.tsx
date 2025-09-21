import React, { useState } from 'react';
import { Calculator, Scale, Ruler, User, Calendar } from 'lucide-react';
import { Language, BMIRecord } from '../App';

interface BMICalculatorProps {
  language: Language;
  onSaveBMI: (record: Omit<BMIRecord, 'id' | 'date'>) => void;
}

const BMICalculator: React.FC<BMICalculatorProps> = ({ language, onSaveBMI }) => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [bmi, setBMI] = useState<number | null>(null);
  const [category, setCategory] = useState('');

  const translations = {
    en: {
      title: 'BMI Calculator',
      subtitle: 'Calculate your Body Mass Index with Asian-specific categories',
      height: 'Height',
      weight: 'Weight',
      age: 'Age',
      years: 'years',
      calculate: 'Calculate BMI',
      result: 'Your BMI Result',
      category: 'Category',
      idealWeight: 'Ideal Weight Range',
      healthTip: 'Health Tip',
      units: 'Units',
      metric: 'Metric (kg/cm)',
      imperial: 'Imperial (lbs/ft)',
      cm: 'cm',
      kg: 'kg',
      ft: 'ft',
      in: 'in',
      lbs: 'lbs',
    },
    bn: {
      title: 'বিএমআই ক্যালকুলেটর',
      subtitle: 'এশীয়-নির্দিষ্ট বিভাগ সহ আপনার বডি মাস ইনডেক্স গণনা করুন',
      height: 'উচ্চতা',
      weight: 'ওজন',
      age: 'বয়স',
      years: 'বছর',
      calculate: 'বিএমআই গণনা করুন',
      result: 'আপনার বিএমআই ফলাফল',
      category: 'বিভাগ',
      idealWeight: 'আদর্শ ওজনের পরিসীমা',
      healthTip: 'স্বাস্থ্য পরামর্শ',
      units: 'একক',
      metric: 'মেট্রিক (কেজি/সেমি)',
      imperial: 'ইম্পেরিয়াল (পাউন্ড/ফুট)',
      cm: 'সেমি',
      kg: 'কেজি',
      ft: 'ফুট',
      in: 'ইঞ্চি',
      lbs: 'পাউন্ড',
    },
  };

  const t = translations[language];

  const getBMICategory = (bmi: number) => {
    // Asian-specific BMI categories
    if (bmi < 18.5) {
      return language === 'en' ? 'Underweight' : 'কম ওজন';
    } else if (bmi < 23) {
      return language === 'en' ? 'Normal weight' : 'স্বাভাবিক ওজন';
    } else if (bmi < 27.5) {
      return language === 'en' ? 'Overweight' : 'অতিরিক্ত ওজন';
    } else {
      return language === 'en' ? 'Obese' : 'স্থূলতা';
    }
  };

  const getCategoryColor = (category: string) => {
    if (category.includes('Underweight') || category.includes('কম ওজন')) return 'text-blue-600';
    if (category.includes('Normal') || category.includes('স্বাভাবিক')) return 'text-green-600';
    if (category.includes('Overweight') || category.includes('অতিরিক্ত')) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthTip = (category: string) => {
    if (language === 'en') {
      if (category.includes('Underweight')) {
        return 'Consider including more nutritious foods like rice, fish, lentils, and vegetables in your diet.';
      } else if (category.includes('Normal')) {
        return 'Maintain your healthy weight with regular exercise and a balanced Bangladeshi diet.';
      } else if (category.includes('Overweight')) {
        return 'Try portion control and include more vegetables, fish, and less oil in your meals.';
      } else {
        return 'Consult a healthcare provider and consider a structured diet with traditional foods.';
      }
    } else {
      if (category.includes('কম ওজন')) {
        return 'ভাত, মাছ, ডাল এবং সবজির মতো পুষ্টিকর খাবার আরো খাওয়ার কথা বিবেচনা করুন।';
      } else if (category.includes('স্বাভাবিক')) {
        return 'নিয়মিত ব্যায়াম এবং সুষম বাঙালি খাবারের সাথে আপনার স্বাস্থ্যকর ওজন বজায় রাখুন।';
      } else if (category.includes('অতিরিক্ত')) {
        return 'অংশ নিয়ন্ত্রণ করুন এবং আরো সবজি, মাছ এবং কম তেল খাবারে অন্তর্ভুক্ত করুন।';
      } else {
        return 'একজন স্বাস্থ্যসেবা প্রদানকারীর সাথে পরামর্শ করুন এবং ঐতিহ্যবাহী খাবারের সাথে একটি কাঠামোগত খাদ্য বিবেচনা করুন।';
      }
    }
  };

  const calculateIdealWeight = (heightValue: number) => {
    // Using Hamwi formula adjusted for Asian populations
    const baseWeight = unit === 'metric' ? 
      (heightValue > 152 ? 48 + (heightValue - 152) * 0.9 * 0.5 : 48) :
      (heightValue > 60 ? 106 + (heightValue - 60) * 6 * 0.9 : 106);
    
    const lower = Math.round(baseWeight * 0.9);
    const upper = Math.round(baseWeight * 1.1);
    
    return unit === 'metric' ? 
      `${lower}-${upper} ${t.kg}` : 
      `${lower}-${upper} ${t.lbs}`;
  };

  const handleCalculate = () => {
    const heightValue = parseFloat(height);
    const weightValue = parseFloat(weight);
    const ageValue = parseInt(age);

    if (!heightValue || !weightValue || !ageValue) return;

    let bmiValue: number;

    if (unit === 'metric') {
      const heightInMeters = heightValue / 100;
      bmiValue = weightValue / (heightInMeters * heightInMeters);
    } else {
      bmiValue = (weightValue / (heightValue * heightValue)) * 703;
    }

    const categoryValue = getBMICategory(bmiValue);
    
    setBMI(bmiValue);
    setCategory(categoryValue);

    // Save to history
    onSaveBMI({
      height: heightValue,
      weight: weightValue,
      bmi: bmiValue,
      category: categoryValue,
      age: ageValue,
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center">
            <Calculator className="mr-3 text-green-600" size={32} />
            {t.title}
          </h2>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            {/* Units Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.units}
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="metric"
                    checked={unit === 'metric'}
                    onChange={(e) => setUnit(e.target.value as 'metric' | 'imperial')}
                    className="mr-2 text-green-600"
                  />
                  {t.metric}
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="imperial"
                    checked={unit === 'imperial'}
                    onChange={(e) => setUnit(e.target.value as 'metric' | 'imperial')}
                    className="mr-2 text-green-600"
                  />
                  {t.imperial}
                </label>
              </div>
            </div>

            {/* Height */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Ruler className="inline mr-2" size={16} />
                {t.height}
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder={unit === 'metric' ? '170' : '5.7'}
                  step={unit === 'metric' ? '1' : '0.1'}
                />
                <span className="absolute right-3 top-3 text-gray-500">
                  {unit === 'metric' ? t.cm : t.ft}
                </span>
              </div>
            </div>

            {/* Weight */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Scale className="inline mr-2" size={16} />
                {t.weight}
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder={unit === 'metric' ? '65' : '143'}
                  step="0.1"
                />
                <span className="absolute right-3 top-3 text-gray-500">
                  {unit === 'metric' ? t.kg : t.lbs}
                </span>
              </div>
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="inline mr-2" size={16} />
                {t.age}
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  placeholder="25"
                />
                <span className="absolute right-3 top-3 text-gray-500">
                  {t.years}
                </span>
              </div>
            </div>

            <button
              onClick={handleCalculate}
              disabled={!height || !weight || !age}
              className="w-full bg-gradient-to-r from-green-600 to-red-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-700 hover:to-red-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t.calculate}
            </button>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {bmi && (
              <div className="bg-gradient-to-r from-green-50 to-red-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{t.result}</h3>
                
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-800 mb-2">
                      {bmi.toFixed(1)}
                    </div>
                    <div className={`text-lg font-semibold ${getCategoryColor(category)}`}>
                      {category}
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">{t.idealWeight}:</p>
                    <p className="text-green-600 font-semibold">
                      {calculateIdealWeight(parseFloat(height))}
                    </p>
                  </div>

                  <div className="border-t pt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">{t.healthTip}:</p>
                    <p className="text-sm text-gray-600">
                      {getHealthTip(category)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {!bmi && (
              <div className="bg-gray-50 p-6 rounded-lg text-center">
                <Calculator size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">
                  {language === 'en' 
                    ? 'Enter your details to calculate BMI' 
                    : 'বিএমআই গণনা করতে আপনার বিবরণ লিখুন'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;