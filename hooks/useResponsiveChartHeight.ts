import { useEffect, useState } from 'react';

export const useResponsiveChartHeight = () => {
  const [height, setHeight] = useState('400px');

  useEffect(() => {
    const updateHeight = () => {
      if (window.innerWidth < 640) {
        setHeight('250px');
      } else if (window.innerWidth < 1024) {
        setHeight('300px');
      } else {
        setHeight('400px');
      }
    };

    updateHeight();
    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, []);

  return height;
};
