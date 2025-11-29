import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import React from 'react';
import { GestureResponderEvent, StyleProp, TouchableOpacity, ViewStyle } from 'react-native';

const BackButton = ({
    styles,
    onPress: onPress,
}: {
    styles?: StyleProp<ViewStyle>;
    onPress?: (event: GestureResponderEvent) => void;
}) => {
    const router = useRouter();

    return (
        <TouchableOpacity
            style={styles}
            onPress={(e) => {
                if (onPress) {
                    onPress(e);
                    return;
                }

                router.back();
            }}
        >
            <ArrowLeft
                color="#000"
                size={24}
            />
        </TouchableOpacity>
    );
};

export default BackButton;
