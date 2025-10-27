import { Food } from '../types';

export const foodDatabase: Food[] = [
  {
    id: '1',
    name: 'Apple',
    calories: 95,
    protein: 0.5,
    carbs: 25,
    fat: 0.3,
    servingSize: '1 medium (182g)',
  },
  {
    id: '2',
    name: 'Banana',
    calories: 105,
    protein: 1.3,
    carbs: 27,
    fat: 0.4,
    servingSize: '1 medium (118g)',
  },
  {
    id: '3',
    name: 'Chicken Breast',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    servingSize: '100g',
  },
  {
    id: '4',
    name: 'Brown Rice',
    calories: 111,
    protein: 2.6,
    carbs: 23,
    fat: 0.9,
    servingSize: '100g cooked',
  },
  {
    id: '5',
    name: 'Eggs',
    calories: 155,
    protein: 13,
    carbs: 1.1,
    fat: 11,
    servingSize: '2 large',
  },
  {
    id: '6',
    name: 'Greek Yogurt',
    calories: 100,
    protein: 17,
    carbs: 6,
    fat: 0,
    servingSize: '1 cup (170g)',
  },
  {
    id: '7',
    name: 'Almonds',
    calories: 164,
    protein: 6,
    carbs: 6,
    fat: 14,
    servingSize: '1 oz (28g)',
  },
  {
    id: '8',
    name: 'Salmon',
    calories: 208,
    protein: 25,
    carbs: 0,
    fat: 12,
    servingSize: '100g',
  },
  {
    id: '9',
    name: 'Avocado',
    calories: 160,
    protein: 2,
    carbs: 9,
    fat: 15,
    servingSize: '1 medium (150g)',
  },
  {
    id: '10',
    name: 'Oatmeal',
    calories: 154,
    protein: 5.3,
    carbs: 27,
    fat: 2.6,
    servingSize: '1 cup cooked',
  },
];

export const searchFood = (query: string): Food[] => {
  const lowercaseQuery = query.toLowerCase();
  return foodDatabase.filter(food => 
    food.name.toLowerCase().includes(lowercaseQuery) ||
    (food.brand && food.brand.toLowerCase().includes(lowercaseQuery))
  );
};

