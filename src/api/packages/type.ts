import {
  BookingResponse,
  GetBookingDetailsResponse,
  GetBookingsResponse,
  PreBookingResponse,
} from "./bookings/type";
import {
  Continent,
  FullAvailabilityRequest,
  ProductDetailsResponse,
  getAvailabilityFlowResponse,
} from "./filterAndSearch/type";

export type ResponsePackagesData =
  | Array<Continent>
  | ProductDetailsResponse
  | FullPackageData
  | getAvailabilityFlowResponse
  | string
  | Array<any>
  | PreBookingResponse
  | BookingResponse
  | GetBookingsResponse
  | GetBookingDetailsResponse;

export interface ApiResponsePackages {
  status_code: number;
  detail: string;
  data?: ResponsePackagesData;
  errorData?: any;
}

export interface FullPackageData {
  // packData
  uuid_id: string;
  package_details: FullPackageDetails;
  package_hotel: PackageHotel;
  package_flight: Array<PackageFlight>;
  package_services: Array<PackageServices>;
  package_search?: FullAvailabilityRequest;
}

export interface FullPackageDetails {
  price_pvp: number;
  commissionable_price: number;
  noncommissionable_price: number;
  commition_percentage: number;
  commition_value: number;
  committion_taxes: number;
  net_price: number;
  total_price: number;
  product_code?: string;
  currency: string;

  //productCode: string;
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
  operator_name: string | null;
  pension_type: string | null;
  stars: number;
}

export interface Distributions {
  id: number;
  rooms: Array<Rooms>;
}

export interface Rooms {
  id: number | string;
  room_type: string;
  pension_type: string | null;
  price: number;
}

// [PackageFlight]

export interface PackageFlight {
  id: number;
  price: number;
  currency: string;
  option_type: string;
  outbound_flight: FlightDetails;
  multi_flight?: Array<FlightDetails> | null;
  inbound_flight: FlightDetails;
}

export interface FlightDetails {
  id: number;
  price: number;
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
  flight_number?: number;
}

// [PackageServices]

export interface PackageServices {
  id: number;
  type: string;
  title: string;
  description: string;
  image: string;
  price: number;
  option_type: string;
  selection_type: string | null;
  date?: string;
  quantity?: string;
  status?: string;
}
