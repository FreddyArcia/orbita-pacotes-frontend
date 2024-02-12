export interface RowDataType {
  reserva: string;
  referencia: string;
  estado: string;
  titular: string;
  check_in: string;
  check_out: string;
  cancelamento: string;
}
interface CancellationTermsType {
  cancellable: boolean;
  cancellation_id: number;
  cancellation_cost: string;
  cancellation_date: string;
}
interface ReservationObjectType {
  localizer: string;
  clientLocalizer: string;
}
interface HolderDetailsType {
  name: string;
  email: string;
  company: string;
  zip_code?: string;
  birthdate: string;
  holder_id: number;
  last_name: string;
  phone_number: string;
}

export interface ResultReservationListApiType {
  price: string;
  rooms: [any];
  active: boolean;
  details?: string;
  user_id: string;
  archived: boolean;
  currency: string;
  operator: string;
  cancelled: boolean;
  checkin_date: string;
  checkout_date: string;
  reserve_id: number;
  sr_hotel_id: number;
  payment_type: string;
  reserve_uuid: string;
  holder_details: HolderDetailsType[];
  reserve_status: string;
  reservation_type: string;
  search_result_id: number;
  cancellation_terms: CancellationTermsType[];
  reservation_object: ReservationObjectType;
  reserve_created_at: string;
}
