export interface ResponseAvailabilityApi {
  result: FullPackageData
  request?: FullAvailabilityRequest
}

export interface FullAvailabilityRequest {
  distributions: AvailabilityDistribution[]
  check_in_dates: AvailabilityCheckInDates
  package_details: AvailabilityPackageDetails
  availability_request: AvailabilityRequest
}

export interface AvailabilityCheckInDates {
  date: string
  origin: string
  uuid_id: string
  request_time: string
  create_timestamp: string
  product_serial_id: number
}

export interface AvailabilityPackageDetails {
  zone: string
  nights: number[]
  user_id: string
  uuid_id: string
  operator: string
  provider: string
  product_id: string
  product_name: string
  request_time: string
  destination_id: string
  create_timestamp: string
  destination_serial_id: number
}

export interface AvailabilityRequest {
  provider: string
  distributions: AvailabilityDistribution2[]
  check_in_dates: AvailabilityCheckInDates2
  package_details: AvailabilityPackageDetails2
}

export interface AvailabilityDistribution2 {
  adults: number
  uuid_id: string
  children: number
  children_age: number[]
}

export interface AvailabilityCheckInDates2 {
  date: string
  uuid_id: string
}

export interface AvailabilityPackageDetails2 {
  nights: number[]
  uuid_id: string
}

export interface AvailabilityDistribution {
  adults: number
  uuid_id: string
  children: number
  request_time: string
  childrenageto: number
  childrenagefrom: number
  create_timestamp: string
  product_serial_id: number
}

export interface FullPackageData { // packData
  package_details: PackageDetails;
  package_hotel: PackageHotel;
  package_flight: PackageFlight[];
  package_services: PackageServices[];
  package_search?: FullAvailabilityRequest;
}

export interface PackageDetails {
  price_pvp: number;
  commissionable_price: number;
  noncommissionable_price: number;
  commition_percentage: number;
  commition_value: number;
  committion_taxes: number;
  net_price: number;
  total_price: number;
  currency: string;
  productCode: string;
}

export interface PackageSearch {
  destination: string;
  check_in_dates: string;
  check_out_dates: string;
  nights: number[];
  distributions: DistributionForm[];
}

export interface DistributionForm {
  id: number;
  children_age: number[];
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
  hotel_stays: HotelStays[];
}

export interface HotelStays {
  id: number;
  check_in: string;
  check_out: string;
  hotels: Hotels[];
}

export interface Hotels {
  id: number;
  image: string;
  hotel_name: string;
  hotel_state: string;
  hotel_address: string;
  hotel_description: string;
  distributions: Distributions[];
  operator_name: string;
  pension_type: string;
  stars: number;
}

export interface Distributions {
  id: number;
  rooms: Rooms[];
}

export interface Rooms {
  id: number | string;
  room_type: string;
  pension_type: string;
  price: number;
}

// [PackageFlight]

export interface PackageFlight {
  id: number;
  price: number;
  currency: string;
  option_type: string;

  outbound_flight: FlightDetails;
  multi_flight?: FlightDetails[];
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
  scales?: Scales[];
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
  selection_type: string;
}
