import { AppResponse } from "@/api/type";
import { ApiResponsePackages } from "../type";
import {
  ListCollectionsData,
  GetCollectionsData,
  CreateCollectionRequest
} from "./type";
import {
  appfolder_op,
  base_devdata,
  devmode,
  handleAppError,
  handleAppResponse,
} from "@/api/lib";
import { executeWorkspaceScript, username } from "@/utils";
import getCollectionsData from "@/api/testData/getCollections.json";
import { cleanDataGetCollections } from "./lib/cleanDataGetCollections";

export const get_collections = async (): Promise<ApiResponsePackages> => {
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: cleanDataGetCollections(
          getCollectionsData.data as GetCollectionsData[]
        ),
      };
      return newData;
    }

    const prev_data = { user: username };

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/get_collections`,
      prev_data
    );

    console.log("[INITIAL] [response] [get_collections]", response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data: ListCollectionsData[] = cleanDataGetCollections(
      response.data as GetCollectionsData[]
    );

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, "[get_collections]");
  }
};

export const create_collection = async ({
  data,
}: {
  data: CreateCollectionRequest;
}): Promise<ApiResponsePackages> => {
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

    console.log("[PREV] [prev_data] [create_collection]", prev_data);

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/create_collection`,
      prev_data
    );

    console.log("[INITIAL] [response] [create_collection]", response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, "[create_collection]");
  }
};
