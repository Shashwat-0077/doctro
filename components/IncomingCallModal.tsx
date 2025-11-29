import { COLORS } from '@/constants/colors';
import { Call, User } from '@/lib/supabase';
import { getUserById, updateCallStatus } from '@/services/callService';
import { useRouter } from 'expo-router';
import { Phone, X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface IncomingCallModalProps {
  call: Call | null;
  visible: boolean;
  onAccept: (call: Call) => void;
  onReject: (call: Call) => void;
}

export default function IncomingCallModal({ call, visible, onAccept, onReject }: IncomingCallModalProps) {
  const router = useRouter();
  const [patientInfo, setPatientInfo] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (call) {
      loadPatientInfo();
    }
  }, [call]);

  const loadPatientInfo = async () => {
    if (!call) return;
    setLoading(true);
    const patient = await getUserById(call.patient_id);
    setPatientInfo(patient);
    setLoading(false);
  };

  const handleAccept = () => {
    if (call) {
      onAccept(call);
    }
  };

  const handleReject = async () => {
    if (call) {
      await updateCallStatus(call.call_id, 'rejected');
      onReject(call);
    }
  };

  if (!call) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleReject}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerText}>Incoming Call</Text>
          </View>

          {/* Caller Info */}
          <View style={styles.content}>
            {loading ? (
              <ActivityIndicator size="large" color="#386641" />
            ) : (
              <>
                <View style={styles.avatarContainer}>
                  <Text style={styles.avatarText}>
                    {patientInfo?.name?.charAt(0) || 'P'}
                  </Text>
                </View>

                <Text style={styles.callerName}>
                  {patientInfo?.name || 'Patient'}
                </Text>
                <Text style={styles.callerRole}>Patient</Text>
              </>
            )}
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.button, styles.rejectButton]}
              onPress={handleReject}
            >
              <X size={32} color={COLORS.white} />
              <Text style={styles.buttonText}>Decline</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.acceptButton]}
              onPress={handleAccept}
            >
              <Phone size={32} color={COLORS.white} />
              <Text style={styles.buttonText}>Accept</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    width: '85%',
    maxWidth: 400,
    overflow: 'hidden',
  },
  header: {
    backgroundColor: '#386641',
    padding: 20,
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.white,
  },
  content: {
    padding: 40,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatarText: {
    fontSize: 48,
    fontWeight: '600',
    color: '#386641',
  },
  callerName: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textMain,
    marginBottom: 4,
  },
  callerRole: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    padding: 20,
    gap: 16,
  },
  button: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  acceptButton: {
    backgroundColor: '#4CAF50',
  },
  rejectButton: {
    backgroundColor: '#EF5350',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.white,
  },
});
