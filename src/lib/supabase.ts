import { createClient } from '@supabase/supabase-js';

// Supabase configuration
// Note: Replace these with your actual Supabase credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database Types
export interface User {
  uid: string;
  username: string;
  bkash_number: string;
  nagad_number: string;
  created_at?: string;
}

export interface BonusApplication {
  id?: string;
  uid: string;
  betting_date: string;
  betting_amount: number;
  screenshot_url: string;
  status: 'pending' | 'completed' | 'cancelled';
  cancellation_reason?: string;
  created_at?: string;
  user?: User;
}

export interface AdminUser {
  id?: string;
  email: string;
  password_hash?: string;
}

// Helper functions
export const uploadScreenshot = async (file: File, uid: string, date: string): Promise<string> => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${uid}_${date}_${Date.now()}.${fileExt}`;
  const filePath = `screenshots/${fileName}`;

  const { data, error } = await supabase.storage
    .from('bonus-screenshots')
    .upload(filePath, file);

  if (error) {
    throw error;
  }

  const { data: urlData } = supabase.storage
    .from('bonus-screenshots')
    .getPublicUrl(filePath);

  return urlData.publicUrl;
};

export const checkDuplicateApplication = async (uid: string, bettingDate: string): Promise<boolean> => {
  const { data, error } = await supabase
    .from('bonus_applications')
    .select('id')
    .eq('uid', uid)
    .eq('betting_date', bettingDate)
    .single();

  return !!data;
};

export const getUserByUid = async (uid: string): Promise<User | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('uid', uid)
    .single();

  if (error) return null;
  return data;
};

export const createBonusApplication = async (application: Omit<BonusApplication, 'id' | 'created_at' | 'user'>): Promise<BonusApplication | null> => {
  const { data, error } = await supabase
    .from('bonus_applications')
    .insert([application])
    .select()
    .single();

  if (error) {
    console.error('Error creating application:', error);
    return null;
  }
  return data;
};

export const getAllApplications = async (): Promise<BonusApplication[]> => {
  const { data, error } = await supabase
    .from('bonus_applications')
    .select(`
      *,
      user:users(*)
    `)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching applications:', error);
    return [];
  }
  return data || [];
};

export const updateApplicationStatus = async (
  id: string,
  status: 'completed' | 'cancelled',
  cancellationReason?: string
): Promise<boolean> => {
  const updateData: any = { status };
  if (cancellationReason) {
    updateData.cancellation_reason = cancellationReason;
  }

  const { error } = await supabase
    .from('bonus_applications')
    .update(updateData)
    .eq('id', id);

  return !error;
};

export const getAllUsers = async (): Promise<User[]> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching users:', error);
    return [];
  }
  return data || [];
};

export const createUser = async (user: Omit<User, 'created_at'>): Promise<User | null> => {
  const { data, error } = await supabase
    .from('users')
    .insert([user])
    .select()
    .single();

  if (error) {
    console.error('Error creating user:', error);
    return null;
  }
  return data;
};

export const updateUser = async (uid: string, updates: Partial<User>): Promise<boolean> => {
  const { error } = await supabase
    .from('users')
    .update(updates)
    .eq('uid', uid);

  return !error;
};

export const deleteUser = async (uid: string): Promise<boolean> => {
  const { error } = await supabase
    .from('users')
    .delete()
    .eq('uid', uid);

  return !error;
};
