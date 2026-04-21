import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, TextInput,
  StyleSheet, Alert, Animated,
} from 'react-native';
import { useTheme } from '../theme/ThemeContext';

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const { theme } = useTheme();
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-20)).current;

  // Animation d'entrée
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 350, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleDelete = () => {
    Alert.alert(
      'Supprimer la tâche',
      `Voulez-vous vraiment supprimer "${todo.text}" ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            // Animation de sortie avant suppression réelle
            Animated.parallel([
              Animated.timing(fadeAnim,  { toValue: 0,  duration: 250, useNativeDriver: true }),
              Animated.timing(slideAnim, { toValue: 30, duration: 250, useNativeDriver: true }),
            ]).start(() => onDelete(todo.id));
          },
        },
      ]
    );
  };

  const handleSaveEdit = () => {
    if (!editText.trim()) return;
    onEdit(todo.id, editText);
    setEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(todo.text);
    setEditing(false);
  };

  return (
    <Animated.View
      style={[
        styles.card,
        {
          backgroundColor: theme.surface,
          borderColor: todo.completed ? theme.borderFaint : theme.border,
          opacity: fadeAnim,
        },
        todo.completed && { opacity: fadeAnim },
        { transform: [{ translateY: slideAnim }] },
      ]}
    >
      {/* Indicateur coloré sur le côté gauche */}
      <View style={[
        styles.sideBar,
        { backgroundColor: todo.completed ? theme.doneBorder : theme.accent },
      ]} />

      <View style={styles.cardContent}>
        {/* Ligne principale : checkbox + texte */}
        <View style={styles.mainRow}>
          <TouchableOpacity
            style={[
              styles.checkbox,
              {
                borderColor: todo.completed ? theme.accent : theme.border,
                backgroundColor: todo.completed ? theme.accent : 'transparent',
              },
            ]}
            onPress={() => onToggle(todo.id)}
            activeOpacity={0.7}
          >
            {todo.completed && (
              <Text style={[styles.checkmark, { color: theme.accentText }]}>✓</Text>
            )}
          </TouchableOpacity>

          <View style={styles.textArea}>
            {editing ? (
              <TextInput
                style={[styles.editInput, {
                  color: theme.textPrimary,
                  borderBottomColor: theme.accent,
                }]}
                value={editText}
                onChangeText={setEditText}
                onSubmitEditing={handleSaveEdit}
                returnKeyType="done"
                autoFocus
                maxLength={200}
              />
            ) : (
              <>
                <Text
                  style={[
                    styles.taskText,
                    { color: todo.completed ? theme.textSecondary : theme.textPrimary },
                    todo.completed && styles.taskTextDone,
                  ]}
                  numberOfLines={3}
                >
                  {todo.text}
                </Text>
                <Text style={[styles.dateText, { color: theme.textFaint }]}>
                  {formatDate(todo.createdAt)}
                </Text>
              </>
            )}
          </View>
        </View>

        {/* Boutons d'action */}
        <View style={styles.actions}>
          {editing ? (
            <>
              <TouchableOpacity
                style={[styles.actionBtn, {
                  backgroundColor: theme.successBg,
                  borderColor: theme.successBorder,
                }]}
                onPress={handleSaveEdit}
              >
                <Text style={[styles.actionBtnText, { color: theme.success }]}>✓ Sauvegarder</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.actionBtn, {
                  backgroundColor: theme.dangerBg,
                  borderColor: theme.dangerBorder,
                }]}
                onPress={handleCancelEdit}
              >
                <Text style={[styles.actionBtnText, { color: theme.danger }]}>✕ Annuler</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              {!todo.completed && (
                <TouchableOpacity
                  style={[styles.actionBtn, {
                    backgroundColor: theme.editBg,
                    borderColor: theme.editBorder,
                  }]}
                  onPress={() => setEditing(true)}
                >
                  <Text style={[styles.actionBtnText, { color: theme.editColor }]}>✏ Modifier</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.actionBtn, {
                  backgroundColor: theme.dangerBg,
                  borderColor: theme.dangerBorder,
                }]}
                onPress={handleDelete}
              >
                <Text style={[styles.actionBtnText, { color: theme.danger }]}>🗑 Suppr.</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 16,
    marginBottom: 10,
    borderWidth: 1,
    overflow: 'hidden',
  },
  sideBar: {
    width: 4,
  },
  cardContent: {
    flex: 1,
    padding: 14,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 10,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkmark: {
    fontSize: 14,
    fontWeight: '800',
  },
  textArea: { flex: 1 },
  taskText: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
  },
  taskTextDone: {
    textDecorationLine: 'line-through',
  },
  dateText: {
    fontSize: 11,
    marginTop: 4,
  },
  editInput: {
    fontSize: 16,
    borderBottomWidth: 1.5,
    paddingBottom: 4,
    paddingTop: 0,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
  },
  actionBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
