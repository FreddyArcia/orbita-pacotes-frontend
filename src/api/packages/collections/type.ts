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

export type GetCollectionsDetailsData = GetCollectionsData & {
  availability_requests: FullPackageData[] | []
  storage_objects: Array<any>;
};
