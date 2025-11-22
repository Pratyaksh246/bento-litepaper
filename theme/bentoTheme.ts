// /theme/bentoTheme.ts

export const bentoTheme = {
  mode: "light" as const,
  colors: {
    primary: "#0074ff",
    primarySoft: "rgba(0, 116, 255, 0.08)",
    accentRed: "#FF5722",
    accentYellow: "#FFC107",
    accentGreen: "#00C853",

    background: "#ffffff",
    backgroundMuted: "#f8f8f8",
    surface: "#f3f3f4",

    borderSubtle: "#ececed",
    borderStrong: "#d1d5db",

    textPrimary: "#000000e0",
    textSecondary: "#00000099",
    textMuted: "#00000073",
    textOnPrimary: "#ffffff",

    chartPalette: [
      "#0074ff",  // Blue
      "#FFC107",  // Yellow
      "#FF5722",  // Red
      "#00C853",  // Green
      "#0074ff",  // Blue (repeat)
      "#FFC107",  // Yellow (repeat)
    ],
  },
  typography: {
    fontFamily:
      "Inter, system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
    h1: { fontSize: "2.5rem", lineHeight: "1.1", fontWeight: 700 },
    h2: { fontSize: "2rem", lineHeight: "1.15", fontWeight: 700 },
    h3: { fontSize: "1.5rem", lineHeight: "1.2", fontWeight: 600 },
    body: { fontSize: "0.95rem", lineHeight: "1.6", fontWeight: 400 },
  },
  radius: {
    card: "16px",
    pill: "9999px",
  },
  shadows: {
    card: "0 10px 30px rgba(0, 0, 0, 0.08)",
  },
};

export const bentoEchartsTheme = {
  backgroundColor: "transparent",
  textStyle: {
    fontFamily: bentoTheme.typography.fontFamily,
    color: bentoTheme.colors.textSecondary,
  },
  color: bentoTheme.colors.chartPalette,
  tooltip: {
    backgroundColor: "#ffffff",
    borderColor: bentoTheme.colors.borderSubtle,
    borderWidth: 1,
    textStyle: {
      color: bentoTheme.colors.textPrimary,
      fontSize: 12,
    },
    padding: 10,
    extraCssText: `
      box-shadow: var(--bento-shadow-card);
      border-radius: var(--bento-radius-card);
    `,
  },
  legend: {
    textStyle: {
      color: bentoTheme.colors.textSecondary,
      fontSize: 12,
    },
  },
  xAxis: {
    axisLine: { lineStyle: { color: bentoTheme.colors.borderSubtle } },
    axisLabel: { color: bentoTheme.colors.textSecondary, fontSize: 11 },
    splitLine: {
      lineStyle: {
        color: bentoTheme.colors.borderSubtle,
        type: 'solid',
        width: 1
      }
    },
  },
  yAxis: {
    axisLabel: { color: bentoTheme.colors.textSecondary, fontSize: 11 },
    axisLine: { lineStyle: { color: bentoTheme.colors.borderSubtle } },
    splitLine: {
      lineStyle: {
        color: bentoTheme.colors.borderSubtle,
        type: 'solid',
        width: 1
      }
    },
  },
};
