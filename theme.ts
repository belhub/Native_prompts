export const COLORS = {
  primary: "#f56900",
  primarySoft: "#f56a000f",
  surface: "#fff",
  surfaceAlt: "#f5f5f5",
  background: "#f9f9f9",
  text: "#333",
  textMuted: "#666",
  textSubtle: "#999",
  border: "#e0e0e0",
  borderSubtle: "#eee",
  placeholder: "#ccc",
  success: "#4CAF50",
  error: "#ff4444",
  errorSoft: "#ff6b6b",
  overlay: "rgba(0, 0, 0, 0.5)",
  cardBackground: "#fff",
  chipBackground: "#f0f0f0",
  disabled: "#ddd",
  successSoft: "#f0f8f0",
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  round: 9999,
} as const;

export const SHADOWS = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  subtleCard: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
} as const;
