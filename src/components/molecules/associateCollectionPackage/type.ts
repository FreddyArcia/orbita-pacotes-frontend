import { GetCollectionsData } from "@/api/packages/collections/type";

export type CloseDialogType = "cancel" | "error" | "success" | "save";
export type CollectionActionType =
  | "associate"
  | "create"
  | "edit"
  | "move"
  | "duplicate";

export interface AssociateCollectionProps {
  data: Partial<GetCollectionsData>;
  action: CollectionActionType;
  bookingId: string;
  collectionId: string;
  requestId: string;
  onlyAdd: boolean;
  onCallBack: (action: CloseDialogType) => void;
}