import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { useRouter } from 'expo-router';
import { Bell } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function NoAnswerScreen() {
    const router = useRouter();

    const handleStartChat = () => {
        // Navigate to chat or back
        router.back();
    };

    const handleSeeMoreExperts = () => {
        router.replace('/(screens)/DoctorListingScreen');
    };

    return (
        <View style={styles.container}>
            <CustomHeader title="" style={{ backgroundColor: 'transparent' }} />
            
            <View style={styles.content}>
                <Image 
                    source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} 
                    style={styles.doctorImage} 
                />
                <Text style={styles.doctorName}>Dr. Prem</Text>
                <Text style={styles.doctorSpec}>Male-Female Infertility</Text>

                <Text style={styles.statusText}>No Answer</Text>

                <View style={styles.notificationCard}>
                    <View style={styles.bellIconContainer}>
                        <Bell size={24} color={COLORS.white} />
                    </View>
                    <Text style={styles.notificationText}>
                        Tap on the <Text style={{ fontWeight: '700' }}>bell</Text> icon to get notified when Dr. Prem is online
                    </Text>
                </View>

                <View style={styles.dividerContainer}>
                    <View style={styles.divider} />
                    <Text style={styles.orText}>or</Text>
                    <View style={styles.divider} />
                </View>

            </View>

            <View style={styles.bottomCard}>
                <Text style={styles.bottomCardText}>
                    Start a <Text style={{ color: '#386641', fontWeight: '700' }}>Chat Consultation</Text> with Dr. Prem or consult another expert now.
                </Text>

                <View style={styles.buttonRow}>
                    <TouchableOpacity onPress={handleSeeMoreExperts}>
                        <Text style={styles.seeMoreText}>See More Experts</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.startChatButton}
                        onPress={handleStartChat}
                    >
                        <Text style={styles.startChatButtonText}>Start Chat</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    content: {
        alignItems: 'center',
        padding: 20,
        flex: 1,
    },
    doctorImage: {
        width: 100,
        height: 100,
        borderRadius: 20,
        marginTop: 20,
        marginBottom: 15,
    },
    doctorName: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textMain,
        marginBottom: 5,
    },
    doctorSpec: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginBottom: 30,
    },
    statusText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#386641', // Green
        marginBottom: 20,
    },
    notificationCard: {
        backgroundColor: '#FFF8E1', // Light yellow
        borderRadius: 20,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        width: '100%',
    },
    bellIconContainer: {
        backgroundColor: '#386641',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    notificationText: {
        fontSize: 13,
        color: '#5D4037',
        flex: 1,
        lineHeight: 18,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '60%',
        marginTop: 100,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    orText: {
        marginHorizontal: 10,
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    bottomCard: {
        margin: 20,
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: COLORS.white,
    },
    bottomCardText: {
        fontSize: 14,
        color: COLORS.textMain,
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 20,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    seeMoreText: {
        fontSize: 14,
        color: '#386641',
        fontWeight: '600',
    },
    startChatButton: {
        backgroundColor: '#386641',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 10,
    },
    startChatButtonText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '600',
    },
});
