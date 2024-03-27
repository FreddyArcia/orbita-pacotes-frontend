import { defaultDataForm } from "@/components/molecules/searchPackagesForm/defaultData";
import { atom } from "jotai";

// const [packData, setPackData] = useAtom<FullPackageData>(packDataStore);

interface PackagesData {
  name: string;
  operator: string;
  value: string;
}



export interface GuestsForm {
  guest_id: number;
  type: string;
  age: number;
}

export interface DistributionForm {
  room: number;
  guests: GuestsForm[];
  childCount: number;
  room_type: string;
}

export interface FormDataAtom {
  destination?: PackagesData;
  starting_date: string;
  exit_point: string;
  number_of_nights: number;
  distribution: DistributionForm[];
}

const initialValue: FormDataAtom = JSON.parse(localStorage.getItem("formData") ?? JSON.stringify(defaultDataForm));

export const formDataStore = atom(initialValue);
