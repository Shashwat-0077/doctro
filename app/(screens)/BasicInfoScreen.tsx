import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { setBasicInfo } from '@/store/slices/appointmentSlice';
import { useRouter } from 'expo-router';
import { ChevronDown } from 'lucide-react-native';
import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Modal, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const GENDER_OPTIONS = ['Male', 'Female', 'Other', 'Prefer not to say'];

export default function BasicInfoScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const doctor = useSelector((state: RootState) => state.appointment.doctor);

    const [gender, setGender] = useState('Prefer not to say');
    const [showGenderPicker, setShowGenderPicker] = useState(false);
    const [age, setAge] = useState('28');
    const [height, setHeight] = useState('171');
    const [weight, setWeight] = useState('63');

    const handleConfirm = () => {
        dispatch(setBasicInfo({
            gender,
            age: `${age} years`,
            height: `${height} cms`,
            weight: `${weight} kg`
        }));
        console.log('Basic Info Confirmed');
        router.push('/(screens)/AppointmentConfirmationScreen');
    };

    return (
        <View style={styles.container}>
            <CustomHeader title="Basic Info" />

            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
                keyboardVerticalOffset={0}
            >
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

                    <Text style={styles.sectionTitle}>Please confirm your basic information</Text>

                    {/* Gender Input */}
                    <View style={styles.inputGroup}>
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Gender</Text>
                            <TouchableOpacity 
                                style={styles.dropdownTrigger}
                                onPress={() => setShowGenderPicker(true)}
                            >
                                <Text style={styles.input}>{gender}</Text>
                                <ChevronDown size={20} color={COLORS.textSecondary} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Age Input */}
                    <View style={styles.inputGroup}>
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Age</Text>
                            <View style={styles.rowInput}>
                                <TextInput
                                    style={styles.input}
                                    value={age}
                                    onChangeText={setAge}
                                    placeholder="28"
                                    placeholderTextColor={COLORS.textSecondary}
                                    keyboardType="numeric"
                                />
                                <Text style={styles.unitText}>years</Text>
                            </View>
                        </View>
                    </View>

                    {/* Height Input */}
                    <View style={styles.inputGroup}>
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Height</Text>
                            <View style={styles.rowInput}>
                                <TextInput
                                    style={styles.input}
                                    value={height}
                                    onChangeText={setHeight}
                                    placeholder="171"
                                    placeholderTextColor={COLORS.textSecondary}
                                    keyboardType="numeric"
                                />
                                <Text style={styles.unitText}>cms</Text>
                            </View>
                        </View>
                    </View>

                    {/* Weight Input */}
                    <View style={styles.inputGroup}>
                        <View style={styles.inputContainer}>
                            <Text style={styles.inputLabel}>Weight</Text>
                            <View style={styles.rowInput}>
                                <TextInput
                                    style={styles.input}
                                    value={weight}
                                    onChangeText={setWeight}
                                    placeholder="63"
                                    placeholderTextColor={COLORS.textSecondary}
                                    keyboardType="numeric"
                                />
                                <Text style={styles.unitText}>kg</Text>
                            </View>
                        </View>
                    </View>

                </ScrollView>
            </KeyboardAvoidingView>

            {/* Bottom Action */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.confirmButton}
                    onPress={handleConfirm}
                >
                    <Text style={styles.confirmButtonText}>Confirm</Text>
                </TouchableOpacity>
            </View>

            {/* Gender Picker Modal */}
            <Modal
                visible={showGenderPicker}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowGenderPicker(false)}
            >
                <TouchableOpacity 
                    style={styles.modalOverlay} 
                    activeOpacity={1} 
                    onPress={() => setShowGenderPicker(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Select Gender</Text>
                        <FlatList
                            data={GENDER_OPTIONS}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.modalItem}
                                    onPress={() => {
                                        setGender(item);
                                        setShowGenderPicker(false);
                                    }}
                                >
                                    <Text style={[
                                        styles.modalItemText,
                                        gender === item && styles.selectedModalItemText
                                    ]}>{item}</Text>
                                </TouchableOpacity>
                            )}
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
        paddingTop: 20,
        paddingBottom: 100,
    },
    doctorContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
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
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textMain,
        marginBottom: 20,
    },
    inputGroup: {
        marginBottom: 15,
    },
    inputContainer: {
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 16,
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: COLORS.white,
    },
    inputLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 4,
    },
    input: {
        fontSize: 16,
        color: COLORS.textMain,
        fontWeight: '500',
        flex: 1,
    },
    rowInput: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    unitText: {
        fontSize: 16,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    dropdownTrigger: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
        backgroundColor: '#388E3C', // Dark green matching design
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    confirmButtonText: {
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
});
