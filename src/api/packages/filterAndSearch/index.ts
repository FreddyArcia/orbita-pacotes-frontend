import { executeWorkspaceScript } from "@/utils";
import test_display_details_data from "../../testData/displayDetails.json";
import test_product_details_data from "../../testData/productDetails.json";
import { BaseResponseOP, Continent, ProductDetailsResponse } from "./type";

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

export const product_details = async (
  uuid_id: string
): Promise<BaseResponseOP> => {
  try {
    if (!devmode) {
      const newData = {
        ...base_devdata,
        data: test_product_details_data as ProductDetailsResponse,
      };
      return newData;
    }
    const response_result = await executeWorkspaceScript(
      `f/${appfolder}/product_details`,
      { uuid_id: uuid_id }
    );
    const data_result = {
      status: 200,
      message: "display_details",
      data: response_result,
    };
    return data_result;
  } catch {
    const data_result = {
      status: 422,
      message: "display_details",
      data: "Error al intentar consumir product_details",
    };
    return data_result;
  }
};
