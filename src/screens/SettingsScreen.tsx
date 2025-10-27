import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getUserProfile, saveUserProfile } from '../utils/storage';
import { useCalorieGoal } from '../hooks/useCalorieGoal';
import { useMacroGoals } from '../hooks/useMacroGoals';

export default function SettingsScreen() {
  const { dailyCalorieGoal, setDailyCalorieGoal } = useCalorieGoal();
  const { 
    dailyProteinGoal, 
    dailyCarbsGoal, 
    dailyFatGoal,
    setDailyProteinGoal,
    setDailyCarbsGoal,
    setDailyFatGoal 
  } = useMacroGoals();
  
  const [editing, setEditing] = useState(false);
  const [tempGoals, setTempGoals] = useState({
    calories: dailyCalorieGoal.toString(),
    protein: dailyProteinGoal.toString(),
    carbs: dailyCarbsGoal.toString(),
    fat: dailyFatGoal.toString(),
  });

  useEffect(() => {
    setTempGoals({
      calories: dailyCalorieGoal.toString(),
      protein: dailyProteinGoal.toString(),
      carbs: dailyCarbsGoal.toString(),
      fat: dailyFatGoal.toString(),
    });
  }, [dailyCalorieGoal, dailyProteinGoal, dailyCarbsGoal, dailyFatGoal]);

  const handleSave = async () => {
    try {
      const calories = parseInt(tempGoals.calories) || 2000;
      const protein = parseInt(tempGoals.protein) || 150;
      const carbs = parseInt(tempGoals.carbs) || 200;
      const fat = parseInt(tempGoals.fat) || 65;

      if (calories <= 0 || protein < 0 || carbs < 0 || fat < 0) {
        Alert.alert('Error', 'All values must be positive numbers');
        return;
      }

      const profile = await getUserProfile();
      const updatedProfile = {
        ...profile,
        dailyCalorieGoal: calories,
        dailyProteinGoal: protein,
        dailyCarbsGoal: carbs,
        dailyFatGoal: fat,
      };

      await saveUserProfile(updatedProfile);
      setDailyCalorieGoal(calories);
      setDailyProteinGoal(protein);
      setDailyCarbsGoal(carbs);
      setDailyFatGoal(fat);
      setEditing(false);
      Alert.alert('Success', 'Goals updated successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save goals');
    }
  };

  const handleCancel = () => {
    setTempGoals({
      calories: dailyCalorieGoal.toString(),
      protein: dailyProteinGoal.toString(),
      carbs: dailyCarbsGoal.toString(),
      fat: dailyFatGoal.toString(),
    });
    setEditing(false);
  };

  const renderGoalItem = (
    title: string,
    value: string,
    unit: string,
    onPress?: () => void
  ) => (
    <TouchableOpacity
      style={styles.goalItem}
      onPress={onPress}
      disabled={!onPress}
    >
      <View style={styles.goalLeft}>
        <Text style={styles.goalTitle}>{title}</Text>
        <Text style={styles.goalValue}>{value} {unit}</Text>
      </View>
      {onPress && <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Set your daily nutrition goals</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Daily Goals</Text>
        
        {editing ? (
          <>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Calories</Text>
              <TextInput
                style={styles.textInput}
                value={tempGoals.calories}
                onChangeText={(text) => setTempGoals({ ...tempGoals, calories: text })}
                keyboardType="numeric"
                placeholder="2000"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Protein (g)</Text>
              <TextInput
                style={styles.textInput}
                value={tempGoals.protein}
                onChangeText={(text) => setTempGoals({ ...tempGoals, protein: text })}
                keyboardType="numeric"
                placeholder="150"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Carbs (g)</Text>
              <TextInput
                style={styles.textInput}
                value={tempGoals.carbs}
                onChangeText={(text) => setTempGoals({ ...tempGoals, carbs: text })}
                keyboardType="numeric"
                placeholder="200"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Fat (g)</Text>
              <TextInput
                style={styles.textInput}
                value={tempGoals.fat}
                onChangeText={(text) => setTempGoals({ ...tempGoals, fat: text })}
                keyboardType="numeric"
                placeholder="65"
              />
            </View>

            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            {renderGoalItem('Calories', dailyCalorieGoal.toString(), 'cal')}
            {renderGoalItem('Protein', dailyProteinGoal.toString(), 'g')}
            {renderGoalItem('Carbs', dailyCarbsGoal.toString(), 'g')}
            {renderGoalItem('Fat', dailyFatGoal.toString(), 'g')}
            
            <TouchableOpacity style={styles.editButton} onPress={() => setEditing(true)}>
              <Text style={styles.editButtonText}>Edit Goals</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Quick Tips */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Tips</Text>
        <View style={styles.tipCard}>
          <Ionicons name="bulb-outline" size={24} color="#FF9500" />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Macro Guidelines</Text>
            <Text style={styles.tipText}>
              • Protein: 0.8-1g per kg body weight{'\n'}
              • Carbs: 45-65% of total calories{'\n'}
              • Fat: 20-35% of total calories
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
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
  section: {
    margin: 16,
    marginTop: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
    padding: 20,
    paddingBottom: 12,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  goalLeft: {
    flex: 1,
  },
  goalTitle: {
    fontSize: 16,
    color: '#000000',
  },
  goalValue: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 2,
  },
  inputGroup: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E5E5EA',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#F2F2F7',
  },
  buttonRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 20,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E5EA',
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#8E8E93',
  },
  saveButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  editButton: {
    margin: 20,
    padding: 16,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    alignItems: 'center',
  },
  editButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  tipCard: {
    flexDirection: 'row',
    margin: 20,
    padding: 16,
    backgroundColor: '#FFF8E1',
    borderRadius: 8,
    alignItems: 'flex-start',
  },
  tipContent: {
    flex: 1,
    marginLeft: 12,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 14,
    color: '#8E8E93',
    lineHeight: 20,
  },
});