import { useState, useEffect } from "react";
import { getRecommendations } from "../services/api";

/**
 * Custom Hook: useRecommendations
 * Fetches recommended teammates for a profile
 * @param {string} profileId - The profile ID to get recommendations for
 * @param {number} limit - Max number of recommendations (default: 5)
 */
export const useRecommendations = (profileId, limit = 5) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!profileId) {
      setRecommendations([]);
      return;
    }

    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getRecommendations(profileId, limit);
        setRecommendations(data);
      } catch (err) {
        setError(err.message);
        console.error("Failed to load recommendations:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [profileId, limit]);

  return { recommendations, loading, error };
};

export default useRecommendations;
