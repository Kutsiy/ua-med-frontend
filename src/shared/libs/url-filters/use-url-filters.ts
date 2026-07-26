import { useCallback, useState } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
export function useFilterState(defaults: Record<string, any>) {
  const [state, setState] = useState<Record<string, any>>(defaults);

  const update = useCallback((key: string, value: any) => {
    setState((prev) => ({
      ...prev,
      [key]: value,
    }));
  }, []);

  const reset = useCallback(
    (nextState?: Record<string, any>) => {
      setState(nextState || defaults);
    },
    [defaults],
  );

  return { state, update, reset };
}
