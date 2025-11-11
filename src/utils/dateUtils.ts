// Date utility functions for Bengali locale

export const getBengaliDate = (date: Date): string => {
  const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const bengaliMonths = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];

  const day = date.getDate();
  const month = date.getMonth();
  const year = date.getFullYear();

  const bengaliDay = day.toString().split('').map(d => bengaliDigits[parseInt(d)]).join('');
  const bengaliYear = year.toString().split('').map(d => bengaliDigits[parseInt(d)]).join('');

  return `${bengaliDay} ${bengaliMonths[month]} ${bengaliYear}`;
};

export const getYesterdayDate = (): Date => {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return yesterday;
};

export const getTodayDate = (): Date => {
  return new Date();
};

export const getTomorrowDate = (): Date => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow;
};

export const formatDateForDB = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const formatDateDisplay = (dateString: string): string => {
  const date = new Date(dateString);
  return getBengaliDate(date);
};

export const getBengaliNumber = (num: number): string => {
  const bengaliDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return num.toString().split('').map(d => bengaliDigits[parseInt(d)] || d).join('');
};
