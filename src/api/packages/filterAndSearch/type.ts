import { FullPackageData } from "../type";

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

// Data to search Pack

export interface FormDataToSeach {
  provider?: string;
  distributions?: Array<DistributionsToSeach>;
  check_in_dates?: {
    date?: string;
    uuid_id?: string;
  };
  package_details?: {
    nights?: Array<number>;
    uuid_id?: string;
  };
}

export interface DistributionsToSeach {
  id?: number;
  adults?: number;
  children?: number | string;
  children_age?: Array<number>;
  uuid_id?: string;
}


// ProductDetailsResponse

export interface ProductDetailsResponse {
  check_in_dates: Array<CheckInDates>;
  distributions: Array<DistributionsPDR>;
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

export interface DistributionsPDR {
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

export interface ResponseAvailabilityApi {
  result: FullPackageData;
  request?: FullAvailabilityRequest;
}

export interface FullAvailabilityRequest {
  distributions: Array<AvailabilityDistribution>;
  check_in_dates: AvailabilityCheckInDates;
  package_details: AvailabilityPackageDetails;
  availability_request: AvailabilityRequest;
}

export interface FullAvailabilityRequest {
  distributions: Array<AvailabilityDistribution>;
  check_in_dates: AvailabilityCheckInDates;
  package_details: AvailabilityPackageDetails;
  availability_request: AvailabilityRequest;
}

export interface AvailabilityCheckInDates {
  date: string;
  origin: string;
  uuid_id: string;
  request_time: string;
  create_timestamp: string;
  product_serial_id: number;
}

export interface AvailabilityPackageDetails {
  zone: string;
  nights: Array<number>;
  user_id: string;
  uuid_id: string;
  operator: string;
  provider: string;
  product_id: string;
  product_name: string;
  request_time: string;
  destination_id: string;
  create_timestamp: string;
  destination_serial_id: number;
}

export interface AvailabilityRequest {
  provider: string;
  distributions: Array<{
    adults: number;
    uuid_id: string;
    children: number;
    children_age: Array<number>;
  }>;
  check_in_dates: {
    date: string;
    uuid_id: string;
  };
  package_details: {
    nights: Array<number>;
    uuid_id: string;
  };
}

export interface AvailabilityDistribution {
  adults: number;
  uuid_id: string;
  children: number;
  request_time: string;
  childrenageto: number;
  childrenagefrom: number;
  create_timestamp: string;
  product_serial_id: number;
}
