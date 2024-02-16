export interface DataItem {
  id: number;
}
export interface GetDataById {
  id: number;
}

export interface ApiResponse {
  id: number;
  hotel: string;
  region: string;
  status: string;
  country: string;
  booking_type: string;
  search_timestamp: string;
  distribution: DistributionData[];
  check_in: string;
  check_out: string;
  pension_type: string | null;
}

export interface DistributionData {
  room: number;
  guests: Array<{
    age: number;
    type: string;
    guest_id: number;
  }>;
  room_type: string,

}

export interface TransformedData {
  action: number;
  time: string;
  estado: string;
  hotel: string;
  local: string;
  pensao: string;
  reserva: string;
  checkinCheckout: string;
  distribuicao: string;
}

// nuevos para el proyecto de Pacotes

export interface FieldsDataIt {
  destination: string;
  starting_date: string;
  exit_point: string;
  number_of_nights: string;
  distribution: Array<any>;
}
export interface OperatorData {
  id: string | number;
  name: string;
  address: string;
}
export interface Guest {
  age: number;
  name: string;
  email: string;
  guest_id: number;
  zip_code: string;
  birthdate: string;
  last_name: string;
  phone_number: string;
}
export interface CancellationPolicy {
  from: string;
  amount: string;
}
export interface Rate {
  net: string;
  rooms: number;
  adults: number;
  rateKey: string;
  children: number;
  discount: string;
  rateType: string;
  allotment: number;
  boardCode: string;
  boardName: string;
  packaging: boolean;
  rateClass: string;
  discountPCT: string;
  paymentType: string;
  sellingRate: string;
  cancellationPolicies: CancellationPolicy[];
}
export interface RoomObject {
  code: string;
  rate: Rate;
}
export interface Room {
  id: string | number;
  price: number;
  guests: Guest[];
  currency: string;
  group_id: number;
  room_type: string;
  observation: string;
  room_object: RoomObject;
  pension_type: string;
  distribution_id: number;
}

export interface Hotel {
  id: string | number;
  image: string;
  rooms: Room[];
  stars: string;
  contact: string;
  name: string;
  description: string;
  country_code: string;
  localization: string;
}
export interface Flight {
  id: string | number;
  name: string;
  image: string;
  stars: string;
  contact: string;
  description: string;
  country_code: string;
  localization: string;
}

export interface Service {
  id: string | number;
  name: string;
  image: string;
  stars: string;
  contact: string;
  description: string;
  country_code: string;
  localization: string;
}

export interface Holder {
  id: string | number;
  name: string;
  email: string;
  company: string;
  zip_code: string;
  birthdate: string;
  last_name: string;
  phone_number: string;
}

export interface CancellationTerm {
  cancellable: boolean;
  cancellation_id: number;
  cancellation_cost: null;
  cancellation_date: string;
}

export interface ReservationObject {
  booking_ref: string;
}

export interface ApiResponseFindingPack {
  id: string | number;
  operator: OperatorData;
  holders: Holder[];
  hotels: Hotel[];
  flights: Flight[];
  service: Service[];
  cancellation_terms: CancellationTerm[];
  reservation_object: ReservationObject;
}


export interface PackDataCollectedIt {
  form: FieldsDataIt;
  packageData: ApiResponseFindingPack;
}