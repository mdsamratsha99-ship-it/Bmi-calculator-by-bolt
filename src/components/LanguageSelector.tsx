import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../App';

interface LanguageSelectorProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ language, setLanguage }) => {
  return (
    <div className="flex items-center space-x-2">
      <Globe size={20} />
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        className="bg-white/20 text-white border border-white/30 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
      >
        <option value="en" className="text-gray-800">English</option>
        <option value="bn" className="text-gray-800">বাংলা</option>
      </select>
    </div>
  );
};

export default LanguageSelector;