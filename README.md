# SimpleCal - Simple Calorie Tracker

A clean and simple calorie tracking app built with React Native and Expo.

## Features

- **Daily Calorie Tracking**: Log your meals and track daily calorie intake
- **Food Database**: Search and add from a built-in database of common foods
- **Macronutrient Tracking**: Track protein, carbs, and fat intake
- **Meal Categories**: Organize food entries by breakfast, lunch, dinner, and snacks
- **History View**: View past food entries organized by date
- **Settings & Profile**: Set daily calorie goals and personal information
- **Clean UI**: Modern, iOS-inspired design with smooth navigation

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app on your mobile device (for testing)

### Installation

1. Navigate to the project directory:
   ```bash
   cd SimpleCal
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Scan the QR code with the Expo Go app on your mobile device, or press 'w' to open in web browser.

### Running on Different Platforms

- **iOS Simulator**: Press 'i' in the terminal (requires macOS)
- **Android Emulator**: Press 'a' in the terminal (requires Android Studio setup)
- **Web**: Press 'w' in the terminal
- **Physical Device**: Use Expo Go app to scan QR code

## Project Structure

```
SimpleCal/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # App screens
│   │   ├── HomeScreen.tsx     # Main dashboard
│   │   ├── AddFoodScreen.tsx  # Food logging screen
│   │   ├── HistoryScreen.tsx  # Past entries view
│   │   └── SettingsScreen.tsx # User settings
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Utility functions
│   │   └── storage.ts         # Data persistence
│   └── data/               # Static data
│       └── foodDatabase.ts    # Food database
├── App.tsx                 # Main app component
└── package.json
```

## Key Features Explained

### Home Screen
- Displays today's calorie summary with progress bar
- Shows macronutrient breakdown (protein, carbs, fat)
- Lists all food entries for the day
- Quick add button to log new foods

### Add Food Screen
- Search functionality for finding foods
- Quantity input with serving size information
- Meal type selection (breakfast, lunch, dinner, snack)
- Real-time calorie calculation

### History Screen
- Chronological view of all food entries
- Grouped by date with daily totals
- Delete functionality for individual entries

### Settings Screen
- User profile management
- Daily calorie goal setting
- BMR and recommended calorie calculation
- Activity level selection

## Data Storage

The app uses AsyncStorage for local data persistence. All food entries and user settings are stored locally on the device.

## Food Database

The app includes a built-in database of common foods with nutritional information. You can easily extend this by adding more items to `src/data/foodDatabase.ts`.

## Customization

### Adding New Foods
Edit `src/data/foodDatabase.ts` to add new food items:

```typescript
{
  id: 'unique-id',
  name: 'Food Name',
  calories: 100,
  protein: 5,
  carbs: 20,
  fat: 2,
  servingSize: '1 cup',
  brand: 'Optional Brand'
}
```

### Styling
The app uses a consistent design system with colors defined in each component's StyleSheet. Main colors:
- Primary: #007AFF (iOS blue)
- Background: #F2F2F7 (iOS light gray)
- Text: #000000 (black) / #8E8E93 (gray)
- Success: #34C759 (green)
- Error: #FF3B30 (red)

## Building for Production

### Android
```bash
expo build:android
```

### iOS
```bash
expo build:ios
```

## Future Enhancements

- Barcode scanning for packaged foods
- Photo recognition for food logging
- Social features and sharing
- Integration with fitness trackers
- Advanced analytics and insights
- Cloud sync and backup
- Custom food database management

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

