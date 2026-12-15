import { StoreTheme } from '../../types';

export function getStoreThemeClasses(theme: StoreTheme) {
  const isDark = theme === 'dark';
  return {
    isDark,
    surface: isDark ? 'bg-[#14100D] text-white' : 'bg-[#FFF8F0] text-[#1F1B17]',
    surfaceContainer: isDark
      ? 'bg-[#241A12] text-white border-[#4A3A2C]'
      : 'bg-white text-[#1F1B17] border-[#E5DDD5]',
    surfaceContainerHigh: isDark
      ? 'bg-[#2E2116] text-white border-[#4A3A2C]'
      : 'bg-[#F7F3EE] text-[#1F1B17] border-[#E5DDD5]',
    textMuted: isDark ? 'text-[#D8C7B4]' : 'text-[#645D59]',
    outline: isDark ? 'border-[#4A3A2C]' : 'border-[#E5DDD5]',
    primaryBg: isDark
      ? 'bg-[#FFCC00] text-[#14100D]'
      : 'bg-[#E01E26] text-white',
    primaryText: isDark ? 'text-[#FFCC00]' : 'text-[#E01E26]',
    primaryBorder: isDark ? 'border-[#FFCC00]' : 'border-[#E01E26]',
    ringFocus: isDark ? 'focus-visible:ring-[#FFCC00]' : 'focus-visible:ring-[#E01E26]',
    input: isDark
      ? 'bg-[#241A12] border-[#4A3A2C] text-white placeholder-[#D8C7B4] focus:border-[#FFCC00] focus:ring-[#FFCC00]'
      : 'bg-white border-[#E5DDD5] text-[#1F1B17] placeholder-[#645D59] focus:border-[#E01E26] focus:ring-[#E01E26]',
    inputInner: isDark
      ? 'bg-[#14100D] border-[#4A3A2C] text-white placeholder-[#D8C7B4] focus:border-[#FFCC00] focus:ring-[#FFCC00]'
      : 'bg-[#F7F3EE] border-[#E5DDD5] text-[#1F1B17] placeholder-[#645D59] focus:border-[#E01E26] focus:ring-[#E01E26]',
    pillInactive: isDark
      ? 'bg-[#241A12] border border-[#4A3A2C] text-white hover:bg-[#2E2116]'
      : 'bg-white border border-[#E5DDD5] text-[#1F1B17] hover:bg-[#F7F3EE]',
    pillActive: isDark
      ? 'bg-[#FFCC00] text-[#14100D] border border-transparent font-headline'
      : 'bg-[#E01E26] text-white border border-transparent font-headline',
  };
}
