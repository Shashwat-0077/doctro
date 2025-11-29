import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { addBooking } from '@/store/slices/bookingsSlice';
import { deductFunds } from '@/store/slices/walletSlice';
import { useDispatch, useSelector } from 'react-redux';

export default function AppointmentConfirmationScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const { doctor, date, time, consultationType, consultationPrice } = useSelector((state: RootState) => state.appointment);
    const walletBalance = useSelector((state: RootState) => state.wallet.balance);

    const handlePayment = () => {
        // Parse price
        let price = 0;
        if (consultationPrice) {
            price = parseInt(consultationPrice.replace(/[^0-9]/g, ''), 10);
        } else if (doctor?.price) {
            price = parseInt(doctor.price.replace(/[^0-9]/g, ''), 10);
        } else {
            price = 50; // Default fallback
        }

        if (walletBalance >= price) {
            dispatch(deductFunds(price));
            
            // Add to bookings
            dispatch(addBooking({
                id: Date.now().toString(),
                doctorName: doctor?.name || 'Unknown Doctor',
                doctorImage: doctor?.image || '',
                specialization: doctor?.specialization || 'General',
                status: 'Upcoming',
                date: date || 'Today',
                time: time || 'Now',
                type: consultationType || 'Consultation',
            }));

            console.log('Payment Deducted:', price);
            router.push('/(screens)/PaymentSuccessScreen');
        } else {
            alert('Insufficient Balance');
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                
                {/* Summary Card */}
                <View style={styles.card}>
                    {/* Doctor Image with Checkmark */}
                    <View style={styles.imageContainer}>
                        <Image 
                            source={{ uri: doctor?.image }} 
                            style={styles.doctorImage} 
                        />
                        <View style={styles.checkmarkBadge}>
                            <Check size={16} color={COLORS.white} strokeWidth={3} />
                        </View>
                    </View>

                    <Text style={styles.title}>Appointment Confirmed</Text>
                    <Text style={styles.subtitle}>
                        Thank you for choosing our Experts to help guide you
                    </Text>

                    {/* Details List */}
                    <View style={styles.detailsContainer}>
                        <View style={styles.row}>
                            <Text style={styles.label}>Expert</Text>
                            <Text style={styles.value}>{doctor?.name}</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Appointment Date</Text>
                            <Text style={styles.value}>{date}</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Appointment Time</Text>
                            <Text style={styles.value}>{time}</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Consultation Type</Text>
                            <Text style={styles.value} numberOfLines={2}>
                                {consultationType || '-'}
                            </Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Current Wallet Balance</Text>
                            <Text style={styles.value}>₹ {walletBalance}</Text>
                        </View>

                        <View style={styles.row}>
                            <Text style={styles.label}>Consultation Fee</Text>
                            <Text style={styles.value}>
                                {consultationPrice || (doctor?.price ? `₹ ${doctor.price.replace(/[^0-9]/g, '')}` : '₹ 50')}
                            </Text>
                        </View>
                    </View>
                </View>

            </ScrollView>

            {/* Bottom Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.paymentButton}
                    onPress={handlePayment}
                >
                    <Text style={styles.paymentButtonText}>Make payment</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white, // Main background is white
    },
    content: {
        padding: 20,
        paddingTop: 60, // Space for the top part of the card
        paddingBottom: 100,
        alignItems: 'center',
    },
    card: {
        backgroundColor: '#E8F5E9', // Light green card background
        borderRadius: 30,
        width: '100%',
        padding: 20,
        paddingTop: 50, // Space for the image overlap
        alignItems: 'center',
        position: 'relative',
        marginTop: 40, // Push down to allow image to overflow top
    },
    imageContainer: {
        position: 'absolute',
        top: -50,
        alignSelf: 'center',
        zIndex: 1,
    },
    doctorImage: {
        width: 100,
        height: 100,
        borderRadius: 30,
        borderWidth: 4,
        borderColor: '#E8F5E9', // Match card background to blend
    },
    checkmarkBadge: {
        position: 'absolute',
        bottom: -10,
        alignSelf: 'center',
        backgroundColor: '#4CAF50',
        width: 30,
        height: 30,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#E8F5E9',
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: COLORS.textMain,
        marginTop: 10,
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 30,
        paddingHorizontal: 20,
        lineHeight: 20,
    },
    detailsContainer: {
        width: '100%',
        gap: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start', // Align to top for wrapped text
        marginBottom: 5,
    },
    label: {
        fontSize: 15,
        color: COLORS.textSecondary,
        flex: 1, // Allow label to take space but shrink if needed
        marginRight: 10,
    },
    value: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.textMain,
        flex: 1, // Allow value to take remaining space
        textAlign: 'right', // Align text to right
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: COLORS.white,
        padding: 20,
        paddingTop: 20,
        // borderTopLeftRadius: 20,
        // borderTopRightRadius: 20,
        // shadowColor: '#000',
        // shadowOffset: { width: 0, height: -2 },
        // shadowOpacity: 0.05,
        // shadowRadius: 5,
        // elevation: 10,
    },
    paymentButton: {
        backgroundColor: '#386641', // Darker green for button
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    paymentButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
