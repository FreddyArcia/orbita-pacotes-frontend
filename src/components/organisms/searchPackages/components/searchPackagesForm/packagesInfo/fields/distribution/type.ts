import {
  DistributionsPDR,
  DistributionsToSeach,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";

export interface DistributionFieldProps {
  formData: FormDataToSeach | null;
  dataToDistri: Array<DistributionsPDR>;
  disabled: boolean;
  cleanValue: Boolean;
  onCallBack: (
    data: (DistributionsToSeach & { children_ages?: Array<number> }) | null,
    index: number
  ) => void;
}

interface RoomsDistData {
  formData: FormDataToSeach | null;
  nRoom: number;
  apiData: Array<DistributionsPDR>;
  adults: number[] | null;
  children: number[] | null;
}

export interface RoomsDistProps {
  data: RoomsDistData;
  setAdults: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  setChildren: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  childSelector:
    | {
        id: number;
        data: Array<DistributionsToSeach>;
      }[]
    | null;
  setChildSelector: React.Dispatch<
    React.SetStateAction<
      | {
          id: number;
          data: Array<DistributionsToSeach>;
        }[]
      | null
    >
  >;
  onCallBack: (
    selectData: DistributionsToSeach & { children_ages?: Array<number> | null },
    isChildSelect: boolean
  ) => void;
}
