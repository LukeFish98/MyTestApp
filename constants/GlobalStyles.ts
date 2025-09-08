import { Dimensions, StyleSheet } from 'react-native';
import { BorderRadius, Colors, FontSizes, Spacing } from './Theme';

const { width, height } = Dimensions.get('window');

export const GlobalStyles = {
  // Container styles
  container: {
    flex: 1,
  },
  
  safeArea: {
    flex: 1,
    paddingTop: 50, // Account for status bar
  },
  
  screenContainer: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  
  // Card styles
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  
  cardDark: {
    backgroundColor: 'rgba(45, 45, 45, 0.95)',
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  
  // Button styles
  primaryButton: {
    backgroundColor: Colors.light.primary,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.light.primary,
  },
  
  // Text styles
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  
  subtitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  
  body: {
    fontSize: FontSizes.md,
    lineHeight: 22,
  },
  
  caption: {
    fontSize: FontSizes.sm,
    opacity: 0.7,
  },
  
  // Layout helpers
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  spaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Spacing helpers
  marginBottom: (size: keyof typeof Spacing) => ({
    marginBottom: Spacing[size],
  }),
  
  marginTop: (size: keyof typeof Spacing) => ({
    marginTop: Spacing[size],
  }),
  
  padding: (size: keyof typeof Spacing) => ({
    padding: Spacing[size],
  }),
  
  // Gradient backgrounds
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  
  // Animation presets
  fadeIn: {
    opacity: 1,
  },
  
  fadeOut: {
    opacity: 0,
  },
  
  scaleIn: {
    transform: [{ scale: 1 }],
  },
  
  scaleOut: {
    transform: [{ scale: 0.9 }],
  },
  
  // Responsive helpers
  isSmallScreen: width < 375,
  isMediumScreen: width >= 375 && width < 414,
  isLargeScreen: width >= 414,
  
  // Mood button specific
  moodButtonSize: Math.min((width - Spacing.lg * 2 - Spacing.md * 4) / 5, 70),
  
  // Calendar specific
  calendarDaySize: Math.min((width - Spacing.lg * 2 - Spacing.sm * 6) / 7, 50),
};

export const createThemedStyles = (colors: typeof Colors.light) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  card: {
    backgroundColor: colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  
  secondaryButton: {
    backgroundColor: 'transparent',
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  
  title: {
    fontSize: FontSizes.xxl,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  
  subtitle: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  
  body: {
    fontSize: FontSizes.md,
    color: colors.text,
    lineHeight: 22,
  },
  
  caption: {
    fontSize: FontSizes.sm,
    color: colors.textSecondary,
    opacity: 0.7,
  },
  
  input: {
    backgroundColor: colors.surface,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    fontSize: FontSizes.md,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
});

