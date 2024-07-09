import { ApiResponsePackages, ResponsePackagesData } from "../packages/type";
import { AppResponse } from "../type";

export const appfolder_op = "orbita_pacotes";
export const appfolder_utils = "utils";
export const devmode = import.meta.env.MODE === "development";
export const base_devdata: ApiResponsePackages = {
  status_code: 700,
  detail: "[devmode]",
};

export function isAppError(error: any): error is AppResponse {
  return (error as AppResponse).detail !== undefined;
}

export function handleAppError(
  error: any,
  message: string
): ApiResponsePackages {
  const error_result = {
    status_code: error.status_code ?? 400,
    detail: `[error] ${message}`,
    errorData: error,
  };
  return error_result;
}
export function handleAppResponse(
  data: ResponsePackagesData,
  message: string
): ApiResponsePackages {
  return {
    status_code: 200,
    detail: message,
    data: data,
  };
}
