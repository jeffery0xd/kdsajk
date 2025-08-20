import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Simple and reliable ScrollToTop component
 * Uses a single, delayed scroll reset to avoid conflicts
 */
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Simple scroll to top after a brief delay to ensure DOM is ready
    const scrollTimeout = setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
      });
    }, 0);

    return () => {
      clearTimeout(scrollTimeout);
    };
  }, [pathname]);

  return null;
};

export default ScrollToTop;
