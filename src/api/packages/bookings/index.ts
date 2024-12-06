import {
  delay,
  executeWorkspaceFlow,
  executeWorkspaceScript,
  username,
} from "@/utils";
import preBookingTestData from "../../testData/preBookingTestData.json";
import getBookingData from "../../testData/getBooking.json";
import getBookingDetailsWithNulls from "../../testData/getBookingDetailsWithNulls.json";
import {
  BookingRequirements,
  GetBookingsData,
  PreBookingRequirements,
  PreBookingResponse,
} from "./type";
import { ApiResponsePackages } from "../type";
import {
  appfolder_op,
  base_devdata,
  devmode,
  handleAppError,
  handleAppResponse,
} from "@/api/lib";
import { AppResponse } from "@/api/type";
import { windmillError } from "@/api/utils";

export const preBooking_flow = async ({
  request_uuid,
  provider,
  data,
}: PreBookingRequirements): Promise<ApiResponsePackages> => {
  const folder = "prebooking_flow";
  try {
    const prev_data = {
      selected_data: data,
      user: username,
      provider: provider,
      request_uuid: request_uuid,
    };

    console.log(`[PREV] [${folder}]`, prev_data);
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: {
          prebooking_standard_data: preBookingTestData,
          request_uuid: "drt5y6-zp4uts-udy653o",
        } as any,
      };
      console.log(`[DEV] [RESPONSE] [${folder}]`, newData);
      return delay(1000).then(()=>newData)
      //return newData;
    }

    const response: AppResponse = await executeWorkspaceFlow(
      `f/${appfolder_op}/${folder}`,
      prev_data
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

    const new_data = response.data as PreBookingResponse;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const booking_flow = async ({
  data,
}: BookingRequirements): Promise<ApiResponsePackages> => {
  const folder = "booking_flow";
  try {
    const prev_data = { ...data, user: username };

    console.log(`[PREV] [${folder}]`, prev_data);

    if (devmode) {
      const newData = {
        ...base_devdata,
        data: "ok" as any,
      };
      return newData;
    }

    const response: AppResponse = await executeWorkspaceFlow(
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

    const new_data = response.data;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const get_bookings = async (): Promise<ApiResponsePackages> => {
  const folder = "get_bookings";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: getBookingData.data as GetBookingsData[],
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

    const new_data = response.data as GetBookingsData[];

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const arquive_booking = async ({
  booking_uuid,
  archive,
}: {
  booking_uuid: string;
  archive: boolean;
}): Promise<ApiResponsePackages> => {
  const folder = "arquive_booking";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: true,
      };
      return newData;
    }

    const prev_data = {
      user: username,
      booking_uuid: booking_uuid,
      archive: archive,
    };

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
      return handleAppError({ ...response, status_code: 204 }, response.detail);
    }

    const new_data = true;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};

export const get_booking_details = async ({
  booking_uuid,
}: {
  booking_uuid: string;
}): Promise<ApiResponsePackages> => {
  const folder = "get_booking_details";
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: {
          ...getBookingDetailsWithNulls.data,
        } as any,
      };
      return newData;
    }

    const prev_data = { user: username, booking_uuid: booking_uuid };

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
      return handleAppError({ ...response, status_code: 204 }, response.detail);
    }

    const new_data = response.data;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, `[${folder}]`);
  }
};
