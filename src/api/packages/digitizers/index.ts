import { AppResponse } from "@/api/type";
import { ApiResponsePackages } from "../type";
import { ListDigitizersData, GetDigitizersData } from "./type";
import {
  appfolder_op,
  base_devdata,
  devmode,
  handleAppError,
  handleAppResponse,
} from "@/api/lib";
import { executeWorkspaceScript, username } from "@/utils";
import getDigitizersData from "@/api/testData/getDigitizers.json";
import { cleanDataGetDigitizers } from "./lib/cleanDataGetDigitizers";

export const get_digitizers = async (): Promise<ApiResponsePackages> => {
  const folder = "get_digitizers";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: cleanDataGetDigitizers(
          getDigitizersData.data as GetDigitizersData[]
        ) as ListDigitizersData[],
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

    const new_data: ListDigitizersData[] = cleanDataGetDigitizers(
      response.data as GetDigitizersData[]
    ) as ListDigitizersData[];

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};
