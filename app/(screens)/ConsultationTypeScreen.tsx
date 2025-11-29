import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { setConsultationType } from '@/store/slices/appointmentSlice';
import { useRouter } from 'expo-router';
import { Check } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const CONSULTATION_TYPES = [
    // ... (same types)
    {
        id: 'phone',
        title: 'Phone Consultation',
        price: '₹ 15/min',
        details: '(20min)',
    },
    {
        id: 'video',
        title: 'Video Consultation',
        price: '₹ 35/min',
        details: '(30min)',
    },
    {
        id: 'chat',
        title: 'Chat Consultation',
        price: '₹ 50',
        details: '(30 conversation texts)\nValid: 72 hours',
    },
];

export default function ConsultationTypeScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const [selectedType, setSelectedType] = useState<string | null>(null);
    
    // Get doctor from store
    const doctor = useSelector((state: RootState) => state.appointment.doctor);

    const handleProceed = () => {
        if (selectedType) {
            const type = CONSULTATION_TYPES.find(t => t.id === selectedType);
            if (type) {
                dispatch(setConsultationType({ type: type.title, price: type.price }));
                router.push('/(screens)/DateSelectionScreen');
            }
        }
    };

    return (
        <View style={styles.container}>
            <CustomHeader title="Choose Consultation" />

            <ScrollView contentContainerStyle={styles.content}>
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

                {/* Consultation Types */}
                <View style={styles.typesContainer}>
                    {CONSULTATION_TYPES.map((type) => {
                        const isSelected = selectedType === type.id;
                        return (
                            <TouchableOpacity
                                key={type.id}
                                style={[
                                    styles.typeCard,
                                    isSelected && styles.selectedTypeCard,
                                ]}
                                onPress={() => setSelectedType(type.id)}
                                activeOpacity={0.9}
                            >
                                <Text style={styles.typeTitle}>{type.title}</Text>
                                <Text style={styles.typePrice}>{type.price}</Text>
                                <Text style={styles.typeDetails}>{type.details}</Text>

                                <View style={[styles.radioCircle, isSelected && styles.selectedRadioCircle]}>
                                    {isSelected && <Check size={16} color={COLORS.white} />}
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>

            {/* Bottom Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.proceedButton, !selectedType && styles.disabledButton]}
                    disabled={!selectedType}
                    onPress={handleProceed}
                >
                    <Text style={styles.proceedButtonText}>Proceed</Text>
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
    },
    doctorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
        gap: 15,
    },
    doctorImage: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
    },
    doctorName: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textMain,
        marginBottom: 4,
    },
    doctorSpec: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    typesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
    },
    typeCard: {
        width: '47%', // Approx half width with gap
        backgroundColor: '#F9F9F9',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 180,
    },
    selectedTypeCard: {
        backgroundColor: COLORS.white,
        // Add shadow or border if needed, usually selection is indicated by the radio
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    typeTitle: {
        fontSize: 14,
        color: COLORS.textMain,
        textAlign: 'center',
        marginBottom: 15,
    },
    typePrice: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.textMain,
        marginBottom: 5,
    },
    typeDetails: {
        fontSize: 12,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 20,
    },
    radioCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.textSecondary,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 'auto',
    },
    selectedRadioCircle: {
        backgroundColor: COLORS.primaryDark,
        borderColor: COLORS.primaryDark,
    },
    footer: {
        padding: 20,
        paddingBottom: 30,
    },
    proceedButton: {
        backgroundColor: COLORS.primaryDark,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    disabledButton: {
        opacity: 0.5,
    },
    proceedButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
});
