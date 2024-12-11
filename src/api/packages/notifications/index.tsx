import { executeWorkspaceScript, username } from "@/utils";
import { ApiResponsePackages } from "../type";
import { appfolder_op, base_devdata, devmode, handleAppError, handleAppResponse } from "@/api/lib";
import { AppResponse } from "@/api/type";

export const get_user_notifications = async (): Promise<ApiResponsePackages> => {
    const folder = "get_user_notifications";
    try {
      if (devmode) {
        const newData = {
          ...base_devdata,
          data: '',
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
        return handleAppError({ ...response, status_code: 204 }, response.detail);
      }
  
      const new_data = response.data as any;
  
      return handleAppResponse(new_data, response.detail);
    } catch (error: any) {
      return handleAppError(error, `[${folder}]`);
    }
  };