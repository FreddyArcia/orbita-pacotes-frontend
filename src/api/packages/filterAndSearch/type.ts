import { FullPackageData, ResponseAvailabilityApi } from "../type";

export interface BaseResponseOP {
  status: number;
  message: string;
  data:
    | Array<Continent>
    | ProductDetailsResponse
    | FullPackageData
    | ResponseAvailabilityApi
    | string;
}

export interface Continent {
  continent: string;
  destinations: Array<Destinations>;
}

export interface Destinations {
  packages: Array<Packages>;
  sequential_id: number;
  destination_name: string;
}

export interface Packages {
  uuid_id: string;
  destination_serial_id: number;
  product_id: string;
  product_name: string;
  product_operator: string;
}

// ProductDetailsResponse

export interface ProductDetailsResponse {
  check_in_dates: Array<CheckInDates>;
  distributions: Array<Distributions>;
  package_details: PackageDetails;
}

export interface CheckInDates {
  date: string;
  origin: string;
  uuid_id: string;
  serial_id: number;
  request_time: string;
  product_serial_id: number;
}

export interface Distributions {
  adults: number;
  uuid_id: string;
  children: number | string;
  serial_id: number;
  request_time: string;
  children_max_age: number;
  children_min_age: number;
  product_serial_id: number;
}

export interface PackageDetails {
  zone: string;
  nights: Array<number>;
  user_id: string;
  uuid_id: string;
  operator: string;
  provider: string;
  serial_id: number;
  product_id: string;
  product_name: string;
  request_time: string;
  destination_id: string;
  destination_serial_id: number;
}
