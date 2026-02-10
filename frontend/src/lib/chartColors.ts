// Theme-aware chart colors utility
export const getChartColors = (isDark: boolean) => ({
  // Axis colors
  axis: {
    stroke: isDark ? '#6B7280' : '#9CA3AF',
    tick: isDark ? '#6B7280' : '#6B7280',
  },
  // Grid color
  grid: {
    stroke: isDark ? '#64748B' : '#E5E7EB',
  },
  // Tooltip
  tooltip: {
    background: isDark ? '#1F2937' : '#FFFFFF',
    border: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
    text: isDark ? '#E5E7EB' : '#111827',
  },
  // Primary colors - same for both themes
  primary: '#3B82F6',
  primaryLight: '#60A5FA',
  primaryDark: '#2563EB',
  
  // Secondary colors
  secondary: '#06B6D4',
  
  // Success / positive
  success: '#22C55E',
  successLight: '#4ADE80',
  
  // Error / negative
  error: '#EF4444',
  errorLight: '#F87171',
  
  // Warning
  warning: '#F59E0B',
  
  // AI / Purple
  ai: '#A78BFA',
  aiDark: '#8B5CF6',
  
  // Gradient stops for areas
  gradientStart: isDark ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.2)',
  gradientEnd: isDark ? 'rgba(59, 130, 246, 0)' : 'rgba(59, 130, 246, 0)',
  
  // Chart background
  chartBg: isDark ? '#0D1117' : '#FFFFFF',
  
  // Category colors for bar charts
  categories: {
    electronics: '#3B82F6',
    clothing: '#60A5FA',
    homeDecor: '#93C5FD',
    books: '#BFDBFE',
  },
  
  // Pie chart colors
  pie: [
    '#3B82F6',
    '#22C55E',
    '#A78BFA',
    '#F59E0B',
    '#EF4444',
    '#06B6D4',
  ],
  
  // Text colors
  text: {
    primary: isDark ? '#E5E7EB' : '#111827',
    secondary: isDark ? '#9CA3AF' : '#6B7280',
  },
  
  // Paper/Card background
  paper: isDark ? '#0D1117' : '#FFFFFF',
  
  // Border
  border: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.08)',
});

export type ChartColors = ReturnType<typeof getChartColors>;
