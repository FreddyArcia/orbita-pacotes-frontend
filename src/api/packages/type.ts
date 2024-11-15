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
import { GetDigitizerDetailData, GetDigitizersResponse } from "./digitizers/type";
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
export interface PackageDataIt {
  // packData
  uuid_id?: string;

  package_hotel: PackageHotel;
  package_flight: Array<PackageFlight>;
  package_services: Array<PackageServices>;

  package_details: FullPackageDetails;
}

export type FullPackageData = {
  package_search?: FullAvailabilityRequest;
} & PackageDataIt;

export interface FullPackageDetails {
  price_pvp?: string;
  commissionable_price?: string;
  noncommissionable_price?: string;
  commition_percentage?: string;
  commition_value?: string;
  committion_taxes?: string;
  net_price: string;
  total_price: string;
  product_code?: string;
  currency?: string;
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
}

export interface Hotels {
  id: number;
  image: string;
  hotel_name: string;
  hotel_state: string;
  hotel_address: string;
  hotel_description: string;
  distributions: Array<Distributions>;
  stars: number | string;
}

export interface Distributions {
  id: number;
  rooms: Array<Rooms>;
}

export interface Rooms {
  id: number | string;
  room_type: string;
  pension_type: string | null;
  price: number | string;
}

// [PackageFlight]

export interface PackageFlight {
  id: number;
  price: number | string;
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
  scales?: Array<Scales>;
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
  flight_number?: string;
}

// [PackageServices]

export interface PackageServices {
  id: number;
  type: string;
  title: string;
  description: string;
  image: string;
  price: number | string;
  option_type: string;
  selection_type: string | null;
  date?: string;
  quantity?: string;
  status?: string;
}
