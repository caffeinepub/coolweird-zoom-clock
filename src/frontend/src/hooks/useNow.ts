import { useEffect, useState } from 'react';

export function useNow(): Date {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 50); // Update every 50ms for smooth second hand movement

    return () => clearInterval(interval);
  }, []);

  return now;
}
