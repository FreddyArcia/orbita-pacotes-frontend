interface RoomChoice {
  id: number;
  next_group_ids: number[];
  prev_group_ids: number[];
}

interface CancellationTerm {
  cancellable: boolean;
  cancellation_cost: number | null;
  cancellation_date: string;
}

interface Room {
  id: number;
  price: string;
  currency: string;
  room_type: string;
  observation: string;
  pension_type: string;
  room_choices: RoomChoice;
  cancellation_terms: CancellationTerm[];
}

interface Distribution {
  id: number;
  rooms: Room[];
  children_ages: number[];
  number_of_adults: number;
  number_of_children: number;
  distribution_number: number;
}

interface Hotel {
  id: number;
  image: string;
  stars: string;
  hotel_id: string;
  hotel_name: string;
  description: string;
  country_code: string;
  localization: string;
  distributions: Distribution[];
}

interface ComparatorResult {
  id: number;
  hotel: Hotel;
  operator: string;
}

export type ComparatorResults = ComparatorResult[];
