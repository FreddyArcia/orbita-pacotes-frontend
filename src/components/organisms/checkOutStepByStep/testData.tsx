import { DataFormType } from "./type";

export const defaultDataForm: DataFormType = {
  hotel_id: 0,
  search_result_id: 0,
  forced: false,
  holder: {
    name: "",
    last_name: "",
    company: "",
    birthdate: "",
    email: "",
    phone_number: "",
    zip_code: ""
  },
  tax_info: {},
  room_detail: [],
  save_information: true
};
