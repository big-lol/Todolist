import React, { useState, useEffect, useCallback } from 'react';
import {
  StatusBar,
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Animated,
  TouchableOpacity,
} from 'react-native';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import FilterBar from '../components/FilterBar';
import { loadTodos, saveTodos } from '../storage/TodoStorage';
import { ThemeProvider, useTheme } from '../theme/ThemeContext';

const FILTERS = ['Toutes', 'Actives', 'Terminées'];

// ─── Composant interne (a accès au thème) ────────────────────────────────────
function AppContent() {
  const { theme, themeName, toggleTheme } = useTheme();

  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('Toutes');
  const [isLoaded, setIsLoaded] = useState(false);
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    (async () => {
      const saved = await loadTodos();
      if (saved) setTodos(saved);
      setIsLoaded(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
    })();
  }, []);

  useEffect(() => {
    if (isLoaded) saveTodos(todos);
  }, [todos, isLoaded]);

  const addTodo = useCallback((text) => {
    const newTodo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const editTodo = useCallback((id, newText) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t))
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }, []);

  const filteredTodos = todos.filter((t) => {
    if (filter === 'Actives') return !t.completed;
    if (filter === 'Terminées') return t.completed;
    return true;
  });

  const remainingCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.filter((t) => t.completed).length;

  if (!isLoaded) return null;

  const isDark = themeName === 'dark';

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.bg} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <Animated.View style={[styles.container, { opacity: fadeAnim, backgroundColor: theme.bg }]}>

          {/* ── Header ── */}
          <View style={styles.header}>
            <View style={[styles.headerAccent, { backgroundColor: theme.accent }]} />

            <View style={styles.headerTop}>
              <Text style={[styles.headerTitle, { color: theme.textPrimary }]}>
                Ma Todo List
              </Text>

              {/* Bouton bascule thème */}
              <TouchableOpacity
                style={[styles.themeBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
                onPress={toggleTheme}
                activeOpacity={0.75}
              >
                <Text style={styles.themeBtnIcon}>{isDark ? '☀️' : '🌙'}</Text>
                <Text style={[styles.themeBtnLabel, { color: theme.textSecondary }]}>
                  {isDark ? 'Clair' : 'Sombre'}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Compteurs */}
            <View style={styles.counterRow}>
              <View style={[styles.counterBadge, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <Text style={[styles.counterNumber, { color: theme.textPrimary }]}>{remainingCount}</Text>
                <Text style={[styles.counterLabel, { color: theme.textSecondary }]}>
                  {remainingCount === 1 ? 'tâche restante' : 'tâches restantes'}
                </Text>
              </View>

              {completedCount > 0 && (
                <View style={[styles.counterBadge, { backgroundColor: theme.done, borderColor: theme.doneBorder }]}>
                  <Text style={[styles.counterNumber, { color: theme.doneText }]}>{completedCount}</Text>
                  <Text style={[styles.counterLabel, { color: theme.doneText }]}>
                    {completedCount === 1 ? 'terminée' : 'terminées'}
                  </Text>
                </View>
              )}
            </View>
          </View>

          {/* ── Formulaire ── */}
          <TodoForm onAdd={addTodo} />

          {/* ── Filtres ── */}
          <FilterBar filters={FILTERS} activeFilter={filter} onSelect={setFilter} />

          {/* ── Liste ── */}
          <ScrollView
            style={styles.listScroll}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <TodoList
              todos={filteredTodos}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
              onEdit={editTodo}
              filter={filter}
            />

            {completedCount > 0 && filter !== 'Actives' && (
              <View style={styles.clearRow}>
                <Text
                  style={[styles.clearBtn, {
                    color: theme.danger,
                    borderColor: theme.dangerBorder,
                    backgroundColor: theme.dangerBg,
                  }]}
                  onPress={clearCompleted}
                >
                  🗑 Supprimer les tâches terminées ({completedCount})
                </Text>
              </View>
            )}
          </ScrollView>
        </Animated.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Composant racine — fournit le thème à toute l'app ───────────────────────
export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: { flex: 1 },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  headerAccent: {
    width: 40,
    height: 4,
    borderRadius: 2,
    marginBottom: 12,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  themeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1.5,
  },
  themeBtnIcon: { fontSize: 16 },
  themeBtnLabel: { fontSize: 13, fontWeight: '600' },
  counterRow: { flexDirection: 'row', gap: 10 },
  counterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 12,
    gap: 6,
  },
  counterNumber: { fontSize: 16, fontWeight: '700' },
  counterLabel: { fontSize: 13 },
  listScroll: { flex: 1 },
  listContent: { paddingBottom: 40, paddingHorizontal: 16 },
  clearRow: { alignItems: 'center', marginTop: 20, marginBottom: 8 },
  clearBtn: {
    fontSize: 14,
    fontWeight: '600',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderRadius: 20,
    overflow: 'hidden',
  },
});
