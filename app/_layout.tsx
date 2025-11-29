import { Stack, useRouter } from 'expo-router';
import { Provider, useSelector } from 'react-redux';
import { store, RootState } from '@/store';
import { useEffect, useState } from 'react';
import { subscribeToIncomingCalls, updateCallStatus } from '@/services/callService';
import { Call } from '@/lib/supabase';
import IncomingCallModal from '@/components/IncomingCallModal';

function AppContent() {
  const router = useRouter();
  const currentUser = useSelector((state: RootState) => state.user.currentUser);
  const [incomingCall, setIncomingCall] = useState<Call | null>(null);
  const [showIncomingCall, setShowIncomingCall] = useState(false);

  useEffect(() => {
    // Only subscribe to incoming calls if user is a doctor
    if (currentUser && currentUser.role === 'doctor') {
      console.log('Subscribing to incoming calls for doctor:', currentUser.id);
      
      const channel = subscribeToIncomingCalls(currentUser.id, (call) => {
        console.log('Received incoming call:', call);
        setIncomingCall(call);
        setShowIncomingCall(true);
      });

      return () => {
        channel.unsubscribe();
      };
    }
  }, [currentUser]);

  const handleAcceptCall = async (call: Call) => {
    setShowIncomingCall(false);
    await updateCallStatus(call.call_id, 'active');
    
    // Navigate to video call
    router.push({
      pathname: '/(screens)/VideoCallScreen',
      params: {
        role: 'doctor',
        userId: currentUser?.id,
        userName: currentUser?.name,
        callId: call.call_id,
      },
    });
  };

  const handleRejectCall = () => {
    setShowIncomingCall(false);
    setIncomingCall(null);
  };

  return (
    <>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(screens)" options={{ headerShown: false }} />
      </Stack>
      
      <IncomingCallModal
        call={incomingCall}
        visible={showIncomingCall}
        onAccept={handleAcceptCall}
        onReject={handleRejectCall}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}
