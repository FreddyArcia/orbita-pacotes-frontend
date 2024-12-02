import {
  FullPackageData,
  FullPackageDetails,
  PackageFlight,
  PackageHotel,
  PackageServices,
} from "../type";

export interface PreBookingRequirements {
  provider: string;
  request_uuid: string;
  data: {
    package_hotel: PackageHotel;
    package_flight: PackageFlight[];
    package_services: PackageServices[];
  };
}

export interface PreBookingResponse {
  prebooking_standard_data: PreBookingInfo;
  request_uuid: string;
}

export interface PreBookingInfo {
  package_details: FullPackageDetails;
  observations: Array<{
    text: string;
  }>;
  emission_conditions: Array<{
    description: string;
    date_limit: string;
    value: number;
  }>;
  cancellation_conditions: Array<{
    description: string;
    date_from: string | null;
    date_to: string | null;
    penalty: string;
    amount: number | string;
  }>;
  payment_dates: Array<{
    description: string;
    date: string;
    amount: number;
  }>;
  total?: number;
  token?: string;
}
interface FormAgencyData {
  clientPhone: string;
  name: string;
  phone: string;
  ref: string;
}

interface FormPersonData {
  birthday: string;
  company: string;
  email: string;
  last_name: string;
  name: string;
  phone: string;
}

type FormGuestData = FormPersonData & {
  nationality: string;
  sex: string;
  title: string;
};
interface FormTaxData {
  company: string;
  last_name: string;
  name: string;

  address: string;
  city: string;
  country: string;
  information: string;
  nif: string;
  zip_code: string;
}

export interface FormDataBooking {
  agency_data: Array<FormAgencyData>;
  person_data: Array<FormPersonData>;
  guest_data: Array<FormGuestData>;
  tax_data: Array<FormTaxData>;
}

export interface BookingRequirements {
  data: {
    provider: string;
    request_uuid: string;
    form_data: Partial<FormDataBooking>;
    token?: string;
  };
}

export interface BookingResponse {
  request_uuid: string;
  datasync_token: string;
  provider_token: string;
}

export interface GetBookingsResponse {
  data: Array<GetBookingsData>;
}

export interface CollectionsSamllData {
  active: boolean;
  collection_uuid: string | null;
  reference_code: string;
  state: string;
}

export type GetBookingsState = "active" | "canceled" | "arquived";

export interface GetBookingsData {
  id: number;
  booking_uuid: string;
  collections: Array<CollectionsSamllData> | [];
  booking: string;
  refCode: string;
  state: GetBookingsState;
  holder: string;
  is_external: boolean;
  checkin: string;
  created_at: string;
  checkout: string;
}

export type GetBookingDetailsResponse = {
  booking: BookingData;
  tax_data: Array<TaxData>;
  guest_data: Array<GuestData>;
  agency_data: Array<AgencyData>;
  person_data: Array<PersonData>;
  selected_data: FullPackageData;
  collections?: Array<Partial<CollectionsSamllData>> | [];
} & PreBookingInfo;

interface ProviderData {
  token: string;
  booking_data: {
    alerts: any[];
    status: string;
    bookingReference: string;
  };
}

export interface BookingData {
  user_id?: string;
  provider: string | null;
  booking_uuid: string | null;
  booking_id?: number;
  created_at: string;
  updated_at: string;
  is_external: boolean;
  provider_data: ProviderData | null;
  booking_status: string | null;
  provider_token: string | null;
}

export interface TaxData {
  nif: string;
  city: string;
  name: string;
  address: string;
  company: string;
  country: string;
  zip_code: string;
  last_name: string;
  tax_information: boolean;
}

export interface GuestData {
  title: string | null;
  name: string;
  last_name: string;
  insurance: string | null;
  nationality: string;
  birthday: string;
  email: string;
  company: string | null;
}

export interface AgencyData {
  ref: string;
  name: string;
  phone: string;
  client_phone: string;
}

export interface PersonData {
  name: string;
  email: string;
  phone: string;
  company: string | null;
  birthday: string | null;
  zip_code: string | null;
  last_name: string;
  person_data_id?: number;
}

export interface ObservationsData {
  text: string;
}

export type PaymentDate = any;
export type EmissionConditions = any;

export interface CancellationConditionsData {
  amount: string;
  date_to: string;
  penalty: string;
  date_from: string;
  description: string;
}
