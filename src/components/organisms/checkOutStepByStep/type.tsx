export interface HolderInfoType {
  name?: string;
  last_name?: string;
  birthdate?: string;
  email?: string;
  company?: string;
  phone_number?: string;
  zip_code?: string;
}

export interface TaxInfoType {
  name?: string;
  last_name?: string;
  address?: string;
  country?: string;
  company?: string;
  nif?: string;
  city?: string;
  zip_code?: string;
}

export interface GuestsType {
  guest_id: number,
  guest_type: string;
  name?: string;
  last_name?: string;
  birthdate?: string;
  email?: string;
  phone_number?: string;
  zip_code?: string;
}
export interface GuestListType {
  room_id?: number;
  room_name?: string;
  guests: GuestsType[] | [];
}
export interface DataFormType {
  hotel_id?: number;
  forced?: boolean;
  payment_type?: string;
  holder?: HolderInfoType;
  have_tax_info?: boolean;
  tax_info?: TaxInfoType;
  room_detail?: GuestListType[] | [];
  save_information?: boolean
  search_result_id?: number;
};
export type FormContextType = {
  formData?: DataFormType;
  upDateFormData: (newFormData: DataFormType) => void;
};
