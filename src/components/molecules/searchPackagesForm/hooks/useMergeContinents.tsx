import { Continent } from "@/api/packages/filterAndSearch/type";
import { useState, useEffect } from "react";

// Interfaces anteriores...

function useMergeContinents(
  data: Array<Continent>
): [Array<Continent>, boolean] {
  const [mergedContinents, setMergedContinents] = useState<Array<Continent>>(
    []
  );
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setLoading(true); // Empezar loading
    const mergeMap = new Map<string, Continent>();

    data.forEach((continent) => {
      const key =
        continent.continent === "North America" ||
        continent.continent === "South America"
          ? "America"
          : continent.continent;

      if (!mergeMap.has(key)) {
        mergeMap.set(key, { ...continent, continent: key });
      } else {
        const existing = mergeMap.get(key)!;
        existing.destinations = [
          ...existing.destinations,
          ...continent.destinations,
        ];
      }
    });

    setMergedContinents(Array.from(mergeMap.values()));
    setLoading(false); // Finalizar loading
  }, [data]);

  return [mergedContinents, loading];
}

export default useMergeContinents;
