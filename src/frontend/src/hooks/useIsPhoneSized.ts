import { useVisualViewportSize } from './useVisualViewportSize';

/**
 * Hook to detect if the current viewport is phone-sized.
 * Uses a common mobile breakpoint of 768px width.
 * Updates automatically on resize/orientation changes and visual viewport changes.
 */
export function useIsPhoneSized(): boolean {
  const { width } = useVisualViewportSize();
  
  // Consider devices with width <= 768px as phone-sized
  // This covers most phones in both portrait and landscape
  return width <= 768;
}
