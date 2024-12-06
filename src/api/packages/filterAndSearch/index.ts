import {
  executeWorkspaceFlow,
  executeWorkspaceScript,
  username,
} from "@/utils";
import test_display_details_data from "../../testData/displayDetails.json";
import test_product_details_data from "../../testData/productDetails.json";
import {
  ApiResponsePackages,
  FullPackageData,
  FullPackageDetails,
  StandardPackageData,
} from "../type";
import {
  AvailabilityFlowResponse,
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
import { windmillError } from "@/api/utils";

export const get_destinations = async (): Promise<ApiResponsePackages> => {
  const folder = "get_destinations";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: test_display_details_data as Array<Continent>,
      };
      console.log(`[DEV] [RESPONSE] [${folder}]`, newData);
      return newData;
    }

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      {}
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    const prev_result = response.data as Array<Continent>;

    if (!prev_result) {
      return handleAppError({ ...response, status_code: 204 }, response.detail);
    }

    const new_data = prev_result.filter((item) => item.destinations.length > 0);

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const get_package_details = async (
  uuid_id: string
): Promise<ApiResponsePackages> => {
  const folder = "get_package_details";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: test_product_details_data as ProductDetailsResponse,
      };
      return newData;
    }
    const prev_data = { uuid_id: uuid_id };

    console.log(`[PREV] [${folder}]`, prev_data);

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    const new_data = response.data as ProductDetailsResponse;

    if (!new_data) {
      return handleAppError({ ...response, status_code: 204 }, response.detail);
    }

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const calculate_final_prices = async (props: {
  data: StandardPackageData;
  provider: string;
}) => {
  const folder = "calculate_final_prices";

  try {
    console.log(`[PREV] [${folder}]`, props);

    if (devmode)
      return {
        ...base_devdata,
        data: props.data.package_details as FullPackageDetails,
      };

    const response: AppResponse = await executeWorkspaceFlow(
      `f/${appfolder_op}/${folder}`,
      props
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.error) {
      return await windmillError(response.error, handleAppError);
    }

    if (response.status_code === 503) {
      return handleAppError({ ...response }, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 204 }, response.detail);
    }

    const new_data = response.data as FullPackageDetails;
    return handleAppResponse(new_data, response.detail);
  } catch (error) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const availability_flow = async ({
  data,
  request_uuid,
  collection_uuid,
}: {
  data?: FormDataToSeach;
  request_uuid?: string;
  collection_uuid?: string;
}): Promise<ApiResponsePackages> => {
  const folder = "availability_flow";
  try {
    const resp_data_local = () => {
      if (request_uuid) {
        const data = localData as getAvailabilityFlowResponse;
        const new_data: FullPackageData = {
          ...data.standard_availability_data,
          package_search: data.request_data as FullAvailabilityRequest,
          uuid_id: data.request_uuid as string,
        };
        return new_data as FullPackageData;
      }
      return response.data as AvailabilityFlowResponse;
    };

    const prev_data = () => {
      if (request_uuid) {
        return {
          provider: data?.provider,
          user: username,
          request_uuid: request_uuid,
        };
      } else if (collection_uuid) {
        return {
          provider: data?.provider,
          user: username,
          collection_uuid: collection_uuid,
          formatted_form_data: data,
        };
      } else {
        return {
          provider: data?.provider,
          user: username,
          formatted_form_data: data,
        };
      }
    };

    console.log(`[PREV] [${folder}]`, prev_data());

    if (devmode) {
      if (request_uuid) {
        const responseDevData = {
          ...base_devdata,
          data: resp_data_local(),
        };
        console.log(`[RESPONSE] [${folder}]`, responseDevData);
        return responseDevData;
      } else {
        const responseDevData = {
          ...base_devdata,
          data: {
            request_uuid: "2091b192-758f-4a0d-b3a2-ec7cf96ec085",
          },
        };
        console.log(`[RESPONSE] [${folder}]`, responseDevData);
        return responseDevData;
      }
    }

    const response: AppResponse = await executeWorkspaceFlow(
      `f/${appfolder_op}/${folder}`,
      prev_data()
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.error) {
      return await windmillError(response.error, handleAppError);
    }

    // Operator Error
    if (response.status_code === 503) {
      return handleAppError({ ...response }, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 204 }, response.detail);
    }

    const resp_data = () => {
      if (request_uuid) {
        const data = response.data as getAvailabilityFlowResponse;
        const new_data: FullPackageData = {
          ...data.standard_availability_data,
          package_search: data.request_data as FullAvailabilityRequest,
          uuid_id: data.request_uuid as string,
        };
        return new_data as FullPackageData;
      }
      return response.data as AvailabilityFlowResponse;
    };

    return handleAppResponse(resp_data(), response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};
