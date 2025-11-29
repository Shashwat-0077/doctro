import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ZegoUIKitPrebuiltCall, ONE_ON_ONE_VIDEO_CALL_CONFIG } from '@zegocloud/zego-uikit-prebuilt-call-rn';

export default function VideoCallScreen() {
    const router = useRouter();
    const params = useLocalSearchParams<{ role?: string }>();

    // Constants from User
    const AppID = 1203613071;
    const AppSign = "7bcdb007a6ed83f1944ea9c63a3eb898cf49c4c5e15479eb8443b4fb8ad4d2eb";

    // Generate user details based on role
    const role = params.role || 'patient';
    const userID = String(Math.floor(Math.random() * 100000));
    const userName = role === 'doctor' ? `Dr_${userID}` : `Patient_${userID}`;
    const callID = "test_call_id_123"; // Same call ID for both users to join same room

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
                        // router.back(); 
                    },
                    onHangUp: () => {
                        router.dismissAll();
                        router.replace('/(tabs)/Home');
                    },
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
