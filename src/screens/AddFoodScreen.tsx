import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FoodEntry } from '../types';
import { addFoodEntry } from '../utils/storage';

export default function AddFoodScreen({ navigation }: any) {
  const [logData, setLogData] = useState({
    title: '',
    calories: '',
    carbs: '',
    fat: '',
    protein: '',
  });
  const [mealType, setMealType] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [showMealTypeModal, setShowMealTypeModal] = useState(false);

  const handleAddFood = async () => {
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
        mealType,
      };

      await addFoodEntry(newEntry);
      Alert.alert('Success', 'Food entry added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to add food entry');
    }
  };

  const mealTypes = [
    { key: 'breakfast', label: 'Breakfast', icon: 'sunny-outline' },
    { key: 'lunch', label: 'Lunch', icon: 'restaurant-outline' },
    { key: 'dinner', label: 'Dinner', icon: 'moon-outline' },
    { key: 'snack', label: 'Snack', icon: 'cafe-outline' },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Food</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Input Form */}
      <View style={styles.formContainer}>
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

        {/* Meal Type Selection */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Meal Type</Text>
          <TouchableOpacity
            style={styles.mealTypeButton}
            onPress={() => setShowMealTypeModal(true)}
          >
            <Ionicons 
              name={mealTypes.find(m => m.key === mealType)?.icon as any} 
              size={20} 
              color="#007AFF" 
            />
            <Text style={styles.mealTypeText}>
              {mealTypes.find(m => m.key === mealType)?.label}
            </Text>
            <Ionicons name="chevron-down" size={20} color="#8E8E93" />
          </TouchableOpacity>
        </View>

        {/* Add Button */}
        <TouchableOpacity style={styles.addButton} onPress={handleAddFood}>
          <Text style={styles.addButtonText}>Add Log Entry</Text>
        </TouchableOpacity>
      </View>

      {/* Meal Type Modal */}
      <Modal
        visible={showMealTypeModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMealTypeModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Meal Type</Text>
            {mealTypes.map((meal) => (
              <TouchableOpacity
                key={meal.key}
                style={[
                  styles.mealTypeOption,
                  mealType === meal.key && styles.mealTypeOptionSelected
                ]}
                onPress={() => {
                  setMealType(meal.key as any);
                  setShowMealTypeModal(false);
                }}
              >
                <Ionicons 
                  name={meal.icon as any} 
                  size={24} 
                  color={mealType === meal.key ? '#007AFF' : '#8E8E93'} 
                />
                <Text style={[
                  styles.mealTypeOptionText,
                  mealType === meal.key && styles.mealTypeOptionTextSelected
                ]}>
                  {meal.label}
                </Text>
                {mealType === meal.key && (
                  <Ionicons name="checkmark" size={20} color="#007AFF" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  formContainer: {
    flex: 1,
    padding: 20,
  },
  inputContainer: {
    marginBottom: 20,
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
  mealTypeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#F9F9F9',
  },
  mealTypeText: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
    marginLeft: 12,
  },
  addButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 20,
    textAlign: 'center',
  },
  mealTypeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  mealTypeOptionSelected: {
    backgroundColor: '#F2F2F7',
  },
  mealTypeOptionText: {
    flex: 1,
    fontSize: 16,
    color: '#000000',
    marginLeft: 12,
  },
  mealTypeOptionTextSelected: {
    color: '#007AFF',
    fontWeight: '500',
  },
});