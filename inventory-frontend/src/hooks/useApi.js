import { useState, useCallback } from 'react';

/**
 * Generic async data fetching hook with loading/error state.
 * Usage: const { data, loading, error, execute } = useApi(fetchFn);
 */
export function useApi(apiFn, immediate = false, defaultData = null) {
  const [data, setData] = useState(defaultData);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);

  const execute = useCallback(async (...args) => {
    setLoading(true);
    setError(null);
    try {
      const result = await apiFn(...args);
      setData(result);
      return result;
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'An error occurred.';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  }, [apiFn]);

  return { data, loading, error, execute, setData };
}
