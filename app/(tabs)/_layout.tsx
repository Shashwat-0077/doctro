import { COLORS } from '@/constants/colors';
import { Tabs, usePathname } from 'expo-router';
import { Stethoscope } from 'lucide-react-native';
import React from 'react';
import {
    AccessibilityState,
    GestureResponderEvent,
    Pressable,
    StyleProp,
    StyleSheet,
    Text,
    View,
    ViewStyle,
} from 'react-native';

const CustomTabButton = ({
    accessibilityState,
    onPress,
    label,
}: {
    accessibilityState?: AccessibilityState | null;
    onPress?: (e: GestureResponderEvent) => void;
    label: string;
    // allow any extra props that Tabs may pass (style, testID, etc.)
    style?: StyleProp<ViewStyle>;
}) => {
    const pathname = usePathname();

    // Logic: Is the current path this button's route?
    // Note: pathname might be "/consult" or just "/" for index
    const focused = pathname.includes(label) || (label === 'Home' && pathname === '/');

    return (
        <Pressable
            onPress={onPress}
            style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <View
                style={{
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 70,
                    height: 60,
                    borderRadius: 21.5,
                    backgroundColor: focused ? '#718D6A' : 'transparent',
                }}
            >
                <Stethoscope
                    size={25}
                    color={focused ? COLORS.white : COLORS.inactive}
                />
                <Text
                    style={{
                        color: focused ? COLORS.white : COLORS.inactive,
                        fontSize: 10.75,
                        marginTop: 4,
                    }}
                >
                    {label}
                </Text>
            </View>
        </Pressable>
    );
};

const _layout = () => {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.bottomTabContainer,
                tabBarActiveTintColor: COLORS.white,
                tabBarInactiveTintColor: COLORS.inactive,
            }}
        >
            {['Home', 'Shop', 'Consult', 'Forum', 'Bulletin'].map((tabName, index) => (
                <Tabs.Screen
                    key={index}
                    name={tabName}
                    options={{
                        title: tabName,
                        tabBarButton: (props) => (
                            <CustomTabButton
                                {...props}
                                label={tabName}
                            />
                        ),
                        tabBarIcon: undefined,
                    }}
                />
            ))}
        </Tabs>
    );
};

export default _layout;

const styles = StyleSheet.create({
    bottomTabContainer: {
        backgroundColor: COLORS.primaryDark,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        height: 77,
        paddingTop: 8.5,
        paddingBottom: 8.5, // For iPhone home bar
        borderTopWidth: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 10,
        overflow: 'hidden',
        flexDirection: 'column',
    },
});
