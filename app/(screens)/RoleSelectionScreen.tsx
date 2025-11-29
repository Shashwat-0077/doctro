import { COLORS } from '@/constants/colors';
import { useRouter } from 'expo-router';
import { User, UserRound } from 'lucide-react-native';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { createUser } from '@/services/callService';
import { useDispatch } from 'react-redux';
import { setCurrentUser } from '@/store/slices/userSlice';

export default function RoleSelectionScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);

    const handleRoleSelection = async (role: 'patient' | 'doctor') => {
        setLoading(true);
        
        // Create user in Supabase
        const userName = role === 'doctor' ? `Dr_${Date.now()}` : `Patient_${Date.now()}`;
        const user = await createUser(userName, role);
        
        if (user) {
            // Save user to Redux
            dispatch(setCurrentUser(user));
            
            // Navigate to video call
            router.push({
                pathname: '/(screens)/VideoCallScreen',
                params: { 
                    role,
                    userId: user.id,
                    userName: user.name,
                }
            });
        } else {
            alert('Failed to create user. Please try again.');
        }
        
        setLoading(false);
    };

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Select Your Role</Text>
                <Text style={styles.subtitle}>
                    Choose whether you're joining as a Patient or Doctor
                </Text>

                <View style={styles.buttonContainer}>
                    <TouchableOpacity
                        style={[styles.roleButton, styles.patientButton]}
                        onPress={() => handleRoleSelection('patient')}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator size="large" color={COLORS.white} />
                        ) : (
                            <>
                                <View style={styles.iconContainer}>
                                    <User size={48} color={COLORS.white} strokeWidth={2} />
                                </View>
                                <Text style={styles.roleButtonText}>Join as Patient</Text>
                                <Text style={styles.roleDescription}>
                                    Request consultation and connect with doctor
                                </Text>
                            </>
                        )}
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.roleButton, styles.doctorButton]}
                        onPress={() => handleRoleSelection('doctor')}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator size="large" color={COLORS.white} />
                        ) : (
                            <>
                                <View style={styles.iconContainer}>
                                    <UserRound size={48} color={COLORS.white} strokeWidth={2} />
                                </View>
                                <Text style={styles.roleButtonText}>Join as Doctor</Text>
                                <Text style={styles.roleDescription}>
                                    Provide consultation to patient
                                </Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => router.back()}
                >
                    <Text style={styles.backButtonText}>Go Back</Text>
                </TouchableOpacity>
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
        flex: 1,
        padding: 24,
        justifyContent: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: COLORS.textMain,
        textAlign: 'center',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: 48,
        paddingHorizontal: 20,
    },
    buttonContainer: {
        gap: 20,
        marginBottom: 32,
    },
    roleButton: {
        padding: 32,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    patientButton: {
        backgroundColor: '#386641',
    },
    doctorButton: {
        backgroundColor: '#2E7D32',
    },
    iconContainer: {
        marginBottom: 16,
    },
    roleButtonText: {
        fontSize: 24,
        fontWeight: '600',
        color: COLORS.white,
        marginBottom: 8,
    },
    roleDescription: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.8)',
        textAlign: 'center',
        paddingHorizontal: 20,
    },
    backButton: {
        padding: 16,
        alignItems: 'center',
    },
    backButtonText: {
        fontSize: 16,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
});
