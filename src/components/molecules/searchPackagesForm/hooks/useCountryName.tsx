import { countries_data } from "@/api/tools";
import { BaseResponseUtils, CountryDataResponse } from "@/api/tools/type";
import { useState, useEffect } from "react";

interface UseCountryName {
  countryName: string | null;
  loading: boolean;
  error: string | null;
}

function useCountryName(destinationName: string): UseCountryName {
  const [countryName, setCountryName] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCountryName() {
      try {
        setLoading(true); // Empieza la carga

        const newData = { country_code: destinationName };
        const response: BaseResponseUtils = await countries_data(newData);
        if (response.status !== 200) {
          throw new Error(`Error: ${response.message}`);
        }

        // Accede a la lista de países y busca el primer resultado
        const countryData = response.data as CountryDataResponse[];
        if (countryData.length === 0) {
          throw new Error("No country data found");
        }

        const commonName = countryData[0].name.common;
        setCountryName(commonName);
        setError(null);
      } catch (e) {
        setError(`Error: ${e}`);
      } finally {
        setLoading(false); // Termina la carga
      }
    }

    fetchCountryName();
  }, [destinationName]);

  return { countryName, loading, error };
}

export default useCountryName;
