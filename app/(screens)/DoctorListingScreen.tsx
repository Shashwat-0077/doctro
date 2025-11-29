import CustomHeader from '@/components/CustomHeader';
import { COLORS } from '@/constants/colors';
import { RootState } from '@/store';
import { useRouter } from 'expo-router';
import { Filter, Star, Wallet } from 'lucide-react-native';
import React from 'react';
import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setDoctor } from '@/store/slices/appointmentSlice';

const FILTERS = ['All', 'Hair', 'Diabetes', 'Dental', 'Heart', 'Skin'];

const DOCTORS = [
    {
        id: '1',
        name: 'Dr. Prem',
        specialization: 'Gynecology + 2 others',
        languages: 'Hindi, English, Telugu',
        experience: '7years',
        price: '₹ 15/min',
        freeTime: 'Free (5min)',
        rating: 4.5,
        online: true,
        image: 'https://img.freepik.com/free-photo/portrait-smiling-medical-worker-girl-doctor-white-coat-stethoscope-pointing-fingers-left-showing-advertisement-logo-clinic-standing-against-white-background_1258-87865.jpg', // Placeholder
    },
    {
        id: '2',
        name: 'Dr. Prem',
        specialization: 'Gynecology + 2 others',
        languages: 'Hindi, English, Telugu',
        experience: '7years',
        price: '₹ 15/min',
        freeTime: 'Free (5min)',
        rating: 4.5,
        online: true,
        image: 'https://img.freepik.com/free-photo/doctor-with-his-arms-crossed-white-background_1368-5790.jpg', // Placeholder
    },
    {
        id: '3',
        name: 'Dr. Prem',
        specialization: 'Gynecology + 2 others',
        languages: 'Hindi, English, Telugu',
        experience: '7years',
        price: '₹ 15/min',
        freeTime: 'Free (5min)',
        rating: 4.5,
        online: true,
        image: 'https://img.freepik.com/free-photo/portrait-smiling-handsome-male-doctor-man_171337-5055.jpg', // Placeholder
    },
];



// ... (imports)

export default function DoctorListingScreen() {
    const router = useRouter();
    const dispatch = useDispatch();
    const walletBalance = useSelector((state: RootState) => state.wallet.balance);

    const renderDoctorCard = ({ item }: { item: any }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Image
                    source={{ uri: item.image }}
                    style={styles.doctorImage}
                />
                <View style={styles.doctorInfo}>
                    <View style={styles.nameRow}>
                        <Text style={styles.doctorName}>{item.name}</Text>
                        {item.online && <View style={styles.onlineDot} />}
                        <View style={styles.ratingContainer}>
                            <Star
                                size={14}
                                color={COLORS.ratingStar}
                                fill={COLORS.ratingStar}
                            />
                            <Text style={styles.ratingText}>{item.rating}</Text>
                        </View>
                    </View>
                    <Text style={styles.subText}>{item.specialization}</Text>
                    <Text style={styles.subText}>{item.languages}</Text>
                    <Text style={styles.subText}>Exp : {item.experience}</Text>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceText}>{item.price}</Text>
                        <Text style={styles.freeText}> {item.freeTime}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.cardActions}>
                <TouchableOpacity
                    style={styles.scheduleButton}
                    onPress={() => {
                        dispatch(setDoctor({
                            id: item.id,
                            name: item.name,
                            specialization: item.specialization,
                            image: item.image,
                            price: item.price
                        }));
                        router.push('/(screens)/ConsultationTypeScreen');
                    }}
                >
                    <Text style={styles.scheduleButtonText}>Schedule</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.callButton}>
                    <Text style={styles.callButtonText}>Free Call</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
    // ...


    return (
        <View style={styles.container}>
            <CustomHeader
                style={{ height: 'auto', backgroundColor: COLORS.background, paddingBottom: 10 }}
                rightContent={
                    <View style={styles.walletContainer}>
                        <Wallet
                            size={20}
                            color={COLORS.textMain}
                        />
                        <Text style={styles.walletText}>₹ {walletBalance}</Text>
                    </View>
                }
            />

            <View style={styles.filterContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterScroll}
                >
                    {FILTERS.map((filter, index) => (
                        <TouchableOpacity
                            key={index}
                            style={[
                                styles.filterChip,
                                filter === 'Diabetes' && styles.activeFilterChip, // Hardcoded active for demo
                            ]}
                        >
                            <Text
                                style={[
                                    styles.filterText,
                                    filter === 'Diabetes' && styles.activeFilterText,
                                ]}
                            >
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
                <TouchableOpacity style={styles.filterButton}>
                    <Filter
                        size={18}
                        color={COLORS.textMain}
                    />
                    <Text style={styles.filterButtonText}>Filter</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={DOCTORS}
                renderItem={renderDoctorCard}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    walletContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    walletText: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.textMain,
    },
    filterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    filterScroll: {
        gap: 10,
        paddingRight: 10,
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: COLORS.background,
        borderWidth: 1,
        borderColor: COLORS.grayBorder,
    },
    activeFilterChip: {
        backgroundColor: COLORS.headerBackground, // Using light green
        borderColor: COLORS.headerBackground,
    },
    filterText: {
        fontSize: 14,
        color: COLORS.textMain,
    },
    activeFilterText: {
        color: COLORS.textMain,
        fontWeight: '500',
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.grayBorder,
        marginLeft: 10,
    },
    filterButtonText: {
        fontSize: 14,
        color: COLORS.textMain,
    },
    listContent: {
        padding: 20,
        gap: 20,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: COLORS.grayBorder,
        // Shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        gap: 16,
    },
    doctorImage: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
    },
    doctorInfo: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    doctorName: {
        fontSize: 16,
        fontWeight: '700',
        color: COLORS.textMain,
        marginRight: 6,
    },
    onlineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primaryMedium,
        marginRight: 'auto', // Push rating to right
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    ratingText: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    subText: {
        fontSize: 12,
        color: COLORS.textSecondary,
        marginBottom: 2,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    priceText: {
        fontSize: 14,
        color: COLORS.textSecondary,
        textDecorationLine: 'line-through',
    },
    freeText: {
        fontSize: 14,
        color: COLORS.accentRed,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.divider,
        marginVertical: 16,
    },
    cardActions: {
        flexDirection: 'row',
        gap: 12,
    },
    scheduleButton: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 10,
    },
    scheduleButtonText: {
        fontSize: 14,
        color: COLORS.primaryDark,
        fontWeight: '600',
    },
    callButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.primaryDark,
        borderRadius: 8,
        paddingVertical: 10,
    },
    callButtonText: {
        fontSize: 14,
        color: COLORS.white,
        fontWeight: '600',
    },
});
