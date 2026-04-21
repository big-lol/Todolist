import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export default function FilterBar({ filters, activeFilter, onSelect }) {
  const { theme } = useTheme();
  const scaleAnims = useRef(filters.map(() => new Animated.Value(1))).current;

  const handlePress = (filter, index) => {
    Animated.sequence([
      Animated.timing(scaleAnims[index], { toValue: 0.92, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnims[index], { toValue: 1,    duration: 100, useNativeDriver: true }),
    ]).start();
    onSelect(filter);
  };

  return (
    <View style={styles.row}>
      {filters.map((f, i) => {
        const isActive = f === activeFilter;
        return (
          <Animated.View key={f} style={{ transform: [{ scale: scaleAnims[i] }] }}>
            <TouchableOpacity
              style={[
                styles.tab,
                {
                  backgroundColor: isActive ? theme.accent : theme.surface,
                  borderColor:     isActive ? theme.accent : theme.border,
                },
              ]}
              onPress={() => handlePress(f, i)}
              activeOpacity={0.8}
            >
              <Text style={[
                styles.tabText,
                { color: isActive ? theme.accentText : theme.textSecondary },
              ]}>
                {f}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 16,
    gap: 8,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});
