import { AppResponse } from "@/api/type";
import { ApiResponsePackages } from "../type";
import {
  ListCollectionsData,
  GetCollectionsData,
  CreateCollectionRequest,
  GetCollectionsDetailsData,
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
import getCollectionsDetailsData from "@/api/testData/getCollectionsDetails.json";
import { cleanDataGetCollections } from "./lib/cleanDataGetCollections";

export const get_collections = async (): Promise<ApiResponsePackages> => {
  const folder = "get_collections";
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

    const new_data: ListCollectionsData[] = cleanDataGetCollections(
      response.data as GetCollectionsData[]
    );

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const get_collection_details = async ({
  collection_uuid,
}: {
  collection_uuid: string;
}): Promise<ApiResponsePackages> => {
  const folder = "get_collection_details";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: getCollectionsDetailsData.data as GetCollectionsDetailsData,
      };
      return newData;
    }

    const prev_data = { collection_uuid };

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

    const new_data = response.data as GetCollectionsDetailsData;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const create_collection = async ({
  data,
}: {
  data: CreateCollectionRequest;
}): Promise<ApiResponsePackages> => {
  const folder = "create_collection";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const update_collection = async ({
  data,
}: {
  data: CreateCollectionRequest & { collection_uuid: string };
}): Promise<ApiResponsePackages> => {
  const folder = "update_collection";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const update_collection_state = async ({
  data,
}: {
  data: { collection_uuid: string; new_state: string };
}): Promise<ApiResponsePackages> => {
  const folder = "update_collection_state";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const update_collection_notes = async ({
  data,
}: {
  data: { collection_uuid: string; notes: string };
}): Promise<ApiResponsePackages> => {
  const folder = "update_collection_notes";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const update_collection_selected_searched_packages = async ({
  data,
}: {
  data: {
    collection_uuid: string;
    availability_request_uuids: Array<string>;
    selected: boolean;
  };
}): Promise<ApiResponsePackages> => {
  const folder = "update_collection_selected_searched_packages";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const link_booking_collection = async ({
  data,
}: {
  data: { collection_uuid: string; booking_uuid: string };
}): Promise<ApiResponsePackages> => {
  const folder = "link_booking_collection";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const remove_booking_collection = async ({
  data,
}: {
  data: { collection_uuid: string; booking_uuid: string };
}): Promise<ApiResponsePackages> => {
  const folder = "remove_booking_collection";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const move_booking_collection = async ({
  data,
}: {
  data: {
    old_collection_uuid: string;
    new_collection_uuid: string;
    booking_uuid: string;
  };
}): Promise<ApiResponsePackages> => {
  const folder = "move_booking_collection";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};
export const duplicate_collection = async ({
  data,
}: {
  data: CreateCollectionRequest & { collection_uuid: string };
}): Promise<ApiResponsePackages> => {
  const folder = "duplicate_collection";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { ...data };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const deactivate_collection = async ({
  collection_uuid,
  activate,
}: {
  collection_uuid: string;
  activate: boolean;
}): Promise<ApiResponsePackages> => {
  const folder = "deactivate_collection";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { collection_uuid, activate };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const delete_collection = async ({
  collection_uuid,
}: {
  collection_uuid: string;
}): Promise<ApiResponsePackages> => {
  const folder = "delete_collection";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = { collection_uuid };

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

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};
