import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@todos_v1';

export async function saveTodos(todos) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (e) {
    console.warn('Erreur lors de la sauvegarde des tâches :', e);
  }
}

export async function loadTodos() {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.warn('Erreur lors du chargement des tâches :', e);
    return [];
  }
}

export async function clearAllTodos() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('Erreur lors de la suppression des tâches :', e);
  }
}
