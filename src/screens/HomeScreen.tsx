import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DailySummary, FoodEntry } from '../types';
import { getTodaySummary, addFoodEntry, deleteFoodEntry } from '../utils/storage';
import { useCalorieGoal } from '../hooks/useCalorieGoal';

export default function HomeScreen({ navigation }: any) {
  const [dailySummary, setDailySummary] = useState<DailySummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [logData, setLogData] = useState({
    title: '',
    calories: '',
    carbs: '',
    fat: '',
    protein: '',
  });
  const { dailyCalorieGoal } = useCalorieGoal();

  const loadTodaySummary = async () => {
    try {
      const summary = await getTodaySummary();
      setDailySummary(summary);
    } catch (error) {
      console.error('Error loading daily summary:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadTodaySummary();
    });

    return unsubscribe;
  }, [navigation]);

  const handleDeleteEntry = async (entryId: string) => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this food entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteFoodEntry(entryId);
              await loadTodaySummary();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete entry');
            }
          },
        },
      ]
    );
  };

  const getRemainingCalories = () => {
    if (!dailySummary) return 0;
    return Math.max(0, dailyCalorieGoal - dailySummary.totalCalories);
  };

  const getProgressPercentage = () => {
    if (!dailySummary) return 0;
    return Math.min(100, (dailySummary.totalCalories / dailyCalorieGoal) * 100);
  };

  const handleAddSimpleLog = async () => {
    const { title, calories, carbs, fat, protein } = logData;
    
    // Validate title
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title for this log entry');
      return;
    }
    
    // Parse values with defaults of 0 for empty fields
    const caloriesNum = calories ? parseFloat(calories) : 0;
    const carbsNum = carbs ? parseFloat(carbs) : 0;
    const fatNum = fat ? parseFloat(fat) : 0;
    const proteinNum = protein ? parseFloat(protein) : 0;

    // Validate that entered values are valid numbers
    if ((calories && isNaN(caloriesNum)) || 
        (carbs && isNaN(carbsNum)) || 
        (fat && isNaN(fatNum)) || 
        (protein && isNaN(proteinNum))) {
      Alert.alert('Error', 'Please enter valid numbers');
      return;
    }

    if (caloriesNum < 0 || carbsNum < 0 || fatNum < 0 || proteinNum < 0) {
      Alert.alert('Error', 'Values must be positive numbers');
      return;
    }

    // Check if at least one field has a value greater than 0
    if (caloriesNum === 0 && carbsNum === 0 && fatNum === 0 && proteinNum === 0) {
      Alert.alert('Error', 'Please enter at least one nutrition value greater than 0');
      return;
    }

    try {
      const today = new Date().toISOString().split('T')[0];
      const newEntry: FoodEntry = {
        id: Date.now().toString(),
        title: title.trim(),
        food: {
          id: Date.now().toString(),
          name: 'Custom Log',
          calories: caloriesNum,
          protein: proteinNum,
          carbs: carbsNum,
          fat: fatNum,
          servingSize: '1 serving',
        },
        quantity: 1,
        date: today,
        mealType: 'snack',
      };

      await addFoodEntry(newEntry);
      await loadTodaySummary();
      setShowAddModal(false);
      setLogData({ title: '', calories: '', carbs: '', fat: '', protein: '' });
      Alert.alert('Success', 'Log entry added successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to add log entry');
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>SimpleCal</Text>
            <Text style={styles.subtitle}>Today's Summary</Text>
          </View>
          <TouchableOpacity
            style={styles.simpleAddButton}
            onPress={() => setShowAddModal(true)}
          >
            <Ionicons name="add-circle" size={32} color="#007AFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Calorie Progress */}
      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Calories</Text>
          <Text style={styles.progressSubtitle}>
            {dailySummary?.totalCalories || 0} / {dailyCalorieGoal}
          </Text>
        </View>
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${getProgressPercentage()}%` }
            ]}
          />
        </View>
        <Text style={styles.remainingText}>
          {getRemainingCalories()} remaining
        </Text>
      </View>

      {/* Macronutrients */}
      <View style={styles.macrosCard}>
        <Text style={styles.macrosTitle}>Macronutrients</Text>
        <View style={styles.macrosGrid}>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{dailySummary?.totalProtein || 0}g</Text>
            <Text style={styles.macroLabel}>Protein</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{dailySummary?.totalCarbs || 0}g</Text>
            <Text style={styles.macroLabel}>Carbs</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>{dailySummary?.totalFat || 0}g</Text>
            <Text style={styles.macroLabel}>Fat</Text>
          </View>
        </View>
      </View>

      {/* Food Entries */}
      <View style={styles.entriesCard}>
        <View style={styles.entriesHeader}>
          <Text style={styles.entriesTitle}>Today's Meals</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddFood')}
          >
            <Ionicons name="add" size={24} color="#007AFF" />
          </TouchableOpacity>
        </View>
        
        {dailySummary?.entries && dailySummary.entries.length > 0 ? (
          dailySummary.entries.map((entry) => (
            <View key={entry.id} style={styles.entryItem}>
              <View style={styles.entryInfo}>
                <Text style={styles.entryName}>{entry.title}</Text>
                <Text style={styles.entryDetails}>
                  {entry.quantity} serving{entry.quantity !== 1 ? 's' : ''} • {entry.mealType}
                </Text>
                <Text style={styles.entryCalories}>
                  {Math.round(entry.food.calories * entry.quantity)} cal
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => handleDeleteEntry(entry.id)}
                style={styles.deleteButton}
              >
                <Ionicons name="trash-outline" size={20} color="#FF3B30" />
              </TouchableOpacity>
            </View>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="restaurant-outline" size={48} color="#C7C7CC" />
            <Text style={styles.emptyText}>No meals logged today</Text>
            <Text style={styles.emptySubtext}>Tap + to add your first meal</Text>
          </View>
        )}
      </View>

      {/* Simple Add Modal */}
      <Modal
        visible={showAddModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Quick Log</Text>
              <TouchableOpacity
                onPress={() => setShowAddModal(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#8E8E93" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Title *</Text>
              <TextInput
                style={styles.input}
                value={logData.title}
                onChangeText={(text) => setLogData({ ...logData, title: text })}
                placeholder="Enter a title for this log"
                autoFocus={true}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Calories (optional)</Text>
              <TextInput
                style={styles.input}
                value={logData.calories}
                onChangeText={(text) => setLogData({ ...logData, calories: text })}
                placeholder="Enter calories (default: 0)"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Protein (g) (optional)</Text>
              <TextInput
                style={styles.input}
                value={logData.protein}
                onChangeText={(text) => setLogData({ ...logData, protein: text })}
                placeholder="Enter protein (default: 0)"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Carbs (g) (optional)</Text>
              <TextInput
                style={styles.input}
                value={logData.carbs}
                onChangeText={(text) => setLogData({ ...logData, carbs: text })}
                placeholder="Enter carbs (default: 0)"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Fat (g) (optional)</Text>
              <TextInput
                style={styles.input}
                value={logData.fat}
                onChangeText={(text) => setLogData({ ...logData, fat: text })}
                placeholder="Enter fat (default: 0)"
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity
              style={styles.addLogButton}
              onPress={handleAddSimpleLog}
            >
              <Text style={styles.addLogButtonText}>Add Log</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  simpleAddButton: {
    padding: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000000',
  },
  subtitle: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 4,
  },
  progressCard: {
    margin: 16,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  progressSubtitle: {
    fontSize: 16,
    color: '#8E8E93',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E5EA',
    borderRadius: 4,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 4,
  },
  remainingText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  macrosCard: {
    margin: 16,
    marginTop: 0,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  macrosTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 16,
  },
  macrosGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  macroLabel: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  entriesCard: {
    margin: 16,
    marginTop: 0,
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  entriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  entriesTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F2F2F7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  entryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  entryInfo: {
    flex: 1,
  },
  entryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
  },
  entryDetails: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  entryCalories: {
    fontSize: 14,
    color: '#007AFF',
    marginTop: 2,
    fontWeight: '500',
  },
  deleteButton: {
    padding: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    color: '#8E8E93',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#C7C7CC',
    marginTop: 4,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  closeButton: {
    padding: 4,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#F9F9F9',
  },
  addLogButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  addLogButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

