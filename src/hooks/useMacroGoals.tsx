import React, { useState, useEffect, createContext, useContext } from 'react';
import { getUserProfile, saveUserProfile } from '../utils/storage';

interface MacroGoals {
  dailyProteinGoal: number;
  dailyCarbsGoal: number;
  dailyFatGoal: number;
  setDailyProteinGoal: (goal: number) => void;
  setDailyCarbsGoal: (goal: number) => void;
  setDailyFatGoal: (goal: number) => void;
}

const MacroGoalsContext = createContext<MacroGoals>({
  dailyProteinGoal: 150,
  dailyCarbsGoal: 200,
  dailyFatGoal: 65,
  setDailyProteinGoal: (goal: number) => {},
  setDailyCarbsGoal: (goal: number) => {},
  setDailyFatGoal: (goal: number) => {},
});

export const useMacroGoals = () => useContext(MacroGoalsContext);

export const MacroGoalsProvider = ({ children }: { children: React.ReactNode }) => {
  const [dailyProteinGoal, setDailyProteinGoal] = useState(150);
  const [dailyCarbsGoal, setDailyCarbsGoal] = useState(200);
  const [dailyFatGoal, setDailyFatGoal] = useState(65);

  useEffect(() => {
    const loadGoals = async () => {
      const profile = await getUserProfile();
      if (profile) {
        if (profile.dailyProteinGoal) setDailyProteinGoal(profile.dailyProteinGoal);
        if (profile.dailyCarbsGoal) setDailyCarbsGoal(profile.dailyCarbsGoal);
        if (profile.dailyFatGoal) setDailyFatGoal(profile.dailyFatGoal);
      }
    };
    loadGoals();
  }, []);

  const handleSetProteinGoal = async (goal: number) => {
    setDailyProteinGoal(goal);
    const profile = await getUserProfile();
    await saveUserProfile({ ...profile, dailyProteinGoal: goal });
  };

  const handleSetCarbsGoal = async (goal: number) => {
    setDailyCarbsGoal(goal);
    const profile = await getUserProfile();
    await saveUserProfile({ ...profile, dailyCarbsGoal: goal });
  };

  const handleSetFatGoal = async (goal: number) => {
    setDailyFatGoal(goal);
    const profile = await getUserProfile();
    await saveUserProfile({ ...profile, dailyFatGoal: goal });
  };

  return (
    <MacroGoalsContext.Provider value={{ 
      dailyProteinGoal, 
      dailyCarbsGoal, 
      dailyFatGoal,
      setDailyProteinGoal: handleSetProteinGoal,
      setDailyCarbsGoal: handleSetCarbsGoal,
      setDailyFatGoal: handleSetFatGoal,
    }}>
      {children}
    </MacroGoalsContext.Provider>
  );
};
