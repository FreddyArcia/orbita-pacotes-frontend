import { executeWorkspaceScript } from "@/utils";
import test_airports_data from "../testData/airports.json";
import test_countries_data from "../testData/countries.json";
import {
  AirportDataResponse,
  ApiResponseUtils,
  CountryDataResponse,
} from "./type";
import { appfolder_utils, base_devdata, devmode } from "../lib";

export const countries_data = async (data: {
  country_code: string;
}): Promise<ApiResponseUtils> => {
  if (!devmode) {
    const newData = {
      ...base_devdata,
      data: test_countries_data as CountryDataResponse[],
    };
    return newData;
  }
  const response_result = await executeWorkspaceScript(
    `f/${appfolder_utils}/countries_external_list_script`,
    { ...data }
  );

  const data_result = {
    status_code: 200,
    detail: "countries_data",
    data: response_result as CountryDataResponse[],
  };

  return data_result;
};

export const airport_data = async (data: {
  iata_code: string;
}): Promise<ApiResponseUtils> => {
  if (!devmode) {
    const newData = {
      ...base_devdata,
      data: test_airports_data as AirportDataResponse,
    };

    console.log("[data.iata_code]", data.iata_code, "\n[newData]", newData);
    return newData;
  }
  const response_result = await executeWorkspaceScript(
    `f/${appfolder_utils}/airports_external_list_script`,
    { ...data }
  );

  const data_result = {
    status_code: 200,
    detail: "airport_data",
    data: response_result as AirportDataResponse,
  };

  return data_result;
};
