import React from 'react';
import { View, Text, StyleSheet, Platform, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BackButton from './BackButton';
import { COLORS } from '@/constants/colors';

interface CustomHeaderProps {
  title?: string;
  rightContent?: React.ReactNode;
  style?: any;
}

const CustomHeader: React.FC<CustomHeaderProps> = ({ title, rightContent, style }) => {
  const insets = useSafeAreaInsets();
  // Ensure we have enough space. On Android, insets.top might be 0 if not translucent, 
  // but usually we want to push content down. 
  // Let's add a minimum padding or just add to the inset.
  const topPadding = Math.max(insets.top, Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0) + 30;

  return (
    <View style={[
      styles.headerContainer, 
      style, 
      { paddingTop: topPadding } 
    ]}>
      {/* Decorative Background Blob */}
      {!style?.backgroundColor && <View style={styles.headerBlob} />}

      <View style={styles.contentContainer}>
        <View style={styles.navBar}>
          <BackButton styles={styles.backButton} />
          {rightContent ? (
            rightContent
          ) : (
            <Text style={styles.timeText}>12:30</Text>
          )}
        </View>

        {title && (
          <View style={styles.titleContainer}>
            <Text style={styles.pageTitle}>{title}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    height: 200,
    backgroundColor: COLORS.headerBackground,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
    position: 'relative',
  },
  headerBlob: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#Dcedc8', // Slightly darker mint for effect
    opacity: 0.5,
  },
  contentContainer: {
    // flex: 1, // Removed to allow auto height
  },
  navBar: {
    paddingHorizontal: 20,
    // paddingTop: 10, // Removed as we handle it in container now
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    padding: 5,
  },
  timeText: {
    opacity: 0, // Just creating space or hiding based on actual status bar
  },
  titleContainer: {
    marginTop: 40,
    paddingHorizontal: 20,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '500',
    color: '#000',
    letterSpacing: 0.5,
  },
});

export default CustomHeader;
