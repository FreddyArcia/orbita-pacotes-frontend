import { Destinations } from "@/api/packages/filterAndSearch/type";
import { useState, useEffect, useCallback } from "react";
import fetchCountryName from "../lib/fetchCountryName";

// Importaciones previas...

function useMergeDestinations(
  destinations: Array<Destinations>
): [Array<Destinations>, boolean] {
  const [mergedDestinations, setMergedDestinations] = useState<
    Array<Destinations>
  >([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchCountryNames = useCallback(async () => {
    const destinationMap = new Map<string, Destinations>();

    const fetchPromises = destinations.map(async (dest) => {
      const destinationName = dest.destination_name || "Otro";
      try {
        const newName = await fetchCountryName(destinationName);
        return { ...dest, destination_name: newName };
      } catch (error) {
        console.error(error);
        return { ...dest, destination_name: "Otro" };
      }
    });

    const results = await Promise.all(fetchPromises);

    results.forEach((newDest) => {
      if (!newDest) return;
      const key = newDest.destination_name;

      if (!destinationMap.has(key)) {
        destinationMap.set(key, {
          ...newDest,
          packages: [...newDest.packages],
        });
      } else {
        const existing = destinationMap.get(key);
        if (existing) {
          existing.packages = [...existing.packages, ...newDest.packages];
        }
      }
    });

    setMergedDestinations(Array.from(destinationMap.values()));
    setLoading(false);
  }, [destinations]);

  useEffect(() => {
    fetchCountryNames();
  }, [fetchCountryNames]);

  return [mergedDestinations, loading];
}

export default useMergeDestinations;
