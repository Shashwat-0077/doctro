import { COLORS } from '@/constants/colors';
import { useRouter } from 'expo-router';
import { Mic, MicOff, PhoneOff, Video, VideoOff, Volume2 } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function RingingScreen() {
    const router = useRouter();
    const [isMicOn, setIsMicOn] = useState(true);
    const [isVideoOn, setIsVideoOn] = useState(true);

    useEffect(() => {
        // Simulate ringing duration
        const timer = setTimeout(() => {
            // Randomly decide if picked up or not for demo purposes
            // For now, let's default to "Picked Up" to show the call screen
            // You can change this to Math.random() > 0.5
            const isPickedUp = true; 

            if (isPickedUp) {
                router.replace('/(screens)/VideoCallScreen');
            } else {
                router.replace('/(screens)/NoAnswerScreen');
            }
        }, 3000); // 3 seconds ringing

        return () => clearTimeout(timer);
    }, []);

    const handleEndCall = () => {
        router.back();
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.ringingText}>Ringing...</Text>
                
                <View style={styles.doctorContainer}>
                    <Image 
                        source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} 
                        style={styles.doctorImage} 
                    />
                </View>
            </View>

            {/* Call Controls */}
            <View style={styles.controlsContainer}>
                <TouchableOpacity 
                    style={styles.controlButton} 
                    onPress={() => setIsVideoOn(!isVideoOn)}
                >
                    {isVideoOn ? <VideoOff size={24} color={COLORS.white} /> : <Video size={24} color={COLORS.white} />}
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.controlButton}
                    onPress={() => setIsMicOn(!isMicOn)}
                >
                    {isMicOn ? <Mic size={24} color={COLORS.white} /> : <MicOff size={24} color={COLORS.white} />}
                </TouchableOpacity>

                <TouchableOpacity style={[styles.controlButton, styles.speakerButton]}>
                    <Volume2 size={24} color={COLORS.white} />
                </TouchableOpacity>

                <TouchableOpacity 
                    style={[styles.controlButton, styles.endCallButton]}
                    onPress={handleEndCall}
                >
                    <PhoneOff size={28} color={COLORS.white} />
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <View style={styles.smallMicIcon}>
                     <Mic size={16} color={COLORS.white} />
                </View>
                <Text style={styles.doctorName}>Dr. Prem</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4A5D4B', // Muted green background from image
        justifyContent: 'space-between',
        paddingVertical: 60,
    },
    content: {
        alignItems: 'center',
        marginTop: 40,
    },
    ringingText: {
        fontSize: 20,
        color: COLORS.white,
        fontWeight: '500',
        marginBottom: 100,
    },
    doctorContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    doctorImage: {
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 2,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    controlsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 40,
    },
    controlButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    speakerButton: {
        backgroundColor: COLORS.white,
    },
    endCallButton: {
        backgroundColor: '#FF3B30', // Red
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        backgroundColor: 'rgba(0,0,0,0.3)',
        alignSelf: 'center',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },
    smallMicIcon: {
        // padding: 4,
    },
    doctorName: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
