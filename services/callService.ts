import { supabase, Call, User } from '@/lib/supabase';

/**
 * Call Service
 * Handles all call-related operations with Supabase
 */

/**
 * Create or get a user in Supabase
 */
export const createUser = async (name: string, role: 'patient' | 'doctor'): Promise<User | null> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .insert([{ name, role }])
      .select()
      .single();

    if (error) throw error;
    return data as User;
  } catch (error) {
    console.error('Error creating user:', error);
    return null;
  }
};

/**
 * Start a call - Patient initiates call to Doctor
 */
export const startCall = async (
  callId: string,
  patientId: string,
  doctorId: string
): Promise<Call | null> => {
  try {
    const { data, error } = await supabase
      .from('calls')
      .insert([
        {
          call_id: callId,
          patient_id: patientId,
          doctor_id: doctorId,
          status: 'calling',
        },
      ])
      .select()
      .single();

    if (error) throw error;
    console.log('Call started:', data);
    return data as Call;
  } catch (error) {
    console.error('Error starting call:', error);
    return null;
  }
};

/**
 * Update call status
 */
export const updateCallStatus = async (
  callId: string,
  status: 'active' | 'ended' | 'rejected'
): Promise<boolean> => {
  try {
    const { error } = await supabase
      .from('calls')
      .update({ status })
      .eq('call_id', callId);

    if (error) throw error;
    console.log('Call status updated:', status);
    return true;
  } catch (error) {
    console.error('Error updating call status:', error);
    return false;
  }
};

/**
 * Subscribe to incoming calls for a doctor
 */
export const subscribeToIncomingCalls = (
  doctorId: string,
  onCallReceived: (call: Call) => void
) => {
  const channel = supabase
    .channel('incoming-calls')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'calls',
        filter: `doctor_id=eq.${doctorId}`,
      },
      (payload) => {
        const newCall = payload.new as Call;
        if (newCall.status === 'calling') {
          console.log('Incoming call:', newCall);
          onCallReceived(newCall);
        }
      }
    )
    .subscribe();

  return channel;
};

/**
 * Get user by ID
 */
export const getUserById = async (userId: string): Promise<User | null> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data as User;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

/**
 * Get all doctors (for testing)
 */
export const getAllDoctors = async (): Promise<User[]> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'doctor');

    if (error) throw error;
    return data as User[];
  } catch (error) {
    console.error('Error getting doctors:', error);
    return [];
  }
};

/**
 * Get all patients (for testing)
 */
export const getAllPatients = async (): Promise<User[]> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('role', 'patient');

    if (error) throw error;
    return data as User[];
  } catch (error) {
    console.error('Error getting patients:', error);
    return [];
  }
};
