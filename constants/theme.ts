export const AppColors = {
  primary: "#F66668",
  primaryLight: "#FF8A8C",
  primaryDark: "#E44D50",
  secondary: "#9B95F5",
  secondaryLight: "#C7BFFF",
  sky: "#62B5FF",
  chatBlue: "#0A84FF",
  background: {
    root: "linear-gradient(180deg, #B8CAFF 0%, #DCE5FF 42%, #F3F6FF 100%)",
    surface: "#FFFFFF",
    subtle: "#EEF3FF",
    gradientTop: "#B8CAFF",
    gradientBottom: "#EEF3FF",
  },
  border: "#D5DFF8",
  messageBubble: "#0A84FF",
  slider: {
    left: "#FFA229",
    right: "#FF2E2E",
  },
  white: "#FFFFFF",
  textDark: "#17192E",
  textMuted: "#5D6588",
  textLight: "#FFFFFF",
  buttonColor: "#F66668",
  success: "#2E9B71",
};

const tintColorLight = AppColors.primary;

export const Colors = {
  light: {
    text: "#17192E",
    buttonText: "#FFFFFF",
    tabIconDefault: "#5D6588",
    tabIconSelected: tintColorLight,
    link: AppColors.primary,
    backgroundRoot: AppColors.background.root,
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: "#EEF3FF",
    backgroundTertiary: "#D5DFF8",
    border: "#D5DFF8",
  },
  dark: {
    text: "#17192E",
    buttonText: "#FFFFFF",
    tabIconDefault: "#5D6588",
    tabIconSelected: tintColorLight,
    link: AppColors.primary,
    backgroundRoot: AppColors.background.root,
    backgroundDefault: "#FFFFFF",
    backgroundSecondary: "#EEF3FF",
    backgroundTertiary: "#D5DFF8",
    border: "#D5DFF8",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  h1: { fontSize: 32, fontWeight: "700" as const },
  h2: { fontSize: 28, fontWeight: "700" as const },
  h3: { fontSize: 24, fontWeight: "600" as const },
  h4: { fontSize: 20, fontWeight: "600" as const },
  body: { fontSize: 16, fontWeight: "400" as const },
  small: { fontSize: 14, fontWeight: "400" as const },
  link: { fontSize: 16, fontWeight: "400" as const },
};

export const Fonts = {
  sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  rounded:
    "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
  mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
};
