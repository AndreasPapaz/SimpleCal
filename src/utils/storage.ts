import AsyncStorage from '@react-native-async-storage/async-storage';
import { FoodEntry, DailySummary } from '../types';

const FOOD_ENTRIES_KEY = 'food_entries';
const USER_PROFILE_KEY = 'user_profile';

export const addFoodEntry = async (entry: FoodEntry): Promise<void> => {
  try {
    const existingEntries = await getFoodEntries();
    const updatedEntries = [...existingEntries, entry];
    await AsyncStorage.setItem(FOOD_ENTRIES_KEY, JSON.stringify(updatedEntries));
  } catch (error) {
    console.error('Error adding food entry:', error);
    throw error;
  }
};

export const getFoodEntries = async (): Promise<FoodEntry[]> => {
  try {
    const entries = await AsyncStorage.getItem(FOOD_ENTRIES_KEY);
    return entries ? JSON.parse(entries) : [];
  } catch (error) {
    console.error('Error getting food entries:', error);
    return [];
  }
};

export const deleteFoodEntry = async (entryId: string): Promise<void> => {
  try {
    const existingEntries = await getFoodEntries();
    const updatedEntries = existingEntries.filter(entry => entry.id !== entryId);
    await AsyncStorage.setItem(FOOD_ENTRIES_KEY, JSON.stringify(updatedEntries));
  } catch (error) {
    console.error('Error deleting food entry:', error);
    throw error;
  }
};

export const getTodaySummary = async (): Promise<DailySummary> => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const allEntries = await getFoodEntries();
    const todayEntries = allEntries.filter(entry => entry.date === today);
    
    const totalCalories = todayEntries.reduce((sum, entry) => 
      sum + (entry.food.calories * entry.quantity), 0
    );
    
    const totalProtein = todayEntries.reduce((sum, entry) => 
      sum + (entry.food.protein * entry.quantity), 0
    );
    
    const totalCarbs = todayEntries.reduce((sum, entry) => 
      sum + (entry.food.carbs * entry.quantity), 0
    );
    
    const totalFat = todayEntries.reduce((sum, entry) => 
      sum + (entry.food.fat * entry.quantity), 0
    );

    return {
      date: today,
      totalCalories: Math.round(totalCalories),
      totalProtein: Math.round(totalProtein * 10) / 10,
      totalCarbs: Math.round(totalCarbs * 10) / 10,
      totalFat: Math.round(totalFat * 10) / 10,
      entries: todayEntries,
    };
  } catch (error) {
    console.error('Error getting today summary:', error);
    return {
      date: new Date().toISOString().split('T')[0],
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      entries: [],
    };
  }
};

export const getDateSummary = async (date: string): Promise<DailySummary> => {
  try {
    const allEntries = await getFoodEntries();
    const dateEntries = allEntries.filter(entry => entry.date === date);
    
    const totalCalories = dateEntries.reduce((sum, entry) => 
      sum + (entry.food.calories * entry.quantity), 0
    );
    
    const totalProtein = dateEntries.reduce((sum, entry) => 
      sum + (entry.food.protein * entry.quantity), 0
    );
    
    const totalCarbs = dateEntries.reduce((sum, entry) => 
      sum + (entry.food.carbs * entry.quantity), 0
    );
    
    const totalFat = dateEntries.reduce((sum, entry) => 
      sum + (entry.food.fat * entry.quantity), 0
    );

    return {
      date,
      totalCalories: Math.round(totalCalories),
      totalProtein: Math.round(totalProtein * 10) / 10,
      totalCarbs: Math.round(totalCarbs * 10) / 10,
      totalFat: Math.round(totalFat * 10) / 10,
      entries: dateEntries,
    };
  } catch (error) {
    console.error('Error getting date summary:', error);
    return {
      date,
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFat: 0,
      entries: [],
    };
  }
};

export const getUserProfile = async () => {
  try {
    const profile = await AsyncStorage.getItem(USER_PROFILE_KEY);
    return profile ? JSON.parse(profile) : null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    return null;
  }
};

export const saveUserProfile = async (profile: any): Promise<void> => {
  try {
    await AsyncStorage.setItem(USER_PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error('Error saving user profile:', error);
    throw error;
  }
};

