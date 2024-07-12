import {
  executeWorkspaceFlow,
  executeWorkspaceScript,
  username,
} from "@/utils";
import test_display_details_data from "../../testData/displayDetails.json";
import test_product_details_data from "../../testData/productDetails.json";
import { ApiResponsePackages, FullPackageData } from "../type";
import {
  Continent,
  FormDataToSeach,
  FullAvailabilityRequest,
  ProductDetailsResponse,
  getAvailabilityFlowResponse,
} from "./type";
import localData from "../../../api/testData/testPack.json";
import {
  appfolder_op,
  base_devdata,
  devmode,
  handleAppError,
  handleAppResponse,
} from "@/api/lib";
import { AppResponse } from "@/api/type";

export const get_destinations = async (): Promise<ApiResponsePackages> => {
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: test_display_details_data as Array<Continent>,
      };
      return newData;
    }

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/get_destinations`,
      {}
    );
    const prev_result = response.data as Array<Continent>;

    if (!prev_result) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = prev_result.filter((item) => item.destinations.length > 0);

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, "[get_destinations]");
  }
};

export const get_package_details = async (
  uuid_id: string
): Promise<ApiResponsePackages> => {
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: test_product_details_data as ProductDetailsResponse,
      };
      return newData;
    }

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/get_package_details`,
      { uuid_id: uuid_id }
    );

    const new_data = response.data as ProductDetailsResponse;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, "[get_package_details]");
  }
};

export const get_availability_flow = async (
  data: FormDataToSeach
): Promise<ApiResponsePackages> => {
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: localData as any,
      };
      return newData;
    }

    const newData = {
      formatted_form_data: data,
      user: username,
      provider: data.provider,
    };

    console.log("[INIT] [PREV] [get_availability_flow]", newData);

    const response: AppResponse = await executeWorkspaceFlow(
      `f/${appfolder_op}/get_availability_flow`,
      newData
    );

    console.log("[INIT] [response] [get_availability_flow]", response);

    if (!!response.error) {
      try {
        let fixedMessage = response.error.message
          .replace(/'/g, '"')
          .replace(/(\w+):/g, '"$1":')
          .replace(/: ([^",]+)([,}])/g, ': "$1"$2');

        console.info(
          "[response.error.message] [get_availability_flow]",
          fixedMessage.split(", ")[4]
        );
        return handleAppError(response.error, fixedMessage.split(", ")[4]);
      } catch (parseError) {
        console.error("Error parsing JSON: ", parseError);
        return handleAppError(response.error, "Error parsing error message.");
      }
    }

    const prev_data = response.data as getAvailabilityFlowResponse;

    console.info("prev_data [get_availability_flow]", prev_data);

    const new_data: FullPackageData = {
      ...prev_data.standard_availability_data,
      package_search: prev_data.request_data as FullAvailabilityRequest,
      uuid_id: prev_data.request_uuid as string,
    };

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    console.error("[INIT] [error] [get_availability_flow] =>", error);
    return handleAppError(error, "[get_availability_flow]");
  }
};
