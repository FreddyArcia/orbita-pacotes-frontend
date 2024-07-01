import { executeWorkspaceScript } from "@/utils";
import test_display_details_data from "../../testData/displayDetails.json";
import { PreBookingRequirements } from "./type";

const appfolder = "orbita_pacotes";
const devmode = import.meta.env.MODE !== "development";
const base_devdata = { status: 422, message: "[devmode]" };

export const preBookings = async ({
  options_object,
  original_object,
}: PreBookingRequirements) => {
  try {
    if (!devmode) {
      const newData = {
        ...base_devdata,
        data: test_display_details_data as Array<any>,
      };
      return newData;
    }
    const response_result = await executeWorkspaceScript(
      `f/${appfolder}/prebooking`,
      {
        options_object: options_object,
        original_object: original_object,
      }
    );
    const data_result = {
      status: 200,
      message: "display_details",
      data: response_result,
    };
    return data_result;
  } catch (error) {
    return error;
  }
};

export const getBookings = async () => {
  try {
    // if (!devmode) {
    const newData = {
      ...base_devdata,
      data: test_display_details_data as Array<any>,
    };
    return newData;
    // }
    // const response_result = await executeWorkspaceScript(
    //   `f/${appfolder}/get_reservation_details`,
    //   {
    //     reserve_id: reserve_id,
    //   }
    // );
    // const data_result = {
    //   status: 200,
    //   message: "display_details",
    //   data: response_result,
    // };
    // return data_result;
  } catch (error) {
    return error;
  }
};

export const bookingDetails = async (id: number) => {
  try {
    // if (!devmode) {
    const newData = {
      ...base_devdata,
      data: { ...test_display_details_data, id: id } as Array<any>,
    };
    return newData;
    // }
    // const response_result = await executeWorkspaceScript(
    //   `f/${appfolder}/get_reservation_details`,
    //   {
    //     d: id,
    //   }
    // );
    // const data_result = {
    //   status: 200,
    //   message: "display_details",
    //   data: response_result,
    // };
    // return data_result;
  } catch (error) {
    return error;
  }
};
