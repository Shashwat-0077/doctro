import { COLORS } from '@/constants/colors';
import { useRouter } from 'expo-router';
import { Mic, MicOff, PhoneOff, Video, VideoOff, Volume2 } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function VideoCallScreen() {
    const router = useRouter();
    const [isMicOn, setIsMicOn] = useState(true);
    const [isVideoOn, setIsVideoOn] = useState(true);

    const handleEndCall = () => {
        router.dismissAll();
        router.replace('/(tabs)/Home');
    };

    return (
        <View style={styles.container}>
            {/* Main Video Feed (Doctor) */}
            <Image 
                source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} 
                style={styles.mainVideo} 
                resizeMode="cover"
            />

            {/* Header Overlay */}
            <View style={styles.headerOverlay}>
                <Text style={styles.timerText}>03:49</Text>
            </View>

            {/* Self View (Pip) */}
            <View style={styles.selfViewContainer}>
                <Image 
                    source={{ uri: 'https://randomuser.me/api/portraits/men/1.jpg' }} // Placeholder for self
                    style={styles.selfViewImage} 
                />
                <View style={styles.selfNameTag}>
                    <Text style={styles.selfNameText}>Jay</Text>
                    <Mic size={12} color={COLORS.white} />
                </View>
            </View>

            {/* Controls */}
            <View style={styles.controlsContainer}>
                <TouchableOpacity 
                    style={styles.controlButton} 
                    onPress={() => setIsVideoOn(!isVideoOn)}
                >
                    {isVideoOn ? <Video size={24} color="#333" /> : <VideoOff size={24} color="#333" />}
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.controlButton, styles.micButton]}
                    onPress={() => setIsMicOn(!isMicOn)}
                >
                    {isMicOn ? <Mic size={24} color={COLORS.white} /> : <MicOff size={24} color={COLORS.white} />}
                </TouchableOpacity>

                <TouchableOpacity style={styles.controlButton}>
                    <Volume2 size={24} color="#333" />
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.controlButton, styles.endCallButton]}
                    onPress={handleEndCall}
                >
                    <PhoneOff size={28} color={COLORS.white} />
                </TouchableOpacity>
            </View>

            <View style={styles.footerTag}>
                <Text style={styles.doctorName}>Dr. Prem</Text>
                <Mic size={14} color={COLORS.white} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    mainVideo: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    headerOverlay: {
        position: 'absolute',
        top: 60,
        alignSelf: 'center',
        zIndex: 10,
    },
    timerText: {
        fontSize: 18,
        color: COLORS.white,
        fontWeight: '600',
        textShadowColor: 'rgba(0,0,0,0.5)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    selfViewContainer: {
        position: 'absolute',
        bottom: 160,
        right: 20,
        width: 100,
        height: 140,
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: COLORS.white,
        backgroundColor: '#333',
    },
    selfViewImage: {
        width: '100%',
        height: '100%',
    },
    selfNameTag: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        gap: 4,
    },
    selfNameText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: '600',
    },
    controlsContainer: {
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        paddingHorizontal: 20,
    },
    controlButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    micButton: {
        backgroundColor: '#666', // Dark gray for mic
    },
    endCallButton: {
        backgroundColor: '#FF3B30', // Red
    },
    footerTag: {
        position: 'absolute',
        bottom: 110,
        right: 20,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        gap: 6,
    },
    doctorName: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '600',
    },
});
