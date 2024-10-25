import { executeWorkspaceScript } from "@/utils";
import test_airports_data from "../testData/airports.json";
import test_countries_data from "../testData/countries.json";
import {
  AirportDataResponse,
  ApiResponseUtils,
  CountryDataResponse,
} from "./type";
import {
  appfolder_op,
  appfolder_utils,
  base_devdata,
  devmode,
  handleAppError,
  handleAppResponse,
} from "../lib";
import { ApiResponsePackages } from "../packages/type";
import { AppResponse } from "../type";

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

export const check_booking_reference = async (
  booking_reference: string
): Promise<ApiResponsePackages> => {
  const folder = "check_booking_reference";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }
    const prev_data = { booking_reference };

    console.log(`[PREV] [${folder}]`, prev_data);

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.status_code == 400 || response.error) {
      const new_data = false;
      return handleAppResponse(new_data, response.detail);
    }

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const check_collection_reference = async (
  collection_reference: string
): Promise<ApiResponsePackages> => {
  const folder = "check_collection_reference";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: false,
      };
      return newData;
    }
    const prev_data = { collection_reference };

    console.log(`[PREV] [${folder}]`, prev_data);

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.status_code == 400 || response.error) {
      const new_data = false;
      return handleAppResponse(new_data, response.detail);
    }

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};