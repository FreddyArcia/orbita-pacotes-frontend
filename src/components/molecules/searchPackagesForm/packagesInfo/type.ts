import {
  Destinations,
  DistributionsPDR,
  ProductDetailsResponse,
} from "@/api/packages/filterAndSearch/type";
import { OptionsSelectAtomIt } from "@/components/atoms";
import { CustomDayClassNameItem } from "../..";
import { OptionAuto } from "./fields/destination/components/autocomplete/AutocompleteAtom";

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
type DataSelected = {
  check_in_dates?: { uuid_id: string };
  distributions?: Array<{
    adults: number;
    children: number;
    children_age: Array<number>;
    uuid_id: string;
  }>;
  package_details?: {
    nights?: Array<number>;
    uuid_id?: string;
  };
};

export interface DataTofieldsIt {
  dataToExitPoint?: OptionsSelectAtomIt[] | null;
  dataToNights?: OptionsSelectAtomIt[] | null;
  dataDestiny?: Destinations | null;
  dataPack?: ProductDetailsResponse | null;
  dataSelected?: DataSelected;
}

export type StartingDayData = CustomDayClassNameItem & { uuid: string, provider: string};

export type DistributionsData = DistributionsPDR & {
  children_age?: Array<number>;
};

export type SwitchData =
  | DistributionsData
  | OptionAuto
  | StartingDayData
  | string
  | number
  | null;
