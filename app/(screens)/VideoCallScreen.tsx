import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { ZegoUIKitPrebuiltCall, ONE_ON_ONE_VIDEO_CALL_CONFIG } from '@zegocloud/zego-uikit-prebuilt-call-rn';
import { startCall, updateCallStatus, getAllDoctors } from '@/services/callService';

export default function VideoCallScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ 
        role?: string;
        userId?: string;
        userName?: string;
        callId?: string;
    }>();

    // Constants from User
    const AppID = 1203613071;
    const AppSign = "7bcdb007a6ed83f1944ea9c63a3eb898cf49c4c5e15479eb8443b4fb8ad4d2eb";

    // User details from params
    const role = params.role || 'patient';
    const userID = params.userId || String(Math.floor(Math.random() * 100000));
    const userName = params.userName || (role === 'doctor' ? `Dr_${userID}` : `Patient_${userID}`);
    const callID = params.callId || "test_call_id_123";

    useEffect(() => {
        // If patient, automatically start call to a random doctor (for testing)
        const initiateCall = async () => {
            if (role === 'patient') {
                // Get a doctor to call (for testing, just pick the first one)
                const doctors = await getAllDoctors();
                if (doctors.length > 0) {
                    const doctor = doctors[0];
                    console.log('Calling doctor:', doctor.name);
                    await startCall(callID, userID, doctor.id);
                } else {
                    console.log('No doctors found to call');
                }
            }
        };

        initiateCall();
    }, []);

    const handleHangUp = async () => {
        await updateCallStatus(callID, 'ended');
        router.dismissAll();
        router.replace('/(tabs)/Home');
    };

    return (
        <View style={styles.container}>
            <ZegoUIKitPrebuiltCall
                appID={AppID}
                appSign={AppSign}
                userID={userID}
                userName={userName}
                callID={callID}
                
                config={{
                    ...ONE_ON_ONE_VIDEO_CALL_CONFIG,
                    onOnlySelfInRoom: () => {
                        // Auto hangup if only self is in room (optional)
                    },
                    onHangUp: handleHangUp,
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
});
