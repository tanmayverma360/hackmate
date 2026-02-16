import { useState, useEffect } from "react";
import { getProfiles } from "../services/api";

/**
 * Custom Hook: useProfiles
 * Fetches profiles from backend with loading and error states
 * @param {Object} filters - Optional filters { domain, role, experience }
 */
export const useProfiles = (filters = {}) => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getProfiles(filters);
        setProfiles(data);
      } catch (err) {
        setError(err.message);
        console.error("Failed to load profiles:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, [JSON.stringify(filters)]);

  return { profiles, loading, error, refetch: () => getProfiles(filters) };
};

export default useProfiles;
