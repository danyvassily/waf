import { useWindowDimensions } from 'react-native';
import { BREAKPOINTS } from '@/design/tokens';

export interface ResponsiveState {
  readonly width: number;
  readonly height: number;
  readonly isTiny: boolean;
  readonly isMobile: boolean;
  readonly isTablet: boolean;
  readonly isDesktop: boolean;
  readonly isWide: boolean;
  readonly isLandscape: boolean;
  readonly containerPadding: number;
}

export function useResponsive(): ResponsiveState {
  const { width, height } = useWindowDimensions();
  const safeWidth = width > 0 ? width : 1440;
  const safeHeight = height > 0 ? height : 900;

  const isTiny = safeWidth < 375;
  const isMobile = safeWidth < BREAKPOINTS.md;
  const isTablet = safeWidth >= BREAKPOINTS.md && safeWidth < BREAKPOINTS.lg;
  const isDesktop = safeWidth >= BREAKPOINTS.lg;
  const isWide = safeWidth >= BREAKPOINTS.xl;
  const isLandscape = safeWidth > safeHeight;

  const containerPadding = isTiny ? 12 : isMobile ? 16 : isTablet ? 24 : 32;

  return {
    width: safeWidth,
    height: safeHeight,
    isTiny,
    isMobile,
    isTablet,
    isDesktop,
    isWide,
    isLandscape,
    containerPadding,
  };
}
