import {
  Destinations,
  DistributionsPDR,
  DistributionsToSeach,
  ProductDetailsResponse,
} from "@/api/packages/filterAndSearch/type";
import { OptionsSelectAtomIt } from "@/components/atoms";
import { OptionAuto } from "./fields/destination/components/autocomplete/AutocompleteAtom";
import { CustomDayClassNameItem } from "@/components/molecules";

type DataSelected = {
  check_in_dates?: { uuid_id: string };
  distributions?: Array<{
    adults: number;
    children: number;
    children_ages: Array<number>;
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
  dataSelected?: DataSelected | null;
}

export type StartingDayData = CustomDayClassNameItem & {
  uuid: string;
  origin: string;
  provider: string;
};

export type DistributionsData = DistributionsPDR & {
  children_ages?: Array<number>;
};

export type SwitchData =
  | DistributionsToSeach
  | DistributionsToSeach[]
  | OptionAuto
  | StartingDayData
  | string
  | number
  | null;
