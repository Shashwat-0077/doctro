import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { useRouter } from 'expo-router';
import { Check, Wallet } from 'lucide-react-native';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';

export default function PaymentSuccessScreen() {
    const router = useRouter();
    const { doctor, consultationType, consultationPrice } = useSelector((state: RootState) => state.appointment);
    const walletBalance = useSelector((state: RootState) => state.wallet.balance);

    const handleCheckBookings = () => {
        // Navigate to Bookings
        router.push('/(screens)/MyBookingsScreen');
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                
                {/* Doctor Image with Checkmark */}
                <View style={styles.imageContainer}>
                    <Image 
                        source={{ uri: doctor?.image }} 
                        style={styles.doctorImage} 
                    />
                    <View style={styles.checkmarkBadge}>
                        <Check size={24} color={COLORS.white} strokeWidth={3} />
                    </View>
                </View>

                {/* Success Message */}
                <Text style={styles.paidText}>
                    Paid {consultationPrice || (doctor?.price ? `₹${doctor.price.replace(/[^0-9]/g, '')}` : '₹50')}
                </Text>
                <Text style={styles.successText}>
                    {consultationType ? consultationType.charAt(0).toUpperCase() + consultationType.slice(1) + ' Consultation' : 'Consultation'} Booked Successfully
                </Text>

                {/* Wallet Info */}
                <View style={styles.walletContainer}>
                    <Wallet size={32} color={COLORS.textSecondary} strokeWidth={1.5} />
                    <Text style={styles.walletLabel}>Available Balance</Text>
                    <Text style={styles.walletBalance}>₹ {walletBalance}</Text>
                </View>

            </View>

            {/* Bottom Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.checkBookingsButton}
                    onPress={handleCheckBookings}
                >
                    <Text style={styles.checkBookingsButtonText}>Check Bookings</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E8F5E9', // Light green background for the whole screen
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 40,
    },
    imageContainer: {
        marginBottom: 30,
        position: 'relative',
    },
    doctorImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: COLORS.white,
    },
    checkmarkBadge: {
        position: 'absolute',
        bottom: -5,
        alignSelf: 'center',
        backgroundColor: '#4CAF50',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#E8F5E9', // Match background
    },
    paidText: {
        fontSize: 28,
        fontWeight: '600',
        color: '#2E7D32', // Darker green
        marginBottom: 10,
    },
    successText: {
        fontSize: 16,
        color: '#388E3C',
        textAlign: 'center',
        marginBottom: 50,
        lineHeight: 22,
    },
    walletContainer: {
        alignItems: 'center',
        gap: 8,
    },
    walletLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginTop: 5,
    },
    walletBalance: {
        fontSize: 32,
        fontWeight: '700',
        color: COLORS.textMain,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        paddingBottom: 30,
    },
    checkBookingsButton: {
        backgroundColor: '#386641', // Dark green button
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    checkBookingsButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
