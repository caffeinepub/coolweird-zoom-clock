import { useState, useEffect } from 'react';

interface ViewportSize {
  width: number;
  height: number;
}

/**
 * Hook that tracks the visual viewport size, which accounts for mobile browser UI
 * (address bars, toolbars) that can dynamically show/hide during scrolling.
 * Falls back to window.innerWidth/innerHeight when visualViewport is not available.
 */
export function useVisualViewportSize(): ViewportSize {
  const getSize = (): ViewportSize => {
    if (typeof window === 'undefined') {
      return { width: 900, height: 675 };
    }

    // Use visual viewport if available (modern mobile browsers)
    if (window.visualViewport) {
      return {
        width: window.visualViewport.width,
        height: window.visualViewport.height,
      };
    }

    // Fallback to window inner dimensions
    return {
      width: window.innerWidth,
      height: window.innerHeight,
    };
  };

  const [viewportSize, setViewportSize] = useState<ViewportSize>(getSize());

  useEffect(() => {
    function handleResize() {
      setViewportSize(getSize());
    }

    // Listen to visual viewport changes if available
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
      window.visualViewport.addEventListener('scroll', handleResize);
    }

    // Also listen to window resize as fallback
    window.addEventListener('resize', handleResize);
    
    // Call handler right away to get initial size
    handleResize();
    
    return () => {
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleResize);
        window.visualViewport.removeEventListener('scroll', handleResize);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return viewportSize;
}
