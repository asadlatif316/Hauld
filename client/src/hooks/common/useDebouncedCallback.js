import { useCallback, useEffect, useRef } from 'react';

export const useDebouncedCallback = (callback, delay = 500) => {
  const timeout = useRef(null);

  useEffect(() => () => clearTimeout(timeout.current), [callback, delay]);

  return useCallback((...args) => {
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => callback(...args), delay);
  }, [callback, delay]);
};
