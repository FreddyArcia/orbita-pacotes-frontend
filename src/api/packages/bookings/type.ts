import { PackageFlight, PackageHotel, PackageServices } from "../type";

export interface PreBookingRequirements {
  data: {
    provider: string;
    request_uuid: string;
    package_hotel: PackageHotel;
    package_flight: PackageFlight[];
    package_services: PackageServices[];
  };
}

export interface PreBookingResponse {
  prebooking_data: PreBookingInfo;
  prebooking_request_uuid: string;
  selected_data_uuid: string;
}

export interface PreBookingInfo {
  observations: Array<{
    text: string;
  }>;
  emissionConditions: Array<{
    description: string;
    dateLimit: string;
    value: number;
  }>;
  cancellationConditions: Array<{
    description: string;
    from: string;
    to: string;
    penalty: string;
    amount: number;
  }>;
  paymentDates: Array<{
    description: string;
    date: string;
    amount: number;
  }>;
  total: number;
}

export interface BookingRequirements {
  data: {
    provider: string;
    prebooking_request_uuid: string;
    form_data: any;
  };
}

export interface BookingResponse {
  datasync_token: string;
  provider_token: string;
}

export interface GetBookingsResponse {
  data: Array<GetBookingsData>;
}
export interface GetBookingsData {
  id: number;
  booking_uuid: string;
  colectionUUID: string;
  booking: string;
  refCode: string;
  state: string;
  holder: string;
  checkin: string;
  checkout: string;
}

export interface GetBookingDetailsResponse {
  booking: any;
  tax_data: any;
  guest_data: any;
  agency_data: any;
  person_data: any;
  observations: any;
  payment_dates: any;
  emission_conditions: any;
  cancellation_conditions: any;
}
