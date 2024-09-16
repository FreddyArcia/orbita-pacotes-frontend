import { GetBookingDetailsResponse, PersonData } from "../bookings/type";
import { FullPackageData } from "../type";

export type BudgetStatus =
  | "in-progress"
  | "sent"
  | "pending"
  | "reserved"
  | "inactive";

export interface GetCollectionsData {
  notes: string | null;
  state: BudgetStatus;
  active: boolean;
  user_id: string;
  bookings: Array<Partial<GetBookingDetailsResponse>>;
  created_at: string;
  updated_at: string;
  person_data: PersonData[];
  collection_id?: number;
  reference_code: string;
  collection_uuid: string;
}

export interface GetCollectionsResponse {
  data: Array<GetCollectionsData>;
}

export interface ListCollectionsData {
  id: number;
  collection_uuid: string;
  created_at: string;
  refCode: string;
  state: BudgetStatus;
  holder: string;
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

export interface GetCollectionsDetailsResponse {
  data: GetCollectionsDetailsData;
}

export interface AvaReq_Collections {
  availability_requests: {
    id: number;
    selected: boolean;
    provider: string;
    availability_request_uuid: string;
    selected_data: FullPackageData;
    created_at: string;
    deleted_at: string;
  };
  check_in_date: {
    date: string;
    uuid_id: string;
  };
  package_details_uuid: string;
  package_nights: Array<Number>;
  distributions: Array<{
    adults: number;
    uuid_id: string;
    children: number;
    children_ages: null | Array<number>;
  }>;
}

export interface FileData {
  name: string;
  uuid: string;
  created_at: string;
  bucket: string;
  // metadata?: {
  //   eTag: string;
  //   size: number;
  //   mimetype: string;
  //   cacheControl: string;
  //   lastModified: string;
  //   contentLength: number;
  //   httpStatusCode: number;
  // };
  // updated_at?: string;
}

export type GetCollectionsDetailsData = GetCollectionsData & {
  availability_requests: Array<AvaReq_Collections> | [];
  storage_objects: Array<FileData>;
};
export interface UploadCollectionFileResponse {
  file_path: string;
  object_id: string;
}
export interface GetCollectionFileResponse {
  signed_url: string;
}
