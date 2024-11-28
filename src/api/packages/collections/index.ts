import { AppResponse } from "@/api/type";
import { ApiResponsePackages, FullPackageData } from "../type";
import {
  ListCollectionsData,
  GetCollectionsData,
  CreateCollectionRequest,
  GetCollectionsDetailsData,
  GetCollectionFileResponse,
  UploadCollectionFileResponse,
} from "./type";
import {
  appfolder_op,
  base_devdata,
  devmode,
  handleAppError,
  handleAppResponse,
} from "@/api/lib";
import { ToDay, executeWorkspaceScript, username } from "@/utils";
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
        ) as ListCollectionsData[],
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
      return handleAppError({ ...response, status_code: 204 }, response.detail);
    }

    const new_data: ListCollectionsData[] = cleanDataGetCollections(
      response.data as GetCollectionsData[]
    ) as ListCollectionsData[];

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
      return handleAppError({ ...response, status_code: 204 }, response.detail);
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

export const create_search_package = async ({
  data,
}: {
  data: {
    collection_uuid: string;
    selected_data: FullPackageData;
    request_uuid: string;
  };
}): Promise<ApiResponsePackages> => {
  const folder = "create_search_package";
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

export const remove_collection_searched_packages = async ({
  data,
}: {
  data: { collection_uuid: string; availability_request_uuids: Array<string> };
}): Promise<ApiResponsePackages> => {
  const folder = "remove_collection_searched_packages";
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

// FILE

export const upload_collection_file = async ({
  data,
}: {
  data: { collection_uuid: string; file_data: string; file_name: string };
}): Promise<ApiResponsePackages> => {
  const folder = "upload_collection_file";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: {
          file_path: `automacao/ba686df7-4c0f-470b-a786-746798fdb45a/f9cf041a-e76d-4871-a44f-cb4dbfc8c14a/${data.file_name}`,
          object_id: "d161c50d-3afd-4581-95f6-aeee5e17619e",
          created_at: ToDay().date,
          bucket_name: "pacotes",
        },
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

    const new_data = response.data as UploadCollectionFileResponse;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const get_collection_file = async ({
  data,
}: {
  data: { collection_uuid: string; object_id: string; bucket_name: string };
}): Promise<ApiResponsePackages> => {
  const folder = "get_collection_file";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: {
          signed_url:
            "http://orbitadb.raceland-sa.com:8000//storage/v1/object/sign/pacotes/automacao/ba686df7-4c0f-470b-a786-746798fdb45a/c0a6a64b-d42e-4851-93d4-649e10e4bc1b/Escadas.webp?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJwYWNvdGVzL2F1dG9tYWNhby9iYTY4NmRmNy00YzBmLTQ3MGItYTc4Ni03NDY3OThmZGI0NWEvYzBhNmE2NGItZDQyZS00ODUxLTkzZDQtNjQ5ZTEwZTRiYzFiL0VzY2FkYXMud2VicCIsImlhdCI6MTcyNjQ4MzgyNywiZXhwIjoxNzI2NDgzODg3fQ.AIgEF-vJo9Zlo6SrLGuqlBTAbDOHlhO30x0o9hl_-x0",
        },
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

    const new_data = response.data as GetCollectionFileResponse;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const delete_collection_files = async ({
  data,
}: {
  data: {
    collection_uuid: string;
    object_ids: Array<string>;
    bucket_name: string;
  };
}): Promise<ApiResponsePackages> => {
  const folder = "delete_collection_files";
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
