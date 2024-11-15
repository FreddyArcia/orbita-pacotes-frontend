import {
  AvaReq_Collections,
  BudgetStatus,
  GetCollectionsData,
  GetCollectionsDetailsData,
} from "@/api/packages/collections/type";
import {
  DigitizerDetailFiles,
  DigitizerDetailParser,
} from "@/api/packages/digitizers/type";
import {
  GroupFields,
  OnChangeSmartGroupValue,
  PreDataType,
} from "@/components/molecules/form/type";

export type CollectionListVariant =
  | "selected-by-clients"
  | "não-selecionado"
  | "all"
  | null;

export interface CollectionListProps {
  collection_uuid: string;
  data: Array<AvaReq_Collections> | [];
  variant: CollectionListVariant;
  state: BudgetStatus;
  onCallBack: (
    ids: Array<string>,
    action: BarActionsType,
    variant: CollectionListVariant
  ) => void;
}

export type BarActionsType =
  | "delete-client-list"
  | "delete-item-collection"
  | "delete-collection"
  | "deactivate-booking"
  | "add-client-list"
  | "see-package-details"
  | "cancel"
  | "reload";

export interface BarActionData {
  collection_uuid: string;
  selectedItems: string[];
  collectionsData: Array<AvaReq_Collections>;
  variant: CollectionListVariant;
  state: BudgetStatus;
}

export interface BarActionProps {
  data: BarActionData;
  setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>;
  onCallBack: (ids: Array<string>, action: BarActionsType) => void;
}

export interface NavBarActionsProps {
  collectionsData: AvaReq_Collections[];
  state: BudgetStatus;
  variant: CollectionListVariant;
  collection_uuid: string;
  selectedItems: string[];
  handleSelected: (selected: boolean, action: BarActionsType) => void;
  setSelectedItems: (value: React.SetStateAction<string[]>) => void;
  onCallBack: (ids: string[], action: BarActionsType) => void;
}

export type HeaderVariant =
  | "collection"
  | "notes"
  | "package-details"
  | "mobile";
export type HeaderActionsType =
  | "select-state"
  | "go-to-notes"
  | "edit"
  | "duplicate"
  | "deactivate"
  | "delete";
export interface HeaderProps {
  data: GetCollectionsData | null;
  onCallBack: (newState: BudgetStatus, action: HeaderActionsType) => void;
  variant: HeaderVariant;
  setVariant: React.Dispatch<React.SetStateAction<HeaderVariant>>;
}

export interface HeaderRenderActionsProps {
  data: GetCollectionsData | null;
  actionsList: Array<HeaderActionsType>;
  variant: HeaderVariant;
  onCallBack: (actionName: HeaderActionsType, value?: BudgetStatus) => void;
  closeMenu?: () => void;
}

export interface CollectionsSectionProps {
  data: GetCollectionsDetailsData | null;
  onCallBack: ({
    ids,
    action,
    variant,
  }: {
    action: BarActionsType;
    ids: Array<string>;
    variant?: CollectionListVariant;
  }) => void;
}

export interface RenderDigitizerDetailProps {
  parserResultData: DigitizerDetailParser | null;
  filesData: DigitizerDetailFiles | null;
  loading: boolean;
  defaultFormData: GroupFields[] | null;
  deleteDialog: (request_uuid: string, bucket_name: string) => void;
  handleFormGroups: (value: OnChangeSmartGroupValue) => Promise<void>;
  validateFieldsDialog: (data: PreDataType) => void;
}
