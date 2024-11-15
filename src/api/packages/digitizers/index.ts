import { AppResponse } from "@/api/type";
import { ApiResponsePackages } from "../type";
import { GetDigitizersData, DocsToJsonRequest, GetDigitizerDetailData } from "./type";
import {
  appfolder_op,
  base_devdata,
  devmode,
  handleAppError,
  handleAppResponse,
} from "@/api/lib";
import { executeWorkspaceScript, username } from "@/utils";
import getDigitizersData from "@/api/testData/getDigitizers.json";
import getDigitizerDetails from "@/api/testData/getDigitizerDetails.json";
import { GroupedDataType } from "@/components/molecules/form/type";

export const get_digitizers = async (): Promise<ApiResponsePackages> => {
  const folder = "get_parser_entries";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: getDigitizersData.data as GetDigitizersData[],
      };
      console.log(`[devmode] [RESPONSE] [${folder}]`, newData);
      return newData;
    }

    const prev_data = { user: username };

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data as GetDigitizersData[];

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};
export const docs_to_json = async (
  props: DocsToJsonRequest
): Promise<boolean> => {
  const folder = "upload_to_parser";
  try {
    const prev_data = { user: username, ...props };
    console.log(`[PREV] [${folder}]`, prev_data);
    if (devmode) return true;



    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.status_code === 400 || response.error || !response.data) {
      return false;
    }

    return true;
  } catch (error: any) {
    return false;
  }
};

export const get_digitizer_detail = async (props: {
  request_uuid: string;
}): Promise<ApiResponsePackages> => {
  const folder = "get_parser_results";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: getDigitizerDetails.data as GetDigitizerDetailData,
      };
      console.log(`[devmode] [RESPONSE] [${folder}]`, newData);
      return newData;
    }

    const prev_data = { user: username, ...props };

    console.log(`[PREV] [${folder}]`, prev_data);

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data as GetDigitizerDetailData;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const get_parsed_files = async (props: {
  bucket_name: string;
  request_uuid: string;
  object_ids: Array<string>;
}): Promise<ApiResponsePackages> => {
  const folder = "get_parsed_files";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: ['hdevmodeola'] as Array<string>,
      };
      console.log(`[devmode] [RESPONSE] [${folder}]`, newData);
      return newData;
    }

    const prev_data = { user: username, ...props };

    console.log(`[PREV] [${folder}]`, prev_data);

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data as Array<string>;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
} 

export const delete_parser_result = async (props: {
  bucket_name: string;
  request_uuid: string;
}): Promise<ApiResponsePackages> => {
  const folder = "delete_parser_result";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      console.log(`[devmode] [RESPONSE] [${folder}]`, newData);
      return newData;
    }

    const prev_data = { user: username, ...props };

    console.log(`[PREV] [${folder}]`, prev_data);

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data as any;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
} 

export const validate_parser_result = async (props: {
  data: GroupedDataType;
  request_uuid: string;
}): Promise<ApiResponsePackages> => {
  const folder = "validate_parser_result";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      console.log(`[devmode] [RESPONSE] [${folder}]`, newData);
      return newData;
    }

    const prev_data = { user: username, ...props };

    console.log(`[PREV] [${folder}]`, prev_data);

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/${folder}`,
      prev_data
    );

    console.log(`[RESPONSE] [${folder}]`, response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data as any;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
} 