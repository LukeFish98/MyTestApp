# Mood Journal App

A beautiful, fully functional React Native mood tracking app built with Expo. Track your daily moods, maintain streaks, and view your emotional history in a clean, intuitive interface.

## Features

### 🏠 Home Screen
- **Today's Date Display**: Prominently shows the current date
- **Mood Selection**: 5 emoji buttons for different moods:
  - 😃 Happy
  - 😐 Neutral  
  - 😢 Sad
  - 😡 Angry
  - 😴 Tired
- **Optional Notes**: Add personal notes with each mood entry
- **Instant Save**: Entries are saved to AsyncStorage immediately
- **Smooth Animations**: Subtle button press animations for better UX

### 📊 History Screen
- **Scrollable Timeline**: View all previous mood entries sorted by date (newest first)
- **Streak Counter**: Track consecutive days of mood logging
- **Entry Management**: Delete individual entries with confirmation
- **Smart Date Formatting**: Shows "Today", "Yesterday", or formatted dates
- **Pull-to-Refresh**: Refresh data by pulling down

### 🎨 UI/UX Features
- **Apple-Style Design**: Clean, minimalist interface with soft pastel colors
- **Dark/Light Theme**: Toggle between themes with the theme button
- **Responsive Design**: Works perfectly on mobile and web
- **Touch-Friendly**: Large, accessible buttons and inputs
- **Smooth Transitions**: Fluid animations between screens and interactions

### 💾 Data Management
- **Offline-First**: All data stored locally using AsyncStorage
- **Persistent Storage**: Data survives app restarts and updates
- **Streak Tracking**: Automatic calculation of current and longest streaks
- **Data Integrity**: Robust error handling and data validation

## Technical Implementation

### Architecture
- **React Native + Expo**: Cross-platform mobile development
- **TypeScript**: Full type safety throughout the app
- **Context API**: State management for themes and mood data
- **AsyncStorage**: Local data persistence
- **Expo Router**: File-based navigation

### Key Components
- `HomeScreen`: Main mood entry interface
- `HistoryScreen`: Mood history and streak display
- `ThemeToggle`: Dark/light mode switcher
- `MoodJournalContext`: Global state for mood data
- `ThemeContext`: Theme management
- `Storage.ts`: AsyncStorage utilities

### Data Structure
```typescript
interface MoodEntry {
  id: string;
  date: string; // YYYY-MM-DD format
  mood: string; // emoji
  note?: string;
  timestamp: number;
}
```

## Getting Started

### Prerequisites
- Node.js (v16 or later)
- Expo CLI
- Expo Go app (for mobile testing)

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Scan the QR code with Expo Go (mobile) or press 'w' for web

### Project Structure
```
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx          # Home tab (mood entry)
│   │   └── explore.tsx        # History tab
│   └── _layout.tsx            # Root layout with providers
├── components/
│   ├── HomeScreen.tsx         # Main mood entry screen
│   ├── HistoryScreen.tsx      # Mood history display
│   └── ThemeToggle.tsx        # Theme switcher
├── contexts/
│   ├── MoodJournalContext.tsx # Mood data state management
│   └── ThemeContext.tsx       # Theme state management
├── constants/
│   └── Theme.ts               # Colors, spacing, typography
└── utils/
    └── Storage.ts             # AsyncStorage utilities
```

## Usage

### Adding a Mood Entry
1. Open the app to the Home screen
2. Select your current mood by tapping an emoji
3. Optionally add a note about your day
4. Tap "Save My Mood" to store the entry

### Viewing History
1. Navigate to the History tab
2. Scroll through your mood entries
3. View your current streak and best streak
4. Delete entries by tapping the "⋯" button and selecting "Delete"

### Changing Themes
1. Tap the theme toggle button (🌙/☀️) in the top-right corner
2. The app will instantly switch between light and dark themes

## Customization

### Adding New Moods
Edit the `MOODS` array in `components/HomeScreen.tsx`:
```typescript
const MOODS = [
  { emoji: '😃', label: 'Happy', color: '#F1C40F' },
  { emoji: '😐', label: 'Neutral', color: '#95A5A6' },
  // Add your custom moods here
];
```

### Styling
Modify colors and styling in `constants/Theme.ts`:
```typescript
export const Colors = {
  light: {
    primary: '#6B73FF',
    // Customize colors here
  },
  // ...
};
```

## Data Privacy

- **100% Local Storage**: All data stays on your device
- **No Internet Required**: Fully functional offline
- **No Data Collection**: No analytics or tracking
- **User Control**: Complete control over your data

## Future Enhancements

Potential features for future versions:
- Mood analytics and insights
- Export data functionality
- Mood reminders and notifications
- Multiple mood entries per day
- Mood categories and tags
- Data backup and restore

## Troubleshooting

### Common Issues
1. **App won't start**: Ensure all dependencies are installed with `npm install`
2. **Data not saving**: Check AsyncStorage permissions
3. **Theme not changing**: Restart the app after theme changes
4. **Streak not updating**: Check that dates are in correct format

### Support
For issues or questions, please check the console logs for error messages and ensure all dependencies are properly installed.

## License

This project is open source and available under the MIT License.

