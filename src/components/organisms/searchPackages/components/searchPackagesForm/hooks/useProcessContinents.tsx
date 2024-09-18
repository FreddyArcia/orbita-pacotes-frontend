import { useState, useEffect, useMemo } from "react";
import { Continent, Destinations } from "@/api/packages/filterAndSearch/type";
import countryCodesPt from "@/api/data/countryCode_PT.json";

function useProcessContinents(
  data: Array<Continent>
): [Array<Continent>, boolean] {
  const [processedContinents, setProcessedContinents] = useState<
    Array<Continent>
  >([]);
  const [loading, setLoading] = useState<boolean>(true);

  const handleContinentMergeMap = (
    continentMapWithMergedDestinations: Map<string, Continent>,
    continentMergeMap: Map<string, Continent>
  ) => {
    const countryCodes = countryCodesPt as { [key: string]: string };
    continentMergeMap.forEach((continent, key) => {
      const destinationMap = new Map<string, Destinations>();
      continent.destinations.forEach((dest) => {
        const newName = countryCodes[dest.destination_name] || "Otro";
        const destKey = newName;
        const existingDest = destinationMap.get(destKey);
        if (existingDest) {
          existingDest.packages = [...existingDest.packages, ...dest.packages];
        } else {
          destinationMap.set(destKey, { ...dest, destination_name: newName });
        }
      });
      continentMapWithMergedDestinations.set(key, {
        ...continent,
        destinations: Array.from(destinationMap.values()),
      });
    });
  };

  useEffect(() => {
    const processContinents = async () => {
      setLoading(true);

      // Paso 1: Unir continentes
      const continentMergeMap = new Map<string, Continent>();
      data.forEach((continent) => {
        const key =
          continent.continent === "North America" ||
          continent.continent === "South America"
            ? "America"
            : continent.continent;
        const existing = continentMergeMap.get(key);
        if (existing) {
          existing.destinations = [
            ...existing.destinations,
            ...continent.destinations,
          ];
        } else {
          continentMergeMap.set(key, {
            ...continent,
            continent: key,
            destinations: [...continent.destinations],
          });
        }
      });

      // Paso 2: Unir destinos duplicados
      const continentMapWithMergedDestinations = new Map<string, Continent>();
      handleContinentMergeMap(
        continentMapWithMergedDestinations,
        continentMergeMap
      );

      setProcessedContinents(
        Array.from(continentMapWithMergedDestinations.values())
      );
      setLoading(false);
    };

    processContinents();
  }, [data]);

  const continentsData = useMemo(
    () =>
      processedContinents.sort((a, b) =>
        a.continent.localeCompare(b.continent)
      ),
    [processedContinents]
  );

  return [continentsData, loading];
}

export default useProcessContinents;
