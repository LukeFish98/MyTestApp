# 🌟 Supreme Mood Journal App

A **world-class, premium React Native mood tracking application** built with Expo, featuring advanced analytics, AI-powered insights, goal tracking, and stunning design.

## ✨ **Supreme Features**

### 🎯 **Core Functionality**
- **Advanced Mood Tracking**: 5 emoji-based moods with haptic feedback
- **Smart Note System**: Optional reflections with character counting
- **Streak Tracking**: Current and longest streak monitoring
- **Data Persistence**: Complete offline functionality with AsyncStorage

### 📊 **Advanced Analytics & Insights**
- **Mood Charts**: Interactive pie charts and bar graphs
- **Trend Analysis**: Weekly and monthly mood patterns
- **AI-Powered Insights**: Personalized recommendations and patterns
- **Time-Based Analysis**: Best times and days for mood tracking
- **Statistical Dashboard**: Comprehensive mood statistics

### 🎯 **Goals & Achievements System**
- **Custom Goals**: Create personalized mood tracking goals
- **Achievement Unlocks**: Gamified progress tracking
- **Streak Challenges**: 7-day, 30-day, and custom streaks
- **Progress Visualization**: Real-time goal progress tracking

### 📅 **Enhanced Calendar**
- **Monthly Overview**: Visual mood calendar with emoji dots
- **Heatmap Visualization**: Color-coded mood intensity
- **Date Navigation**: Easy month-to-month browsing
- **Mood Patterns**: Visual representation of emotional trends

### 🔔 **Smart Notifications**
- **Customizable Reminders**: Set personalized mood check times
- **Day Selection**: Choose which days to receive reminders
- **Smart Messaging**: Contextual reminder messages
- **Permission Management**: Seamless notification setup

### 💭 **Journaling Prompts**
- **Reflection Prompts**: Deep emotional exploration questions
- **Gratitude Practice**: Daily appreciation exercises
- **Challenge Check-ins**: Resilience building prompts
- **Custom Prompts**: Create your own journaling questions
- **Smart Suggestions**: Contextual prompt recommendations

### 📤 **Export & Backup**
- **Multiple Formats**: JSON, CSV export options
- **Data Sharing**: Share mood summaries and insights
- **Backup Creation**: Local data backup system
- **Import Support**: Restore from backup files

### 🎨 **Premium Design & Theming**
- **Gradient Backgrounds**: Beautiful linear gradients
- **Custom Color Themes**: 6+ premium color schemes
- **Dark/Light Mode**: Seamless theme switching
- **Smooth Animations**: 60fps transitions and micro-interactions
- **Haptic Feedback**: Tactile response for all interactions
- **Responsive Design**: Optimized for all screen sizes

### ⚙️ **Advanced Settings**
- **Customization Options**: Haptic, animation, notification toggles
- **Data Management**: Export, import, and clear data options
- **Theme Selection**: Multiple color scheme options
- **System Information**: App version and device details

## 🚀 **Getting Started**

### Prerequisites
- Node.js (v18 or higher)
- Expo CLI (`npm install -g @expo/cli`)
- Expo Go app on your mobile device

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd supreme-mood-journal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device**
   - Scan the QR code with Expo Go (Android) or Camera app (iOS)
   - Or run on simulator: `npm run ios` or `npm run android`

## 📱 **App Structure**

```
supreme-mood-journal/
├── app/
│   ├── _layout.tsx              # Root layout with providers
│   └── (tabs)/
│       ├── _layout.tsx          # Tab navigation
│       ├── index.tsx            # Home/Mood tab
│       ├── explore.tsx          # History tab
│       ├── calendar.tsx         # Calendar tab
│       ├── stats.tsx            # Analytics tab
│       ├── insights.tsx         # AI Insights tab
│       ├── goals.tsx            # Goals & Achievements tab
│       └── settings.tsx         # Settings tab
├── components/
│   ├── GradientBackground.tsx   # Gradient background component
│   ├── MoodSelector.tsx         # Enhanced mood selection
│   ├── NoteInput.tsx            # Advanced note input
│   ├── StreakCounter.tsx        # Streak display
│   ├── MonthlyCalendar.tsx      # Calendar view
│   ├── StatisticsScreen.tsx     # Statistics display
│   ├── MoodCharts.tsx           # Chart components
│   ├── MoodInsights.tsx         # AI insights
│   ├── MoodGoals.tsx            # Goals system
│   ├── MoodExport.tsx           # Export functionality
│   ├── MoodReminders.tsx        # Notification system
│   ├── MoodPrompts.tsx          # Journaling prompts
│   ├── AdvancedSettings.tsx     # Settings screen
│   └── ThemeToggle.tsx          # Theme switcher
├── contexts/
│   ├── ThemeContext.tsx         # Theme management
│   └── MoodJournalContext.tsx   # Mood data management
├── constants/
│   ├── Theme.ts                 # Design system
│   └── GlobalStyles.ts          # Global styles
├── utils/
│   └── Storage.ts               # AsyncStorage utilities
└── package.json
```

## 🎨 **Design System**

### Color Palette
- **Primary**: Indigo (#6366F1)
- **Secondary**: Pink (#EC4899)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Error**: Red (#EF4444)
- **Mood Colors**: Custom colors for each mood emoji

### Typography
- **Headings**: Bold, 700 weight
- **Body**: Regular, 400 weight
- **Captions**: Medium, 500 weight
- **Sizes**: xs (12px) to xxl (32px)

### Spacing
- **xs**: 4px
- **sm**: 8px
- **md**: 16px
- **lg**: 24px
- **xl**: 32px
- **xxl**: 48px

## 🔧 **Technical Features**

### State Management
- **React Context**: Global state for themes and mood data
- **AsyncStorage**: Persistent local storage
- **Real-time Updates**: Instant UI updates

### Performance
- **Optimized Rendering**: Efficient component updates
- **Lazy Loading**: On-demand component loading
- **Memory Management**: Proper cleanup and optimization

### Accessibility
- **Screen Reader Support**: Proper accessibility labels
- **High Contrast**: Accessible color combinations
- **Touch Targets**: Minimum 44px touch areas

## 📊 **Analytics & Insights**

### Mood Patterns
- **Weekly Trends**: 7-day mood analysis
- **Monthly Overview**: Calendar-based mood tracking
- **Time Analysis**: Best times for mood logging
- **Day Patterns**: Weekly mood distribution

### AI-Powered Insights
- **Mood Recommendations**: Personalized suggestions
- **Pattern Recognition**: Automatic trend detection
- **Goal Suggestions**: Smart goal recommendations
- **Achievement Predictions**: Progress forecasting

## 🎯 **Goals & Achievements**

### Default Goals
- **7-Day Streak**: Track mood for 7 consecutive days
- **30-Day Streak**: Track mood for 30 consecutive days
- **100 Entries**: Log 100 total mood entries
- **Positive Week**: 5 positive moods in a week

### Custom Goals
- **Create Goals**: Set personalized objectives
- **Progress Tracking**: Real-time goal monitoring
- **Achievement Unlocks**: Gamified progress system

## 🔔 **Notifications**

### Reminder Types
- **Morning Check-in**: Start your day with mood tracking
- **Evening Reflection**: End your day with reflection
- **Midday Check**: Midday mood assessment

### Customization
- **Time Selection**: Choose reminder times
- **Day Selection**: Select which days to receive reminders
- **Message Customization**: Personalize reminder messages

## 📤 **Export & Backup**

### Export Formats
- **JSON**: Complete data export for technical analysis
- **CSV**: Spreadsheet-compatible format
- **Summary**: Shareable mood summary

### Backup Features
- **Local Backup**: Device storage backup
- **Data Recovery**: Restore from backup files
- **Version Control**: Track data changes

## 🎨 **Theming**

### Color Themes
- **Default**: Indigo and pink
- **Ocean**: Blue and cyan
- **Forest**: Green and emerald
- **Sunset**: Orange and red
- **Lavender**: Purple and violet
- **Rose**: Pink and rose

### Customization
- **Theme Selection**: Choose from 6+ themes
- **Dark/Light Mode**: Automatic theme switching
- **Custom Colors**: Personalize color schemes

## 🚀 **Performance**

### Optimization
- **60fps Animations**: Smooth transitions
- **Efficient Rendering**: Optimized component updates
- **Memory Management**: Proper cleanup
- **Lazy Loading**: On-demand loading

### Responsiveness
- **Mobile First**: Optimized for mobile devices
- **Tablet Support**: Responsive tablet layouts
- **Web Compatibility**: Cross-platform support

## 🔒 **Privacy & Security**

### Data Protection
- **Local Storage**: All data stays on device
- **No Cloud Sync**: Complete privacy
- **Encrypted Storage**: Secure data storage
- **No Tracking**: No analytics or tracking

### Permissions
- **Notifications**: Optional reminder permissions
- **File System**: Export/import functionality
- **No Network**: Completely offline

## 📱 **Platform Support**

### Mobile
- **iOS**: 13.0+ (iPhone, iPad)
- **Android**: API 21+ (Android 5.0+)

### Web
- **Chrome**: Latest version
- **Safari**: Latest version
- **Firefox**: Latest version
- **Edge**: Latest version

## 🛠️ **Development**

### Scripts
```bash
npm start          # Start development server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run on web
npm run lint       # Run linter
```

### Building
```bash
expo build:android  # Build for Android
expo build:ios      # Build for iOS
expo build:web      # Build for web
```

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 **License**

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 **Acknowledgments**

- **Expo Team**: For the amazing development platform
- **React Native Community**: For the robust framework
- **Design Inspiration**: Modern mobile app design patterns
- **Open Source**: For the amazing libraries and tools

## 📞 **Support**

For support, questions, or feature requests:
- Create an issue on GitHub
- Contact the development team
- Check the documentation

---

**🌟 Built with ❤️ for better emotional well-being**

*Track your mood, understand your patterns, and build emotional intelligence with the Supreme Mood Journal App.*
