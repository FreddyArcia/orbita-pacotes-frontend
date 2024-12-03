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
  onCallBack: (data: DistributionsToSeach[] | null, index: number) => void;
  setUpdatingData: React.Dispatch<React.SetStateAction<boolean>>;
}

interface RoomsDistData {
  formData: FormDataToSeach | null;
  roomId: number;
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

export interface ChildSelectProps {
  formData: FormDataToSeach | null;
  roomId: number;
  apiData: Array<DistributionsToSeach>;
  children: number[] | null;
  adults: number[];
  onCallBack: (data: DistributionsToSeach) => void;
  setChildren: React.Dispatch<React.SetStateAction<Array<number> | null>>;
}

export interface AdultSelectProps {
  roomId: number;
  apiData: Array<DistributionsPDR>;
  adults: number[] | null;
  setAdults: React.Dispatch<React.SetStateAction<Array<number> | null>>;
  onCallBack: (data: Array<DistributionsToSeach>, nAdults: number) => void;
}