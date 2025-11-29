import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { useRouter } from 'expo-router';
import { Activity, Droplet, MessageSquare, Snowflake, Thermometer, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// TODO : The circle in bg are not exact, need to adjust
// TODO : the icons hover circle is not exact, need to adjust

// Data for the grid
const CONCERNS = [
    { id: 1, label: 'Hypertension', icon: Activity },
    { id: 2, label: 'Anxiety', icon: MessageSquare },
    { id: 3, label: 'Obesity', icon: User },
    { id: 4, label: 'Diabetes', icon: Droplet },
    { id: 5, label: 'Obesity', icon: User }, // Duplicated as per image logic
    { id: 6, label: 'Hypertension', icon: Activity },
    { id: 7, label: 'Rubella', icon: User }, // Using User as placeholder for skin spots
    { id: 8, label: 'Hypothermia', icon: Thermometer },
    { id: 9, label: 'Frostbite', icon: Snowflake },
    { id: 10, label: 'Dermatitis', icon: Droplet },
    { id: 11, label: 'Skin', icon: Activity },
    { id: 12, label: 'Arthritis', icon: User },
];

export default function Consult() {
    const router = useRouter();
    const [selectedId, setSelectedId] = useState<number>(1); // Default selection

    const renderConcernItem = (item: any) => {
        const isSelected = selectedId === item.id;
        const IconComponent = item.icon;

        return (
            <TouchableOpacity
                key={item.id}
                style={styles.gridItem}
                onPress={() => {
                    setSelectedId(item.id);
                    router.push('/(screens)/DoctorListingScreen');
                }}
                activeOpacity={0.7}
            >
                <View style={[styles.iconCircle, isSelected && styles.selectedCircleBorder]}>
                    <IconComponent
                        size={32}
                        color={COLORS.primaryDark}
                        strokeWidth={1.5}
                    />
                </View>
                <Text style={[styles.gridLabel, isSelected && styles.selectedLabel]}>{item.label}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={COLORS.headerBackground}
            />

            <CustomHeader title="Select Concern" />

            {/* Main Content */}
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Text style={styles.sectionHeader}>Top Concerns</Text>

                <View style={styles.gridContainer}>{CONCERNS.map(renderConcernItem)}</View>

                {/* Spacer for bottom tab */}
                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },

    // Content Styles
    scrollContent: {
        paddingTop: 20,
        paddingHorizontal: 20,
    },
    sectionHeader: {
        fontSize: 16,
        color: COLORS.textMain,
        marginBottom: 20,
        fontWeight: '400',
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    gridItem: {
        width: '30%', // 3 items per row
        alignItems: 'center',
        marginBottom: 25,
    },
    iconCircle: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: COLORS.circleBackground,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    selectedCircleBorder: {
        borderWidth: 1,
        borderColor: COLORS.primaryDark,
    },
    gridLabel: {
        fontSize: 12,
        color: COLORS.textSecondary,
        textAlign: 'center',
    },
    selectedLabel: {
        color: COLORS.primaryDark,
        fontWeight: '600',
    },
});
