import { useCallback, useEffect, useState } from 'react';

/**
 * Fetches JSON from a relative API path (served through the Vite proxy).
 * - Aborts the in-flight request when the path/scenario changes or the component unmounts,
 *   so a stale response can never overwrite newer state.
 * - Exposes `retry` to re-run the request after a failure.
 */
export default function useApi(path, scenario) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const query = scenario && scenario !== 'normal' ? `?scenario=${scenario}` : '';
    setState({ status: 'loading', data: null, error: null });

    fetch(`${path}${query}`, { signal: controller.signal, headers: { Accept: 'application/json' } })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Request failed (HTTP ${response.status})`);
        }
        return response.json();
      })
      .then((data) => setState({ status: 'success', data, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setState({ status: 'error', data: null, error: error.message || 'Network error' });
      });

    return () => controller.abort();
  }, [path, scenario, attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { ...state, retry };
}
