import { atom } from 'jotai'

interface RoomChoices {
  id: number;
  next_group_ids: number[];
  prev_group_ids: number[];
}

interface CancellationTerm {
  cancellable: boolean;
  cancellation_cost: null | string;
  cancellation_date: null | string;
}

interface Room {
  id: number;
  price: string;
  currency: string;
  room_type: string;
  observation: string;
  pension_type: string;
  room_choices: RoomChoices;
  cancellation_terms: CancellationTerm[];
}

export interface Distributions {
  id: number;
  rooms: Room[];
  children_ages: number[];
  number_of_adults: number;
  number_of_children: number;
  distribution_number: number;
}

export type HotelSelectedType = {
  operator: string;
  search_result_id: number;
  hotel: {
    hotel_id: number;
    hotel_name: string;
    image: string;
    localization: string;
    description: string;
    distributions: Array<any>;
    fullDistributions: Distributions[];
    stars: number;
    price: number;
  },
  pensao: string,
  checkinCheckout: string,
  cancellationDate: string,
};
export const defaultHotelSelectedData: HotelSelectedType = {
  operator: "",
  search_result_id: 0,
  hotel: {
    hotel_id: 0,
    hotel_name: '',
    image: '',
    localization: '',
    description: '',
    distributions: [],
    fullDistributions: [],
    stars: 0,
    price: 0,
  },
  pensao: "",
  checkinCheckout: "",
  cancellationDate: "",
};

const initialValue = JSON.parse(localStorage.getItem('hotelSelectedData') ?? JSON.stringify(defaultHotelSelectedData));

export const hotelSelectedDataAtom = atom(initialValue);
