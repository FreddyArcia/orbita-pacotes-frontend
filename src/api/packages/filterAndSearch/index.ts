import { executeWorkspaceScript } from "@/utils";
import test_display_details_data from "../../testData/displayDetails.json";
import {
  BaseResponseOP, Continent,
} from "./type";

const appfolder = "orbita_pacotes";
const devmode = import.meta.env.MODE !== "development";
const base_devdata = { status: 422, message: "[devmode]" };

export const display_details = async (): Promise<BaseResponseOP> => {
  if (!devmode) {
    const newData = {
      ...base_devdata,
      data: test_display_details_data as Array<Continent>,
    };
    return newData;
  }
  const response_result = await executeWorkspaceScript(
    `f/${appfolder}/display_details_script`,
    {}
  );
  const data_result = {
    status: 200,
    message: "display_details",
    data: response_result,
  };
  return data_result;
};

