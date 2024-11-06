import { FullPackageData } from "../type";

export interface GetDigitizersResponse {
  data: Array<GetDigitizersData>;
}

export type BudgetStatus = "processed" | "in-process";

export interface GetDigitizersData {
  state: BudgetStatus;
  active: boolean;
  user_id: string;
  created_at: string;
  updated_at: string;
  collection_id?: number;
  id?: number;
  collection_uuid: string;
  digitizer_uuid: string;
  storage_objects: Array<FileData>;
}

export interface ListDigitizersData {
  id: number;
  collection_uuid: string;
  created_at: string;
  digitizer_uuid: string;
  quantity: number;
  format: string;
  state: BudgetStatus;
  name: string;
  bucket_name: Array<string>;
  storage_uuid: Array<string>;
}

// CreateCollection
export interface CreateCollectionRequest {
  reference_code: string;
  name: string;
  last_name: string;
  email: string;
  phone: string;
}

export interface CollectionData {
  state: string;
  active: boolean;
  created_at: string;
  updated_at: string;
  reference_code: string;
  collection_uuid: string;
}

export interface GetDigitizersDetailsResponse {
  data: GetDigitizersDetailsData;
}

export interface AvaReq_Digitizers {
  selected: boolean;
  provider: string;
  availability_request_uuid: string;
  selected_data: FullPackageData;
}

export interface FileData {
  name: string;
  uuid: string;
  created_at: string;
  bucket: string;
  metadata?: {
    eTag: string;
    size: number;
    mimetype: string;
    cacheControl: string;
    lastModified: string;
    contentLength: number;
    httpStatusCode: number;
  };
  updated_at?: string;
}

export type GetDigitizersDetailsData = GetDigitizersData & {
  availability_requests: Array<AvaReq_Digitizers> | [];
  storage_objects: Array<FileData>;
};
export interface UploadCollectionFileResponse {
  file_path: string;
  object_id: string;
  created_at: string;
  bucket_name: string;
}
export interface GetCollectionFileResponse {
  signed_url: string;
}

export interface DocsToJsonRequest {
  request_uuid: string;
  number_of_files: number;
  file_data: string;
  file_name: string;
  file_size: number;
  file_type: string;
}
