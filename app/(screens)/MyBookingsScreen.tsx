import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { useRouter } from 'expo-router';
import { Calendar, ChevronRight, Clock, Filter } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';

export default function MyBookingsScreen() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'Appointments' | 'Orders'>('Appointments');
    const bookings = useSelector((state: RootState) => state.bookings.appointments);
    const [showDisclaimer, setShowDisclaimer] = useState(false);

    const handleViewDetails = (id: string) => {
        router.push({
            pathname: '/(screens)/AppointmentDetailsScreen',
            params: { id }
        });
    };

    const handleStartCall = () => {
        setShowDisclaimer(true);
    };

    const handleProceedCall = () => {
        setShowDisclaimer(false);
        router.push('/(screens)/RingingScreen');
    };

    const renderBookingCard = ({ item }: { item: any }) => (
        <View style={styles.card}>
            {/* Header: Doctor Info & Status */}
            <View style={styles.cardHeader}>
                <View style={styles.doctorInfo}>
                    <Text style={styles.doctorName}>{item.doctorName}</Text>
                    <View style={styles.specContainer}>
                        <Text style={styles.specialization}>{item.specialization}</Text>
                        <View style={[
                            styles.statusBadge,
                            item.status === 'Upcoming' ? styles.statusUpcoming : styles.statusCompleted
                        ]}>
                            <Text style={[
                                styles.statusText,
                                item.status === 'Upcoming' ? styles.statusTextUpcoming : styles.statusTextCompleted
                            ]}>{item.status}</Text>
                        </View>
                    </View>
                </View>
                <Image source={{ uri: item.doctorImage }} style={styles.doctorImage} />
            </View>

            {/* Date & Time */}
            <View style={styles.dateTimeContainer}>
                <View style={styles.dateTimeItem}>
                    <Calendar size={16} color={COLORS.textSecondary} />
                    <Text style={styles.dateTimeText}>{item.date}</Text>
                </View>
                <View style={styles.dateTimeItem}>
                    <Clock size={16} color={COLORS.textSecondary} />
                    <Text style={styles.dateTimeText}>{item.time}</Text>
                </View>
            </View>

            {/* Actions */}
            <View style={styles.actionsContainer}>
                <TouchableOpacity 
                    style={styles.viewDetailsButton}
                    onPress={() => handleViewDetails(item.id)}
                >
                    <Text style={styles.viewDetailsText}>View Details</Text>
                </TouchableOpacity>
                {item.status === 'Upcoming' && (
                    <TouchableOpacity 
                        style={styles.startCallButton}
                        onPress={handleStartCall}
                    >
                        <Text style={styles.startCallText}>Start Call</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Prescription (Optional) */}
            {item.hasPrescription && (
                <TouchableOpacity style={styles.prescriptionContainer}>
                    <View>
                        <Text style={styles.prescriptionTitle}>Check Prescription</Text>
                        <Text style={styles.prescriptionSubtitle}>{item.prescriptionText}</Text>
                    </View>
                    <ChevronRight size={20} color={COLORS.textMain} />
                </TouchableOpacity>
            )}
        </View>
    );

    return (
        <View style={styles.container}>
            <CustomHeader title="My Bookings" />

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                <TouchableOpacity 
                    style={[styles.tab, activeTab === 'Appointments' && styles.activeTab]}
                    onPress={() => setActiveTab('Appointments')}
                >
                    <Text style={[styles.tabText, activeTab === 'Appointments' && styles.activeTabText]}>Appointments</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                    style={[styles.tab, activeTab === 'Orders' && styles.activeTab]}
                    onPress={() => setActiveTab('Orders')}
                >
                    <Text style={[styles.tabText, activeTab === 'Orders' && styles.activeTabText]}>Orders</Text>
                </TouchableOpacity>
            </View>

            {/* Filter Header */}
            <View style={styles.filterHeader}>
                <Text style={styles.filterTitle}>Filter Appointments</Text>
                <Filter size={20} color={COLORS.textMain} />
            </View>

            {/* List */}
            <FlatList
                data={bookings}
                keyExtractor={(item) => item.id}
                renderItem={renderBookingCard}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            {/* Disclaimer Modal */}
            <Modal
                visible={showDisclaimer}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowDisclaimer(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHandle} />
                        <Text style={styles.modalTitle}>Disclaimer</Text>
                        <Text style={styles.modalText}>
                            By continuing, you consent to this call being recorded for quality and support purposes. Please provide accurate details to help the doctor assist you effectively. <Text style={styles.linkText}>Read Terms & Conditions...</Text>
                        </Text>
                        
                        <TouchableOpacity 
                            style={styles.proceedButton}
                            onPress={handleProceedCall}
                        >
                            <Text style={styles.proceedButtonText}>Proceed</Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                            style={styles.cancelButton}
                            onPress={() => setShowDisclaimer(false)}
                        >
                            <Text style={styles.cancelButtonText}>Cancel</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    tabsContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        margin: 20,
        borderRadius: 12,
        padding: 4,
    },
    tab: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 10,
    },
    activeTab: {
        backgroundColor: '#1B1B1B', // Black active tab
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    activeTabText: {
        color: COLORS.white,
    },
    filterHeader: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 15,
        gap: 8,
    },
    filterTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.textMain,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#F0F0F0',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    doctorInfo: {
        flex: 1,
    },
    doctorName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textMain,
        marginBottom: 4,
    },
    specContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 8,
    },
    specialization: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    statusBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusUpcoming: {
        backgroundColor: '#FFF3E0', // Light orange
    },
    statusCompleted: {
        backgroundColor: '#E8F5E9', // Light green
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    statusTextUpcoming: {
        color: '#E65100', // Dark orange
    },
    statusTextCompleted: {
        color: '#2E7D32', // Dark green
    },
    doctorImage: {
        width: 50,
        height: 50,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
    },
    dateTimeContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        gap: 20,
    },
    dateTimeItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    dateTimeText: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    actionsContainer: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 15,
    },
    viewDetailsButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
    },
    viewDetailsText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#386641', // Green text
    },
    startCallButton: {
        flex: 1,
        backgroundColor: '#386641', // Green button
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    startCallText: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.white,
    },
    prescriptionContainer: {
        backgroundColor: '#F3E5F5', // Light purple
        borderRadius: 12,
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    prescriptionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textMain,
        marginBottom: 2,
    },
    prescriptionSubtitle: {
        fontSize: 12,
        color: COLORS.textSecondary,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        padding: 25,
        paddingBottom: 40,
        alignItems: 'center',
    },
    modalHandle: {
        width: 40,
        height: 4,
        backgroundColor: '#E0E0E0',
        borderRadius: 2,
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textMain,
        marginBottom: 15,
    },
    modalText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 30,
    },
    linkText: {
        color: '#386641',
        fontWeight: '600',
    },
    proceedButton: {
        backgroundColor: '#386641',
        width: '100%',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 15,
    },
    proceedButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
    cancelButton: {
        width: '100%',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#386641',
    },
    cancelButtonText: {
        color: '#386641',
        fontSize: 16,
        fontWeight: '600',
    },
});
