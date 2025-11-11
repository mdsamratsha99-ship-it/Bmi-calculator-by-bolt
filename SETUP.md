# ব্যাটিং বোনাস আবেদন সিস্টেম - সেটআপ গাইড

## 🚀 প্রজেক্ট সম্পর্কে

এটি একটি সম্পূর্ণ ব্যাটিং বোনাস আবেদন ম্যানেজমেন্ট সিস্টেম যেখানে:
- ইউজাররা তাদের দৈনিক ব্যাটিং বোনাস আবেদন করতে পারে
- এডমিন প্যানেল থেকে সকল আবেদন ম্যানেজ করা যায়
- ইউজার ম্যানেজমেন্ট সিস্টেম
- তারিখ অনুযায়ী আবেদন গ্রুপিং
- স্ক্রিনশট আপলোড এবং ভিউ

## 📋 প্রয়োজনীয় জিনিস

1. Node.js (v18 বা তার উপরে)
2. Supabase অ্যাকাউন্ট (ফ্রি)

## 🔧 Supabase সেটআপ

### ১. Supabase প্রজেক্ট তৈরি করুন

1. [Supabase](https://supabase.com) এ যান এবং সাইন আপ করুন
2. "New Project" ক্লিক করুন
3. প্রজেক্টের নাম দিন এবং পাসওয়ার্ড সেট করুন
4. Region সিলেক্ট করুন (Singapore বা Mumbai বাংলাদেশের জন্য ভালো)

### ২. ডাটাবেস টেবিল তৈরি করুন

Supabase SQL Editor এ গিয়ে নিচের SQL কোড রান করুন:

\`\`\`sql
-- Users Table
CREATE TABLE users (
  uid TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  bkash_number TEXT NOT NULL,
  nagad_number TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Bonus Applications Table
CREATE TABLE bonus_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  uid TEXT NOT NULL REFERENCES users(uid) ON DELETE CASCADE,
  betting_date DATE NOT NULL,
  betting_amount DECIMAL(10, 2) NOT NULL,
  screenshot_url TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'completed', 'cancelled')),
  cancellation_reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  UNIQUE(uid, betting_date)
);

-- Create indexes for better performance
CREATE INDEX idx_bonus_applications_uid ON bonus_applications(uid);
CREATE INDEX idx_bonus_applications_betting_date ON bonus_applications(betting_date);
CREATE INDEX idx_bonus_applications_status ON bonus_applications(status);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE bonus_applications ENABLE ROW LEVEL SECURITY;

-- Create policies to allow all operations (for development)
-- In production, you should create more restrictive policies
CREATE POLICY "Allow all operations on users" ON users FOR ALL USING (true);
CREATE POLICY "Allow all operations on bonus_applications" ON bonus_applications FOR ALL USING (true);
\`\`\`

### ৩. Storage Bucket তৈরি করুন

1. Supabase Dashboard এ "Storage" সেকশনে যান
2. "Create a new bucket" ক্লিক করুন
3. Bucket name: `bonus-screenshots`
4. Public bucket: ✅ চেক করুন (যাতে স্ক্রিনশট দেখা যায়)
5. "Create bucket" ক্লিক করুন

### ৪. API Keys কপি করুন

1. Supabase Dashboard এ "Settings" > "API" এ যান
2. "Project URL" কপি করুন
3. "anon public" key কপি করুন

## 🛠️ লোকাল সেটআপ

### ১. Environment Variables সেট করুন

\`\`\`bash
# .env.example ফাইল কপি করুন
cp .env.example .env

# .env ফাইল এডিট করুন এবং আপনার Supabase credentials যোগ করুন
\`\`\`

`.env` ফাইলে:
\`\`\`
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
\`\`\`

### ২. Dependencies ইনস্টল করুন

\`\`\`bash
npm install
\`\`\`

### ৩. Development Server চালু করুন

\`\`\`bash
npm run dev
\`\`\`

## 🎯 ব্যবহার নির্দেশনা

### ইউজার সাইড

1. ব্রাউজারে `http://localhost:5173` খুলুন
2. আজকের তারিখ এবং গতকালের তারিখ দেখতে পাবেন
3. UID, ব্যাটিং পরিমাণ এবং স্ক্রিনশট দিয়ে ফর্ম পূরণ করুন
4. "আবেদন জমা দিন" ক্লিক করুন

**নোট:** শুধুমাত্র রেজিস্টার্ড UID দিয়ে আবেদন করা যাবে। প্রথমে এডমিন প্যানেল থেকে ইউজার যোগ করতে হবে।

### এডমিন প্যানেল

1. উপরের ডান কোণে "🔐 এডমিন লগইন" বাটনে ক্লিক করুন
2. পাসওয়ার্ড: `admin123` (ডেমো পাসওয়ার্ড)
3. এডমিন ড্যাশবোর্ডে দুটি ট্যাব আছে:
   - **বোনাস আবেদনসমূহ**: সকল আবেদন দেখুন, Complete/Cancel করুন
   - **ইউজার ম্যানেজমেন্ট**: নতুন ইউজার যোগ করুন, সম্পাদনা করুন, মুছুন

### প্রথম ইউজার যোগ করা

1. এডমিন প্যানেলে লগইন করুন
2. "👥 ইউজার ম্যানেজমেন্ট" ট্যাবে যান
3. "➕ নতুন ইউজার যোগ করুন" ক্লিক করুন
4. UID, ইউজারনেম, বিকাশ নাম্বার, নগদ নাম্বার দিন
5. "যোগ করুন" ক্লিক করুন

## 🔒 সিকিউরিটি নোট

**গুরুত্বপূর্ণ:** এই ডেমো ভার্সনে সিম্পল পাসওয়ার্ড অথেন্টিকেশন ব্যবহার করা হয়েছে। প্রোডাকশনে ব্যবহারের জন্য:

1. Supabase Auth ব্যবহার করুন
2. পাসওয়ার্ড হ্যাশিং ইমপ্লিমেন্ট করুন
3. JWT টোকেন ব্যবহার করুন
4. Row Level Security (RLS) policies আরো রেস্ট্রিক্টিভ করুন

## 📱 ফিচারসমূহ

### ইউজার সাইড
- ✅ বাংলা ভাষায় সম্পূর্ণ ইন্টারফেস
- ✅ তারিখ অনুযায়ী বোনাস আবেদন
- ✅ স্ক্রিনশট আপলোড এবং প্রিভিউ
- ✅ ডুপ্লিকেট আবেদন প্রতিরোধ
- ✅ রিয়েল-টাইম ভ্যালিডেশন
- ✅ সুন্দর নোটিশ বোর্ড

### এডমিন প্যানেল
- ✅ তারিখ অনুযায়ী আবেদন গ্রুপিং
- ✅ স্ক্রিনশট ভিউ
- ✅ Complete/Cancel স্ট্যাটাস আপডেট
- ✅ Cancel এর কারণ যোগ করা
- ✅ ইউজার CRUD অপারেশন
- ✅ রেসপন্সিভ ডিজাইন

## 🚀 Production Deployment

### Vercel এ Deploy করুন

1. GitHub এ প্রজেক্ট পুশ করুন
2. [Vercel](https://vercel.com) এ যান
3. "Import Project" ক্লিক করুন
4. GitHub repository সিলেক্ট করুন
5. Environment Variables যোগ করুন:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. "Deploy" ক্লিক করুন

## 🐛 সমস্যা সমাধান

### "User not found" error
- এডমিন প্যানেল থেকে ইউজার যোগ করুন

### স্ক্রিনশট আপলোড হচ্ছে না
- Supabase Storage bucket `bonus-screenshots` তৈরি করেছেন কিনা চেক করুন
- Bucket public করা আছে কিনা দেখুন

### Database connection error
- `.env` ফাইলে সঠিক credentials দিয়েছেন কিনা চেক করুন
- Supabase প্রজেক্ট active আছে কিনা দেখুন

## 📞 সাপোর্ট

কোনো সমস্যা হলে Supabase documentation দেখুন: https://supabase.com/docs

## 🎉 সম্পন্ন!

এখন আপনার ব্যাটিং বোনাস আবেদন সিস্টেম সম্পূর্ণভাবে কাজ করার জন্য প্রস্তুত!
