import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  deleteDoc, 
  doc,
  updateDoc 
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { FoodEntry, DailySummary } from '../types';

const FOOD_ENTRIES_COLLECTION = 'foodEntries';

export const addFoodEntryToCloud = async (entry: FoodEntry, userId: string): Promise<void> => {
  try {
    await addDoc(collection(db, FOOD_ENTRIES_COLLECTION), {
      ...entry,
      userId,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error('Error adding food entry to cloud:', error);
    throw error;
  }
};

export const getFoodEntriesFromCloud = async (userId: string): Promise<FoodEntry[]> => {
  try {
    const q = query(
      collection(db, FOOD_ENTRIES_COLLECTION),
      where('userId', '==', userId),
      orderBy('date', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const entries: FoodEntry[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      entries.push({
        id: doc.id,
        title: data.title,
        food: data.food,
        quantity: data.quantity,
        date: data.date,
        mealType: data.mealType,
      });
    });
    
    return entries;
  } catch (error) {
    console.error('Error getting food entries from cloud:', error);
    throw error;
  }
};

export const getTodaySummaryFromCloud = async (userId: string): Promise<DailySummary> => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const q = query(
      collection(db, FOOD_ENTRIES_COLLECTION),
      where('userId', '==', userId),
      where('date', '==', today)
    );
    
    const querySnapshot = await getDocs(q);
    const todayEntries: FoodEntry[] = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      todayEntries.push({
        id: doc.id,
        title: data.title,
        food: data.food,
        quantity: data.quantity,
        date: data.date,
        mealType: data.mealType,
      });
    });
    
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
    console.error('Error getting today summary from cloud:', error);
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

export const deleteFoodEntryFromCloud = async (entryId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, FOOD_ENTRIES_COLLECTION, entryId));
  } catch (error) {
    console.error('Error deleting food entry from cloud:', error);
    throw error;
  }
};

export const syncLocalDataToCloud = async (localEntries: FoodEntry[], userId: string): Promise<void> => {
  try {
    // Get existing cloud entries
    const cloudEntries = await getFoodEntriesFromCloud(userId);
    const cloudEntryIds = new Set(cloudEntries.map(entry => entry.id));
    
    // Add local entries that don't exist in cloud
    for (const entry of localEntries) {
      if (!cloudEntryIds.has(entry.id)) {
        await addFoodEntryToCloud(entry, userId);
      }
    }
  } catch (error) {
    console.error('Error syncing local data to cloud:', error);
    throw error;
  }
};
