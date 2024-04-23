import { executeWorkspaceScript } from "@/utils";
import test_airports_data from "../testData/airports.json";
import test_countries_data from "../testData/countries.json";
import {
  AirportDataResponse,
  BaseResponseUtils,
  CountryDataResponse,
} from "./type";

const appfolder = "utils";
const devmode = import.meta.env.MODE !== "development";
const base_devdata = { status: 422, message: "[devmode]" };


export const countries_data = async (data: {
  country_code: string;
}): Promise<BaseResponseUtils> => {

  if (!devmode) {
    const newData = {
      ...base_devdata,
      data: test_countries_data as CountryDataResponse[],
    };
    return newData;
  }
  const response_result = await executeWorkspaceScript(
    `f/${appfolder}/countries_external_list_script`,
    { ...data }
  );
  

  const data_result = {
    status: 200,
    message: "countries_data",
    data: response_result  as CountryDataResponse[],
  };

  console.log('[handleContryCode Despues]', data_result.data[0].name.common, data.country_code)

  return data_result;
};

export const airport_data = async (data: {
  iata_code: string;
}): Promise<BaseResponseUtils> => {

  if (!devmode) {
    const newData = {
      ...base_devdata,
      data: test_airports_data as AirportDataResponse,
    };

    console.log('[data.iata_code]', data.iata_code, '\n[newData]', newData)
    return newData;
  }
  const response_result = await executeWorkspaceScript(
    `f/${appfolder}/airports_external_list_script`,
    { ...data }
  );

  const data_result = {
    status: 200,
    message: "airport_data",
    data: response_result as AirportDataResponse,
  };

  return data_result;
};
