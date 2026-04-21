import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import TodoItem from './TodoItem';
import { useTheme } from '../theme/ThemeContext';

const EMPTY_MESSAGES = {
  Toutes:    { icon: '📋', title: "Aucune tâche pour l'instant", sub: 'Ajoutez votre première tâche ci-dessus.' },
  Actives:   { icon: '🎉', title: 'Tout est fait !',            sub: "Vous n'avez aucune tâche active en cours." },
  Terminées: { icon: '⏳', title: 'Rien de terminé',             sub: 'Marquez vos tâches comme terminées pour les voir ici.' },
};

export default function TodoList({ todos, onToggle, onDelete, onEdit, filter }) {
  const { theme } = useTheme();

  if (todos.length === 0) {
    const msg = EMPTY_MESSAGES[filter] || EMPTY_MESSAGES['Toutes'];
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyIcon}>{msg.icon}</Text>
        <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>{msg.title}</Text>
        <Text style={[styles.emptySub,   { color: theme.textSecondary }]}>{msg.sub}</Text>
      </View>
    );
  }

  return (
    <View>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 32,
  },
  emptyIcon:  { fontSize: 52, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 8 },
  emptySub:   { fontSize: 14, textAlign: 'center', lineHeight: 20 },
});
