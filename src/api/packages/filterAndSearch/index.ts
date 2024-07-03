import {
  executeWorkspaceFlow,
  executeWorkspaceScript,
  username,
} from "@/utils";
import test_display_details_data from "../../testData/displayDetails.json";
import test_product_details_data from "../../testData/productDetails.json";
import { BaseResponsePackages, FullPackageData } from "../type";
import {
  Continent,
  FormDataToSeach,
  FullAvailabilityRequest,
  ProductDetailsResponse,
} from "./type";
import localData from "../../../api/testData/testPack.json";

const appfolder = "orbita_pacotes";
const devmode = import.meta.env.MODE !== "development";
const base_devdata = { status: 700, message: "[devmode]" };

export const display_details = async (): Promise<BaseResponsePackages> => {
  if (!devmode) {
    const newData = {
      ...base_devdata,
      data: test_display_details_data as Array<Continent>,
    };
    return newData;
  }
  const response_result: Array<Continent> = await executeWorkspaceScript(
    `f/${appfolder}/display_details_script`,
    {}
  );
  const data_result = {
    status: 200,
    message: "display_details",
    data: response_result.filter((item) => item.destinations.length > 0),
  };
  console.log("\n[display_details] [response]", data_result);
  return data_result;
};

export const product_details = async (
  uuid_id: string
): Promise<BaseResponsePackages> => {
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
    console.log("\n[product_details] [response]", data_result);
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

export const get_availability_flow = async (
  data: FormDataToSeach
): Promise<BaseResponsePackages> => {
  try {
    if (!devmode) {
      const newData = {
        ...base_devdata,
        data: { result: localData as any },
      };
      return newData;
    }

    console.log("[PREV] [get_availability_flow]", data);

    const response_result = await executeWorkspaceFlow(
      `f/${appfolder}/get_availability_flow`,
      { formatted_form_data: data, user: username }
    );

    if (response_result.error) {
      const data_result = {
        status: 422,
        message: "get_availability_flow",
        data: response_result,
      };
      return data_result;
    }

    const request = response_result[0] as FullAvailabilityRequest; // Enviar en nueva pesquiza
    const result = response_result[1] as FullPackageData; // Enviar como un solo objeto selecionado
    const uuid = response_result[2] as string // uuid

    if (!uuid) {
      return {
        status: 401,
        message: "uuid undefined",
        data: request.toString(),
      };
    }

    const data_result = {
      status: 200,
      message: "get_availability_flow",
      // data: response_result as ResponseAvailabilityApi,
      data: {
        result: { ...result, package_search: request },
        request: request, // Esta Data esta duplicadia dentro de result.package_search busca refactorizar esta data.
        uuid: uuid, // Esta Data se envia directo sin modificaciones
      },
    };

    console.info("\n[get_availability_flow] [response_result]", response_result);
    return data_result;
  } catch {
    const data_result = {
      status: 401,
      message: "get_availability_flow",
      data: "Error al intentar consumir product_details",
    };
    return data_result;
  }
};
