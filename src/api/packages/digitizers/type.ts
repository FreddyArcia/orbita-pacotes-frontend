import { GroupedDataType } from "@/components/molecules/form/type";
import { FullPackageData } from "../type";

export interface GetDigitizersResponse {
  data: Array<GetDigitizersData>;
}

export type BudgetStatus = "processed" | "in-progress";

export interface GetDigitizersData {
  id: number;
  state: BudgetStatus;
  request_uuid: string;
  created_at: string;
  updated_at: string;
  validated_at: string;
  number_of_files: number;
  object_id: Array<string>
  file_name: string;
  file_type: string;
  bucket_name: string;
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

export interface GetDigitizerDetailData {
  files: DigitizerDetailFiles;
  parser_result: DigitizerDetailParser;
}

export interface DigitizerDetailFiles {
  bucket_name: string;
  folder_name: string;
  files_data: Array<DigitizerFilesData>;
}

export interface DigitizerFilesData {
  file_name: string;
  file_size: number;
  file_type: string;
  object_id: string;
}

export type DigitizerDetailParser = {
  uuid: string;
  created_at: string;
  parser_entries_request_uuid: string;
  processed_json: GroupedDataType;
};

export interface DigitizerProcessedJson {
  agent_data: Array<DigitizerAgentData>;
  flight_data: Array<DigitizerFlightData>;
  general_data: Array<DigitizerGeneralData>;
  guest_data: Array<DigitizerGuestData>;
  hotel_data: Array<DigitizerHotelData>;
  owner_data: Array<DigitizerOwnerData>;
  payment_data: Array<DigitizerPaymentData>;
  service_data: Array<DigitizerServiceData>;
  tax_data: Array<DigitizerTaxData>;
  terms_data: Array<DigitizerTermsData>;
}

export interface DigitizerAgentData {
  client_phone: string;
  name: string;
  ref: string;
}
export interface DigitizerFlightData {
  airline_name: string;
  arrival_airport_code: string;
  day: string;
  departure_airport_code: string;
  flight_number: string;
  inbound_baggage_weight: string;
  inbound_flight_class: string;
  inbound_flight_date: string;
  inbound_kind_flight_fare: string;
  inbound_landing_time: string;
  inbound_price: string;
  scale: string;
  location: string;
  outbound_baggage_weight: string;
  outbound_flight_class: string;
  outbound_flight_date: string;
  outbound_kind_flight_fare: string;
  outbound_price: string;
  outbound_takeoff_time: string;
}
export interface DigitizerGeneralData {
  booking_ref: string;
  created_at: string;
  datasync_ref: string;
  operator: string;
  state: string;
}
export interface DigitizerGuestData {
  birthday: string;
  company: string;
  email: string;
  insurance: string;
  name: string;
  nationality: string;
  sex: string;
  title: string;
}
export interface DigitizerHotelData {
  address: string;
  date: string;
  guests: string;
  name: string;
  nights: string;
  pension_type_1: string;
  pension_type_2: string;
  pension_type_3: string;
  room_type_1: string;
  room_type_2: string;
  room_type_3: string;
}
export interface DigitizerOwnerData {
  birthday: string;
  company: string;
  email: string;
  last_name: string;
  name: string;
  phone: string;
  zip_code: string;
}
export interface DigitizerPaymentData {
  commission: string;
  commission_tax: string;
  commission_value: string;
  commissionable: string;
  net_price: string;
  not_commissionable: string;
  pending_value: string;
  pvp: string;
  type: string;
}
export interface DigitizerServiceData {
  date: string;
  decription: string;
  price: string;
  quantity: string;
  status: string;
  title: string;
  type: string;
}
export interface DigitizerTaxData {
  address: string;
  city: string;
  company: string;
  country: string;
  last_name: string;
  name: string;
  nif: string;
  zip_code: string;
}
export interface DigitizerTermsData {
  date_from: string;
  date_to: string;
  decription: string;
  penalty: string;
  value: string;
}
