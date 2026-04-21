import React, { useState, useRef } from 'react';
import {
  View, TextInput, TouchableOpacity, Text,
  StyleSheet, Animated, Keyboard,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

export default function TodoForm({ onAdd }) {
  const { theme } = useTheme();
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 8,  duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 6,  duration: 60, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0,  duration: 60, useNativeDriver: true }),
    ]).start();
  };

  const handleAdd = () => {
    if (!text.trim()) {
      setError('La tâche ne peut pas être vide.');
      shake();
      return;
    }
    onAdd(text);
    setText('');
    setError('');
    Keyboard.dismiss();
  };

  return (
    <View style={styles.wrapper}>
      <Animated.View
        style={[
          styles.inputRow,
          {
            backgroundColor: theme.surface,
            borderColor: error ? theme.danger : theme.border,
          },
          { transform: [{ translateX: shakeAnim }] },
        ]}
      >
        <TextInput
          style={[styles.input, { color: theme.textPrimary }]}
          placeholder="Nouvelle tâche..."
          placeholderTextColor={theme.textFaint}
          value={text}
          onChangeText={(val) => {
            setText(val);
            if (error) setError('');
          }}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
          maxLength={200}
        />
        <TouchableOpacity
          style={[
            styles.addBtn,
            {
              backgroundColor: text.trim() ? theme.accent : theme.border,
            },
          ]}
          onPress={handleAdd}
          activeOpacity={0.75}
        >
          <Text style={[styles.addBtnText, { color: text.trim() ? theme.accentText : theme.textSecondary }]}>
            +
          </Text>
        </TouchableOpacity>
      </Animated.View>

      {!!error && (
        <Text style={[styles.error, { color: theme.danger }]}>{error}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    borderWidth: 1.5,
    paddingLeft: 16,
    paddingRight: 6,
    paddingVertical: 6,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 10,
    letterSpacing: 0.1,
  },
  addBtn: {
    borderRadius: 12,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 30,
  },
  error: {
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
});
