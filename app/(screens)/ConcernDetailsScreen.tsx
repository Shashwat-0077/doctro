import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { setConcernDetails } from '@/store/slices/appointmentSlice';
import { useRouter } from 'expo-router';
import { ChevronDown } from 'lucide-react-native';
import React, { useState } from 'react';
import { FlatList, Image, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const SEVERITY_LEVELS = ['Mild', 'Moderate', 'Severe'];
const DURATION_UNITS = ['Days', 'Weeks', 'Months', 'Year'];
const DURATION_VALUES = Array.from({ length: 60 }, (_, i) => (i + 1).toString());

export default function ConcernDetailsScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const [concern, setConcern] = useState(''); // Start empty to force selection
    const [severity, setSeverity] = useState(1); // 0: Mild, 1: Moderate, 2: Severe
    const [durationValue, setDurationValue] = useState('28');
    const [durationUnit, setDurationUnit] = useState('Days');
    const [showDurationPicker, setShowDurationPicker] = useState(false);

    const doctor = useSelector((state: RootState) => state.appointment.doctor);

    const handleProceed = () => {
        if (!concern.trim()) return; // Validation
        
        dispatch(setConcernDetails({
            concern,
            severity,
            durationValue,
            durationUnit
        }));
        console.log('Concern Details Submitted');
        router.push('/(screens)/BasicInfoScreen');
    };

    return (
        <View style={styles.container}>
            {/* Custom Header Background */}
            <CustomHeader title="Your Concern" />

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
                            <Text style={styles.doctorPrice}>Instant Call - {doctor.price}</Text>
                        </View>
                    </View>
                )}
                
                {/* Concern Input */}
                <View style={styles.inputGroup}>
                    <View style={styles.inputContainer}>
                        <Text style={styles.inputLabelSmall}>Please select a concern</Text>
                        <TextInput
                            style={styles.input}
                            value={concern}
                            onChangeText={setConcern}
                        />
                    </View>
                </View>

                {/* Severity Slider */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>Select severity of your concern</Text>
                    <View style={styles.sliderWrapper}>
                        <View style={styles.sliderTrack} />
                        <View 
                            style={[
                                styles.sliderFill, 
                                { width: `${(severity / 2) * 100}%` }
                            ]} 
                        />
                        {/* Interactive Area */}
                        <View style={styles.sliderKnobContainer}>
                            {[0, 1, 2].map((level) => (
                                <TouchableOpacity
                                    key={level}
                                    style={styles.knobTouchArea}
                                    onPress={() => setSeverity(level)}
                                    activeOpacity={1}
                                >
                                    <View style={[
                                        styles.knobInner,
                                        severity === level && styles.activeKnob
                                    ]} />
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                    <View style={styles.sliderLabels}>
                        {SEVERITY_LEVELS.map((level, index) => (
                            <Text 
                                key={level} 
                                style={[
                                    styles.sliderLabelText,
                                    severity === index && styles.activeSliderLabel
                                ]}
                            >
                                {level}
                            </Text>
                        ))}
                    </View>
                </View>

                {/* Duration Input */}
                <View style={styles.inputGroup}>
                    <Text style={styles.label}>How long have you been facing?</Text>
                    
                    <TouchableOpacity 
                        style={styles.durationInputContainer}
                        onPress={() => setShowDurationPicker(true)}
                    >
                        <Text style={styles.durationInputValue}>{durationValue}</Text>
                        <ChevronDown size={20} color={COLORS.textSecondary} />
                    </TouchableOpacity>

                    <View style={styles.radioGroup}>
                        {DURATION_UNITS.map((unit) => (
                            <TouchableOpacity
                                key={unit}
                                style={styles.radioButtonContainer}
                                onPress={() => setDurationUnit(unit)}
                                activeOpacity={0.7}
                            >
                                <View style={[
                                    styles.radioOuter,
                                    durationUnit === unit && styles.radioOuterSelected
                                ]}>
                                    {durationUnit === unit && <View style={styles.radioInner} />}
                                </View>
                                <Text style={styles.radioLabel}>{unit}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.proceedButton, !concern.trim() && styles.disabledButton]}
                    disabled={!concern.trim()}
                    onPress={handleProceed}
                >
                    <Text style={styles.proceedButtonText}>Proceed</Text>
                </TouchableOpacity>
            </View>

            {/* Duration Picker Modal */}
            <Modal
                visible={showDurationPicker}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowDurationPicker(false)}
            >
                <TouchableOpacity 
                    style={styles.modalOverlay} 
                    activeOpacity={1} 
                    onPress={() => setShowDurationPicker(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Select Duration</Text>
                        <FlatList
                            data={DURATION_VALUES}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.modalItem}
                                    onPress={() => {
                                        setDurationValue(item);
                                        setShowDurationPicker(false);
                                    }}
                                >
                                    <Text style={[
                                        styles.modalItemText,
                                        durationValue === item && styles.selectedModalItemText
                                    ]}>{item}</Text>
                                </TouchableOpacity>
                            )}
                            showsVerticalScrollIndicator={false}
                        />
                    </View>
                </TouchableOpacity>
            </Modal>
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
        paddingTop: 20, // Added padding top back since header is separate now
        paddingBottom: 100,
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
        borderRadius: 25,
        backgroundColor: '#f0f0f0',
    },
    doctorName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textMain,
    },
    doctorSpec: {
        fontSize: 13,
        color: COLORS.textSecondary,
    },
    doctorPrice: {
        fontSize: 13,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    inputGroup: {
        marginBottom: 25,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textMain,
        marginBottom: 12,
    },
    inputContainer: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 16,
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: COLORS.white,
    },
    inputLabelSmall: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    input: {
        fontSize: 18,
        color: COLORS.textMain,
        fontWeight: '500',
    },
    // Slider Styles
    sliderWrapper: {
        height: 40,
        justifyContent: 'center',
        position: 'relative',
        marginHorizontal: 10,
    },
    sliderTrack: {
        height: 4,
        backgroundColor: '#E0E0E0',
        borderRadius: 2,
        width: '100%',
        position: 'absolute',
    },
    sliderFill: {
        height: 4,
        backgroundColor: COLORS.primaryDark,
        borderRadius: 2,
        position: 'absolute',
        left: 0,
    },
    sliderKnobContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        position: 'absolute',
        width: '100%',
        height: '100%',
        alignItems: 'center',
    },
    knobTouchArea: {
        width: 40, // Larger touch area
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    knobInner: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 4,
    },
    activeKnob: {
        backgroundColor: '#388E3C', // Dark green
        transform: [{ scale: 1.2 }],
    },
    sliderLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: -5,
        paddingHorizontal: 0,
    },
    sliderLabelText: {
        fontSize: 12,
        color: COLORS.textSecondary,
        width: 60,
        textAlign: 'center',
    },
    activeSliderLabel: {
        color: COLORS.primaryDark,
        fontWeight: '600',
    },
    // Duration Styles
    durationInputContainer: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 12,
        backgroundColor: COLORS.white,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    durationInputValue: {
        fontSize: 16,
        color: COLORS.textMain,
    },
    radioGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    radioButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    radioOuter: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: COLORS.textSecondary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioOuterSelected: {
        borderColor: COLORS.primaryDark,
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: COLORS.primaryDark,
    },
    radioLabel: {
        fontSize: 14,
        color: COLORS.textMain,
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
    proceedButton: {
        backgroundColor: COLORS.primaryDark,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    proceedButtonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '600',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: '80%',
        maxHeight: '60%',
        backgroundColor: COLORS.white,
        borderRadius: 20,
        padding: 20,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.textMain,
        marginBottom: 15,
        textAlign: 'center',
    },
    modalItem: {
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
        alignItems: 'center',
    },
    modalItemText: {
        fontSize: 16,
        color: COLORS.textMain,
    },
    selectedModalItemText: {
        color: COLORS.primaryDark,
        fontWeight: '700',
    },
    disabledButton: {
        opacity: 0.5,
    },
});
