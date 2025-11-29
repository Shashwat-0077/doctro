import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { setTime } from '@/store/slices/appointmentSlice';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const TIME_SLOTS = {
    Morning: ['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
    Afternoon: ['12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'],
    Evening: ['05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM'],
};

export default function TimeSelectionScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const [selectedSlot, setSelectedSlot] = useState<{ period: string, time: string } | null>(null);

    const doctor = useSelector((state: RootState) => state.appointment.doctor);
    const consultationType = useSelector((state: RootState) => state.appointment.consultationType);

    const handleConfirm = () => {
        if (selectedSlot) {
            dispatch(setTime(selectedSlot.time));
            router.push('/(screens)/ConcernDetailsScreen');
        }
    };

    return (
        <View style={styles.container}>
            <CustomHeader title="Choose Time Slot" />

            <ScrollView contentContainerStyle={styles.content}>
                {/* Progress Bar */}
                <View style={styles.progressBar}>
                    <View style={[styles.progressSegment, styles.activeSegment]} />
                    <View style={[styles.progressSegment, styles.activeSegment]} />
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
                            <Text style={styles.consultType}>{consultationType} - {doctor.price}</Text>
                        </View>
                    </View>
                )}

                <Text style={styles.sectionTitle}>Pick a time slot</Text>

                {/* Time Slots */}
                {Object.entries(TIME_SLOTS).map(([period, slots]) => (
                    <View key={period} style={styles.periodContainer}>
                        <Text style={styles.periodTitle}>{period}</Text>
                        <View style={styles.slotsGrid}>
                            {slots.map((time, index) => {
                                const isSelected = selectedSlot?.period === period && selectedSlot?.time === time;
                                return (
                                    <TouchableOpacity
                                        key={`${period}-${index}`}
                                        style={[
                                            styles.timeSlot,
                                            isSelected && styles.selectedTimeSlot,
                                        ]}
                                        onPress={() => setSelectedSlot({ period, time })}
                                        activeOpacity={0.7}
                                    >
                                        <Text style={[styles.timeText, isSelected && styles.selectedTimeText]}>
                                            {time}
                                        </Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* Bottom Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.confirmButton, !selectedSlot && styles.disabledButton]}
                    disabled={!selectedSlot}
                    onPress={handleConfirm}
                >
                    <Text style={styles.confirmButtonText}>Confirm Appointment</Text>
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
        paddingBottom: 100,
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
        marginBottom: 2,
    },
    consultType: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textMain,
        marginBottom: 20,
    },
    periodContainer: {
        marginBottom: 20,
    },
    periodTitle: {
        fontSize: 14,
        color: COLORS.textMain,
        marginBottom: 12,
    },
    slotsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    timeSlot: {
        width: '30%',
        backgroundColor: '#F5F5F5',
        borderRadius: 12,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    selectedTimeSlot: {
        backgroundColor: COLORS.primaryDark,
    },
    timeText: {
        fontSize: 13,
        color: COLORS.textMain,
    },
    selectedTimeText: {
        color: COLORS.white,
        fontWeight: '600',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: COLORS.white,
        padding: 20,
        paddingTop: 20,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 10,
    },
    confirmButton: {
        backgroundColor: COLORS.primaryDark,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    disabledButton: {
        opacity: 0.5,
    },
    confirmButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
