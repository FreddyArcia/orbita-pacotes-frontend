// Suponiendo que la función 'countries_data' retorna una promesa y está definida en otro lugar

import { countries_data } from "@/api/tools";
import { BaseResponseUtils, CountryDataResponse } from "@/api/tools/type";

function fetchCountryName(destinationName: string): Promise<string> {
  return new Promise(async (resolve, reject) => {
    if (!destinationName) {
      resolve("Otro");
      return;
    }

    try {
      const newData = { country_code: destinationName };
      if (
        newData.country_code === "Otro" ||
        newData.country_code === "Country Code not found"
      ) {
        resolve("Otro");
        return;
      }
      const response: BaseResponseUtils = await countries_data(newData);
      if (response.status !== 200) {
        reject(new Error(`${response.message}`));
        return;
      }

      const countryData = response.data as CountryDataResponse[];
      if (countryData.length === 0) {
        resolve("Otro");
        return;
      }

      const commonName = countryData[0].name.common;
      resolve(commonName);
    } catch (error) {
      reject(new Error(`Fetching country name: ${error}`));
    }
  });
}

export default fetchCountryName;
