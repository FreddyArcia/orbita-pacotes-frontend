import { executeWorkspaceScript } from "@/utils";
import test_display_details_data from "../../testData/displayDetails.json";
import test_product_details_data from "../../testData/productDetails.json";
import { BaseResponseOP, Continent, ProductDetailsResponse } from "./type";
import { FormDataToSeach } from "@/components/molecules/searchPackagesForm/packagesInfo/type";
import localData from "../../../api/testData/testPack.json";
import {
  FullAvailabilityRequest,
  FullPackageData,
} from "../type";

const appfolder = "orbita_pacotes";
const devmode = import.meta.env.MODE !== "development";
const base_devdata = { status: 422, message: "[devmode]" };

export const display_details = async (): Promise<BaseResponseOP> => {
  if (!devmode) {
    const newData = {
      ...base_devdata,
      data: test_display_details_data as Array<Continent>,
    };
    console.log('[display_details]', newData)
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
  console.log('[display_details response]', data_result)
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
      console.log('[product_details]', newData)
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
    console.log('[product_details response]', data_result)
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

export const availability_packages = async (
  data: FormDataToSeach
): Promise<BaseResponseOP> => {
  try {
    if (!devmode) {
      const newData = {
        ...base_devdata,
        data: { result: localData as any },
      };
      console.log("[availability_packages]", newData);
      return newData;
    }

    console.log("[PREV availability_packages]", data);

    const response_result = await executeWorkspaceScript(
      `f/${appfolder}/availability_packages`,
      { arg: data }
    );

    if (response_result.error) {
      const data_result = {
        status: 422,
        message: "availability_packages",
        data: response_result,
      };
      return data_result;
    }

    const request = response_result[0] as FullAvailabilityRequest; // Enviar en nueva pesquiza
    const result = response_result[1] as FullPackageData; // Enviar como un solo objeto selecionado
    const originalData = response_result[2] as FullPackageData; // Enviar en nueva pesquiza

    if(!originalData) {
      return {
        status: 401,
        message: "originalData undefined",
        data: request.toString(),
      };
    }
    
    const data_result = {
      status: 200,
      message: "availability_packages",
      // data: response_result as ResponseAvailabilityApi,
      data: {
        result: {...result, package_search: request},
        request: request, // Esata Data esta duplicadia dentro de result.package_search busca refactorizar esta data.
        originalData: originalData // Esata Data se envia directo sin modificaciones
      },
    };
    console.log('[availability_packages response]', data_result)
    return data_result;
  } catch {
    const data_result = {
      status: 401,
      message: "availability_packages",
      data: "Error al intentar consumir product_details",
    };
    return data_result;
  }
};
