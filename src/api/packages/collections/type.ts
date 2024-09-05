export type BudgetStatus = "in-progress" | "sent" | "pending" | "reserved";

interface ProviderData {
  token: string;
  booking_data: {
    alerts: any[];
    status: string;
    bookingReference: string;
  };
}

interface Booking {
  user_id: string;
  provider: string;
  booking_id: number;
  created_at: string;
  updated_at: string;
  is_external: boolean;
  booking_uuid: string;
  provider_data: ProviderData;
  booking_status: string;
  provider_token: string;
}

interface PersonData {
  name: string;
  email: string;
  phone: string;
  company: string;
  birthday: string;
  zip_code: string;
  last_name: string;
  person_data_id: number;
}

export interface GetCollectionsData {
    notes: string | null;
    state: BudgetStatus;
    active: boolean;
    user_id: string;
    bookings: Booking[];
    created_at: string;
    updated_at: string;
    person_data: PersonData[];
    collection_id: number;
    reference_code: string;
    collection_uuid: string;
  }

export interface GetCollectionsResponse {
  data: Array<GetCollectionsData>
}

export interface ListCollectionsData {
    id: number;
    collection_uuid: string;
    created_at: string;
    refCode: string;
    state: BudgetStatus;
    holder: string;
  }

  // CreateCollection
  export interface CreateCollectionRequest {
    reference_code: string;
    name: string;
    last_name: string;
    email: string;
    phone: string;
  }
