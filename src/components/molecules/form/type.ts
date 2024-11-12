import { DayValue } from "..";

export type FieldsTypes =
  | "text"
  | "select"
  | "radio"
  | "check"
  | "textarea"
  | "number"
  | "date"
  | "email"
  | "phone"
  | "key"
  | "password";

type FieldsColumn = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

type OptionsTypes = {
  value: string;
  option: string;
};
interface FieldsSubGroup {
  label: string;
  name: string;
  isSmartGroup: boolean;
  isPossibleDelete: boolean;
  isPossibleAdd: boolean;
  fieldQuantity: number;
}
export interface FieldsStructure {
  id: number | string;
  label?: string;
  name: string;
  type: FieldsTypes | string;
  columnSize: FieldsColumn | number;
  subGroup?: Partial<FieldsSubGroup>;
  subGroupKeyId?: string;
  options?: OptionsTypes[] | null;
  important?: boolean;
  default?: any;
  textError?: string;
  validate?: {
    externalValidation: boolean;
  } | null;
  placeholder?: string;
  minlength?: number;
  maxlength?: number;
}

export interface GroupFields {
  id: number;
  groupName: string;
  className?: string;
  title?: string;
  subTitle?: string;
  key?: string;
  fields: Array<Partial<FieldsStructure>>;
  smartGroup?: GroupFieldsSmartGroup;
}

export interface GroupFieldsSmartGroup {
  uuid: string;
  ref_id: string;
  ref_name: string;
  isLastItem: boolean;
  isFirstItem: boolean;
  isSmartGroup: boolean;
  isEmpty: boolean;
}

export type FieldsValueType =
  | string
  | number
  | boolean
  | { [key: string]: boolean }
  | DayValue;

export type PreDataType = {
  [key: string]: FieldsValueType;
} | null;

export type GroupedDataType = {
  [key: string]: any[];
};

export type ErrorStructure = {
  groupId: number | string;
  fieldId: number | string;
  fieldName?: string;
  errorMessage: string;
};
export type ErrorFrormType = null | ErrorStructure;

export type SmartFieldAction = "init" | "add" | "remove";

export type SmartGroupFieldInfo = GroupFieldsSmartGroup & {
  subGroup: Partial<FieldsStructure> | null;
  title: string;
  subTitle: string;
  groupName: string;
  index: number;
  id: number;
};

export interface OnChangeSmartGroupValue {
  action: SmartFieldAction;
  fieldInfo?: SmartGroupFieldInfo;
  isSubGroup?: boolean;
}

export type OnChangeSmartGroup = (value: OnChangeSmartGroupValue) => void;

export interface FormModuleProps {
  error: ErrorFrormType[] | null;
  actionBtnLabel: string;
  actionBackBtnLabel?: string;
  onCallBack: (data: PreDataType) => void;
  onGoBackCallBack?: () => void;
  onChangeSmartGroup?: OnChangeSmartGroup;
  groupsFields: GroupFields[];
  info?: React.ReactNode;
  keysList?: string[];
  additionalFields?: React.ReactNode;
  externalApproval?: boolean;
  loading: boolean;
  externalAction?: React.ReactNode;
}

export interface RenderGroupProps {
  indexGroup: number;
  groupFields: GroupFields;
  setPreData: React.Dispatch<React.SetStateAction<PreDataType>>;
  onChangeSmartGroup?: OnChangeSmartGroup;
  errorForm?: ErrorFrormType | null;
}

export interface AddSubGroupDataStructure {
  subGroupName: string;
  quantity: number;
  structureData: Array<FieldsStructure>;
}

export interface AddSubGroupData {
  groupName: string;
  groupIndex: number;
  subGroupsStructure: Array<AddSubGroupDataStructure>;
}

export interface AddGroupFieldsProps {
  groupsFields: GroupFields[];
  quantity: number;
  newData: FieldsStructure[];
  groupName?: string;
  subTitle?: string;
  title?: string;
  isSmartGroup?: boolean;
  addSubGroup?: AddSubGroupData[];
}

export interface AddOneGroupFieldsProps {
  groupsFields: GroupFields[];
  previousId: number;
  ref_id: string;
  newData: FieldsStructure[];
  groupName?: string;
  subTitle?: string;
  title?: string;
  isSmartGroup?: boolean;
  isEmpty?: boolean;
}
export interface AddSubGroupFieldsProps {
  quantity: number;
  groupsFields: GroupFields[];
  smartField: Partial<FieldsStructure> | null;
  groupId: number;
  newData: FieldsStructure[];
}
export interface AddOneSubGroupFieldsProps {
  groupsFields: GroupFields[];
  smartField: Partial<FieldsStructure> | null;
  groupId: number;
  newData: FieldsStructure[];
}

export type OnChangeSmartSubGroup = (
  action: SmartFieldAction,
  field: Partial<FieldsStructure>
) => void;

export interface FieldsConstructorProps {
  groupId: string;
  errorForm: ErrorFrormType;
  fields: Array<Partial<FieldsStructure>>;
  onChangeSmartSubGroup: OnChangeSmartSubGroup;
  setPreData: React.Dispatch<
    React.SetStateAction<{
      [key: string]: FieldsValueType;
    } | null>
  >;
}
