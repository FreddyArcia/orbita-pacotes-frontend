export interface OperatorDataItemType {
  id: number;
  hotel: HotelType;
  operator: string;
}

export interface HotelType {
  id: number;
  image: string;
  stars: number;
  hotel_id: string;
  hotel_name: string;
  description: string;
  country_code: string;
  localization: string;
  distributions: Distribution[];
  recommended_results: RecommendedResult[];
}

export interface Distribution {
  id: number;
  rooms: Room[];
  children_ages: number[];
  number_of_adults: number;
  number_of_children: number;
  distribution_number: number;
}

export interface Room {
  id: number;
  price: string;
  currency: string;
  room_type: string;
  observation: string;
  pension_type: string;
  room_choices: RoomChoices;
  cancellation_terms: CancellationTerm[];
}

export interface RoomChoices {
  id: number;
  next_group_ids: number[];
  prev_group_ids: number[];
}

interface CancellationTerm {
  cancellable: boolean;
  cancellation_cost: null | string;
  cancellation_date: null | string;
}

interface RecommendedResult {
  room_id: number;
  hotel_id: number;
  distribution_id: number;
}

export interface RecommendedRoom {
  room_id: number;
  hotel_id: number;
  distribution_id: number;
}
export interface RoomSummary {
  id: number;
  price: string;
  currency: string;
}
export interface HotelSummary {
  id: number;
  rooms: RoomSummary[];
}
