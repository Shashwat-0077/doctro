import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { setDate } from '@/store/slices/appointmentSlice';
import { useRouter } from 'expo-router';
import { Calendar } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

// ... (getNextDays helper)
const getNextDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 12; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        days.push({
            id: i,
            date: date.getDate(),
            month: date.toLocaleString('default', { month: 'short' }),
            day: date.toLocaleString('default', { weekday: 'long' }),
            fullDate: date,
        });
    }
    return days;
};

const DATES = getNextDays();

export default function DateSelectionScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const [selectedDateIndex, setSelectedDateIndex] = useState<number>(0);

    const doctor = useSelector((state: RootState) => state.appointment.doctor);

    const selectedDate = DATES[selectedDateIndex];
    const formattedSelectedDate = `${selectedDate.date.toString().padStart(2, '0')} ${selectedDate.month} ${selectedDate.fullDate.getFullYear()}`;

    const handleConfirm = () => {
        dispatch(setDate(formattedSelectedDate));
        router.push('/(screens)/TimeSelectionScreen');
    };

    return (
        <View style={styles.container}>
            <CustomHeader title="Choose Date" />

            <ScrollView contentContainerStyle={styles.content}>
                {/* Progress Bar */}
                <View style={styles.progressBar}>
                    <View style={[styles.progressSegment, styles.activeSegment]} />
                    <View style={styles.progressSegment} />
                    <View style={styles.progressSegment} />
                </View>

                {/* Doctor Info */}
                {doctor && (
                    <View style={styles.doctorContainer}>
                        <Image
                            source={{ uri: doctor.image }}
                            style={styles.doctorImage}
                        />
                        <View>
                            <Text style={styles.doctorName}>{doctor.name}</Text>
                            <Text style={styles.doctorSpec}>{doctor.specialization}</Text>
                        </View>
                    </View>
                )}

                <Text style={styles.sectionTitle}>Pick Appointment Date</Text>

                {/* Date Grid */}
                <View style={styles.dateGrid}>
                    {DATES.map((item, index) => {
                        const isSelected = selectedDateIndex === index;
                        return (
                            <TouchableOpacity
                                key={item.id}
                                style={[
                                    styles.dateCard,
                                    isSelected && styles.selectedDateCard,
                                ]}
                                onPress={() => setSelectedDateIndex(index)}
                                activeOpacity={0.7}
                            >
                                <Text style={[styles.dateText, isSelected && styles.selectedText]}>
                                    {item.date} {item.month}
                                </Text>
                                <Text style={[styles.dayText, isSelected && styles.selectedText]}>
                                    {item.day}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>

            {/* Bottom Action */}
            <View style={styles.footer}>
                <View style={styles.selectedDateDisplay}>
                    <Calendar size={20} color={COLORS.primaryDark} />
                    <Text style={styles.selectedDateText}>{formattedSelectedDate}</Text>
                </View>

                <TouchableOpacity
                    style={styles.confirmButton}
                    onPress={handleConfirm}
                >
                    <Text style={styles.confirmButtonText}>Confirm Date</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        padding: 20,
        paddingBottom: 100, // Space for footer
    },
    progressBar: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 25,
    },
    progressSegment: {
        flex: 1,
        height: 4,
        backgroundColor: '#E0E0E0',
        borderRadius: 2,
    },
    activeSegment: {
        backgroundColor: COLORS.primaryDark,
    },
    doctorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 25,
        gap: 15,
    },
    doctorImage: {
        width: 50,
        height: 50,
        borderRadius: 10,
        backgroundColor: '#f0f0f0',
    },
    doctorName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textMain,
        marginBottom: 2,
    },
    doctorSpec: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textMain,
        marginBottom: 15,
    },
    dateGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 12,
    },
    dateCard: {
        width: '30%', // 3 items per row approx
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    selectedDateCard: {
        backgroundColor: COLORS.primaryDark,
    },
    dateText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textMain,
        marginBottom: 4,
    },
    dayText: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    selectedText: {
        color: COLORS.white,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: COLORS.white,
        padding: 20,
        paddingTop: 10,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 10,
    },
    selectedDateDisplay: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#E8F5E9', // Light green bg
        paddingVertical: 10,
        borderRadius: 8,
        marginBottom: 15,
        gap: 8,
    },
    selectedDateText: {
        color: COLORS.primaryDark,
        fontWeight: '600',
        fontSize: 14,
    },
    confirmButton: {
        backgroundColor: COLORS.primaryDark,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    confirmButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
