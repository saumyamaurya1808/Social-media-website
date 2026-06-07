import { useState, useEffect, useCallback } from "react";

export const useFetch = (url, options = {}) => {

  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  // =========================
  // FETCH FUNCTION
  // =========================

  const fetchData = useCallback(async () => {

    if (!url) return;

    try {

      setLoading(true);

      setError(null);

      const response = await fetch(url, options);

      // Error handling
      if (!response.ok) {
        throw new Error(
          `Request Failed : ${response.status}`
        );
      }

      const result = await response.json();

      setData(result);

    } catch (err) {

      setError(err.message);

      setData(null);

    } finally {

      setLoading(false);

    }

  }, [url, options]);

  // =========================
  // AUTO FETCH
  // =========================

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // =========================
  // RETURN
  // =========================

  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
};

export default useFetch;