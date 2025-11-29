import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://nzvnbbjdgpeefvcqkukn.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im56dm5iYmpkZ3BlZWZ2Y3FrdWtuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ0MzE4MzQsImV4cCI6MjA4MDAwNzgzNH0.mgR3tCoXDV5IGHb8LL1VpSXdRN_QVnoJQonedV8s2qk';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
  },
});

export type User = {
  id: string;
  name: string;
  role: 'patient' | 'doctor';
  device_token?: string;
  created_at: string;
};

export type Call = {
  id: string;
  call_id: string;
  patient_id: string;
  doctor_id: string;
  status: 'calling' | 'active' | 'ended' | 'rejected';
  created_at: string;
};
