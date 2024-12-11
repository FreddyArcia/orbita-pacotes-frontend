import {
  BookingResponse,
  GetBookingDetailsResponse,
  GetBookingsResponse,
  PreBookingResponse,
} from "./bookings/type";
import {
  GetCollectionFileResponse,
  GetCollectionsDetailsData,
  ListCollectionsData,
  UploadCollectionFileResponse,
} from "./collections/type";
import {
  GetDigitizerDetailData,
  GetDigitizersResponse,
} from "./digitizers/type";
import {
  AvailabilityFlowResponse,
  Continent,
  FullAvailabilityRequest,
  ProductDetailsResponse,
  getAvailabilityFlowResponse,
} from "./filterAndSearch/type";

export type ResponsePackagesData =
  // Search
  | Array<Continent>
  | ProductDetailsResponse
  | FullPackageData
  | getAvailabilityFlowResponse
  | AvailabilityFlowResponse
  | FullPackageDetails
  // Booking
  | PreBookingResponse
  | BookingResponse
  | GetBookingsResponse
  | GetBookingDetailsResponse
  // Collections
  | ListCollectionsData[]
  | GetCollectionsDetailsData
  | GetCollectionFileResponse
  | UploadCollectionFileResponse
  // Digitizers
  | GetDigitizersResponse
  | GetDigitizerDetailData
  // Global
  | string
  | boolean
  | Array<any>
  | null;

export interface ApiResponsePackages {
  status_code: number;
  detail: string;
  data?: ResponsePackagesData;
  errorData?: any;
}
export interface StandardPackageData {
  package_details: FullPackageDetails;
  package_hotel: PackageHotel;
  package_flight: Array<PackageFlight>;
  package_services: Array<PackageServices>;
}

export type PackageDataIt = StandardPackageData & {
  uuid_id?: string;
};

export type FullPackageData = {
  package_search?: FullAvailabilityRequest;
  request_uuid?: string;
} & PackageDataIt;

export interface FullPackageDetails {
  price_pvp?: string | number;
  commissionable_price?: string | number;
  noncommissionable_price?: string | number;
  commition_percentage?: string | number;
  commition_value?: string | number;
  commition_taxes?: string | number;
  default_zero: boolean;
  net_price: string | number;
  total_price: string | number | null;
  product_code?: string | null;
  currency?: string | null;
}

export interface DistributionForm {
  id: number;
  children_ages: Array<number>;
  adults: number;
  children: number;
}

export interface GuestsForm {
  guest_id: number;
  type: string;
  age: number;
}
// [PackageHotel]

export interface PackageHotel {
  hotel_stays: Array<HotelStays>;
}

export interface HotelStays {
  id: number;
  check_in: string;
  check_out: string;
  hotels: Array<Hotels>;
  provider?: string;
  simple?: boolean;
}

export interface Hotels {
  id: number;
  image: string | null;
  hotel_id: string;
  hotel_name: string;
  hotel_state: string | null;
  hotel_address: string;
  hotel_description: string | null;
  distributions: Array<Distributions>;
  stars: number | string | null;
}

export interface Distributions {
  id: number | string;
  rooms: Array<Rooms>;
}

export interface Rooms {
  id: number | string;
  room_type: string;
  room_status?: string;
  pension_type: string | null;
  price: number | string | null;
  commission_value?: number;
  description?: string;
  currency?: string;
  token?: {
    room_id: string;
    group_id: number;
  };
}

// [PackageFlight]

export interface PackageFlight {
  id: number;
  price: number | string;
  commission_value?: number;
  currency: string;
  option_type?: string | null;
  outbound_flight: FlightDetails;
  multi_flight?: Array<FlightDetails> | null;
  inbound_flight: FlightDetails;
}

export interface FlightDetails {
  id: number;
  price: number | string;
  currency: string;
  flight_time: string;
  flight_class: string;
  flight_dates: FlightDates;
  baggage_weight: string;
  kind_flight_fare: string;
}

export interface FlightDates {
  take_off_data: FlightInfo;
  landing_data: FlightInfo;
  scales?: Array<Partial<Scales>>;
}

export interface Scales {
  id: number;
  baggage_weight: string;
  flight_time: string;
  flight_class: string;
  flight_date: string;
  airport_code: string;
  kind_flight_fare: string;
  flight_dates: FlightDates;
}

export interface FlightInfo {
  airlineName: string;
  time: string;
  day: string;
  flight_date: string;
  location: string;
  airport_code: string;
  flight_number?: string | number | null;
}

// [PackageServices]

export interface PackageServices {
  id: number;
  type: string;
  title: string;
  hotel_id?: string;
  description: string;
  image: string | null;
  price: number | string;
  option_type: string | null;
  selection_type: string | null;
  date?: string;
  quantity?: string;
  status?: string;
  commission_value?: number;
}
