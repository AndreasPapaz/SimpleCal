
import React, { useState, useEffect, createContext, useContext } from 'react';
import { getUserProfile, saveUserProfile } from '../utils/storage';

const CalorieGoalContext = createContext({
  dailyCalorieGoal: 2000,
  setDailyCalorieGoal: (goal: number) => {},
});

export const useCalorieGoal = () => useContext(CalorieGoalContext);

export const CalorieGoalProvider = ({ children }: { children: React.ReactNode }) => {
  const [dailyCalorieGoal, setDailyCalorieGoal] = useState(2000);

  useEffect(() => {
    const loadGoal = async () => {
      const profile = await getUserProfile();
      if (profile && profile.dailyCalorieGoal) {
        setDailyCalorieGoal(profile.dailyCalorieGoal);
      }
    };
    loadGoal();
  }, []);

  const handleSetGoal = async (goal: number) => {
    setDailyCalorieGoal(goal);
    const profile = await getUserProfile();
    await saveUserProfile({ ...profile, dailyCalorieGoal: goal });
  };

  return (
    <CalorieGoalContext.Provider value={{ dailyCalorieGoal, setDailyCalorieGoal: handleSetGoal }}>
      {children}
    </CalorieGoalContext.Provider>
  );
};
