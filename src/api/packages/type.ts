export interface FullPackageData {
  package_details: PackageDetails;
  package_hotel: PackageHotel;
  package_flight: PackageFlight[];
  package_services: PackageServices[];
  package_search: PackageSearch;
}

export interface PackageDetails {
  price_pvp: number;
  price_commitionable: number;
  price_non_commitionable: number;
  commition_percentage: number;
  commition_value: number;
  committion_taxes: number;
  net_price: number;
  total_price: number;
  currency: string;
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
  return_flight: FlightDetails;
}

export interface FlightDetails {
  id: number;
  price: number;
  currency: string;
  baggage_weight: string;
  flight_time: string;
  flight_class: string;
  kind_flight_fare: string;

  flight_dates: FlightDates;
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
  airline_code: string;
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
