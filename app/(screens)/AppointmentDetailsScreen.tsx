import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { ChevronDown, ChevronRight, ChevronUp } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { useLocalSearchParams } from 'expo-router';

export default function AppointmentDetailsScreen() {
    const { id } = useLocalSearchParams();
    const bookings = useSelector((state: RootState) => state.bookings.appointments);
    const booking = bookings.find(b => b.id === id) || bookings[0]; // Fallback to first for demo if id not found

    // Accordion State
    const [expandedSections, setExpandedSections] = useState({
        appointment: true,
        symptoms: true,
        coupons: false,
        booking: false,
        report: false,
    });

    const toggleSection = (section: keyof typeof expandedSections) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const renderSectionHeader = (title: string, sectionKey: keyof typeof expandedSections) => (
        <TouchableOpacity 
            style={styles.sectionHeader} 
            onPress={() => toggleSection(sectionKey)}
            activeOpacity={0.7}
        >
            <Text style={styles.sectionTitle}>{title}</Text>
            {expandedSections[sectionKey] ? 
                <ChevronUp size={20} color={COLORS.textSecondary} /> : 
                <ChevronDown size={20} color={COLORS.textSecondary} />
            }
        </TouchableOpacity>
    );

    const renderRow = (label: string, value: string) => (
        <View style={styles.row}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.separator}>:</Text>
            <Text style={styles.value}>{value}</Text>
        </View>
    );

    if (!booking) return null;

    return (
        <View style={styles.container}>
            <CustomHeader title="Appointment Details" />

            <ScrollView contentContainerStyle={styles.content}>
                
                {/* Doctor Profile Card */}
                <View style={styles.profileCard}>
                    <Image source={{ uri: booking.doctorImage }} style={styles.doctorImage} />
                    <View style={styles.doctorInfoRow}>
                        <Text style={styles.doctorLabel}>Doctor name</Text>
                        <Text style={styles.doctorSeparator}>:</Text>
                        <Text style={styles.doctorName}>{booking.doctorName}</Text>
                    </View>
                </View>

                {/* Appointment Details Section */}
                <View style={styles.sectionContainer}>
                    {renderSectionHeader('Appointment Details', 'appointment')}
                    {expandedSections.appointment && (
                        <View style={styles.sectionContent}>
                            {renderRow('Appointment ID', `APPLF${booking.id}10247816`)}
                            {renderRow('Appointment type', booking.type)}
                            {renderRow('Appointment fee', '0 INR')}
                            {renderRow('Duration', '1 min')}
                            {renderRow('Appointment date', booking.date)}
                            {renderRow('Appointment time', booking.time)}
                            {renderRow('Booking Status', booking.status)}
                            {renderRow('Routine status', 'Not assigned')}
                        </View>
                    )}
                </View>

                {/* Symptoms Details Section */}
                <View style={styles.sectionContainer}>
                    {renderSectionHeader('Symptoms Details', 'symptoms')}
                    {expandedSections.symptoms && (
                        <View style={styles.sectionContent}>
                            {renderRow('Symptoms', 'Anxiety')}
                            {renderRow('Description', 'N/A')}
                            {renderRow('Severity', 'Moderate')}
                            {renderRow('symptoms Duration', 'weeks')}
                            {renderRow('sleep pattern', 'N/A')}
                        </View>
                    )}
                </View>

                {/* Coupons Details Section */}
                <View style={styles.sectionContainer}>
                    {renderSectionHeader('Coupons Details', 'coupons')}
                    {expandedSections.coupons && (
                        <View style={styles.sectionContent}>
                            {renderRow('Coupon Code', 'N/A')}
                            {renderRow('Coupon Discount', 'N/A')}
                            {renderRow('Discount amount', '0')}
                        </View>
                    )}
                </View>

                {/* Booking Details Section */}
                <View style={styles.sectionContainer}>
                    {renderSectionHeader('Booking Details', 'booking')}
                    {expandedSections.booking && (
                        <View style={styles.sectionContent}>
                            {renderRow('Booked by', 'Patient')}
                            {renderRow('Booking date', booking.date)}
                            {renderRow('Booking time', booking.time)}
                            {renderRow('Payment date', '29 Jan, 2025')}
                            {renderRow('Payment Time', '01:58 PM')}
                        </View>
                    )}
                </View>

                {/* Medical Report Section */}
                <View style={styles.sectionContainer}>
                    {renderSectionHeader('Medical Report', 'report')}
                    {expandedSections.report && (
                        <View style={styles.sectionContent}>
                            <TouchableOpacity style={styles.attachButton}>
                                <Text style={styles.attachButtonText}>Attach report</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

            </ScrollView>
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
        paddingBottom: 50,
    },
    profileCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 20,
        alignItems: 'center',
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    doctorImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginBottom: 20,
        backgroundColor: '#f0f0f0',
    },
    doctorInfoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'center',
    },
    doctorLabel: {
        fontSize: 14,
        color: COLORS.textSecondary,
        width: 100,
        textAlign: 'right',
    },
    doctorSeparator: {
        fontSize: 14,
        color: COLORS.textSecondary,
        marginHorizontal: 10,
    },
    doctorName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textMain,
        width: 100,
    },
    sectionContainer: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        overflow: 'hidden',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 15,
        backgroundColor: COLORS.white,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textMain,
    },
    sectionContent: {
        padding: 15,
        paddingTop: 0,
    },
    row: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    label: {
        flex: 1,
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    separator: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginHorizontal: 10,
    },
    value: {
        flex: 1.5,
        fontSize: 13,
        fontWeight: '500',
        color: COLORS.textMain,
    },
    attachButton: {
        backgroundColor: '#386641',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    attachButtonText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: '600',
    },
});
