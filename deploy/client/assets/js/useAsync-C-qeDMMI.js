import { r as reactExports } from './index-Zfx9zPz5.js';

function useAsync(asyncFunction, immediate = false) {
  const [data, setData] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const abortControllerRef = reactExports.useRef(null);
  const execute = reactExports.useCallback(async (...args) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFunction(...args, { signal: abortControllerRef.current.signal });
      setData(result);
      return result;
    } catch (err) {
      if (err.name === "AbortError") {
        return null;
      }
      const errorMessage = err.message || "操作失败";
      setError(errorMessage);
      return null;
    } finally {
      setLoading(false);
    }
  }, [asyncFunction]);
  const reset = reactExports.useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setData(null);
    setLoading(false);
    setError(null);
  }, []);
  const cleanup = reactExports.useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);
  reactExports.useState(() => {
    return cleanup;
  });
  if (immediate && !loading && !error && !data) {
    execute();
  }
  return {
    data,
    loading,
    error,
    execute,
    reset,
    setData,
    setError
  };
}

export { useAsync as u };
