import {
  executeWorkspaceFlow,
  executeWorkspaceScript,
  username,
} from "@/utils";
import preBookingTestData from "../../testData/preBookingTestData.json";
import getBookingData from "../../testData/getBooking.json";
import getBookingDetailsData from "../../testData/getBookingDetails.json";
import {
  BookingRequirements,
  GetBookingDetailsResponse,
  GetBookingsData,
  PreBookingRequirements,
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

export const preBooking_flow = async ({
  request_uuid,
  provider,
  data,
}: PreBookingRequirements): Promise<ApiResponsePackages> => {
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: preBookingTestData as any,
      };
      return newData;
    }

    const prev_data = {
      selected_data: data,
      user: username,
      provider: provider,
      request_uuid: request_uuid,
    };

    console.log("[INIT] [PREV] [preBooking_flow]", prev_data);

    const response: AppResponse = await executeWorkspaceFlow(
      `f/${appfolder_op}/prebooking_flow`,
      prev_data
    );

    console.log("[INIT] [response] [preBooking_flow]", prev_data);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }
    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }
    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, "[preBooking_flow]");
  }
};

export const booking_flow = async ({
  data,
}: BookingRequirements): Promise<ApiResponsePackages> => {
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: "ok" as any,
      };
      return newData;
    }

    const prev_data = { ...data, user: username };

    console.log("[INIT] [PREV] [booking_flow]", prev_data);

    const response: AppResponse = await executeWorkspaceFlow(
      `f/${appfolder_op}/booking_flow`,
      prev_data
    );

    console.log("[INIT] [response] [booking_flow]", response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, "[booking_flow]");
  }
};

export const get_bookings = async (): Promise<ApiResponsePackages> => {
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
      `f/${appfolder_op}/get_bookings`,
      prev_data
    );

    console.log("[INITIAL] [response] [get_bookings]", response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data as GetBookingsData[];

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, "[get_bookings]");
  }
};

export const get_booking_details = async ({
  booking_uuid,
}: {
  booking_uuid: string;
}): Promise<ApiResponsePackages> => {
  try {
    if (devmode) {
      const newData = {
        ...base_devdata,
        data: {...getBookingDetailsData.data} as GetBookingDetailsResponse,
      };
      return newData;
    }

    const prev_data = { user: username, booking_uuid: booking_uuid };

    const response: AppResponse = await executeWorkspaceScript(
      `f/${appfolder_op}/get_booking_details`,
      prev_data
    );

    console.log("[INITIAL] [response] [get_booking_details]", response);

    if (response.error) {
      handleAppError(response, String(response.error.message));
    }

    if (response.status_code === 400) {
      return handleAppError(response, response.detail);
    }

    if (!response.data) {
      return handleAppError({ ...response, status_code: 422 }, response.detail);
    }

    const new_data = response.data;

    return handleAppResponse(new_data, response.detail);
  } catch (error: any) {
    return handleAppError(error, "[get_booking_details]");
  }
};
