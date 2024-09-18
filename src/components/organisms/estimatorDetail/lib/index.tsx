import { FullPackageData } from "@/api/packages/type";
import { GetCollectionsDetailsData } from "@/api/packages/collections/type";
import { HeaderActionsType } from "../type";

export * from './addAction'
export * from './deleteAction'

export const collectionActions: HeaderActionsType[] = [
  "select-state",
  "go-to-notes",
  "edit",
  "duplicate",
  "deactivate",
  "delete",
];
export const notesActions: HeaderActionsType[] = ["deactivate", "delete"];
export const stateOptions = [
  { option: "Em progresso", value: "in-progress" },
  { option: "Enviado", value: "sent" },
  { option: "Pendente", value: "pending" },
  { option: "Reservado", value: "reserved" },
];


export const updateBookingList = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
) => {
  return prev.bookings.filter((item) =>
    ids.every((id) => id !== item.booking?.booking_uuid)
  );
};

export const deactivateAction = (
  ids: Array<string>,
  prev: GetCollectionsDetailsData
): GetCollectionsDetailsData => {
  let newData;
  newData = updateBookingList(prev as GetCollectionsDetailsData, ids);
  return {
    ...prev,
    bookings: newData,
  };
};

export const seePackageDetail = (
  id: string,
  searched_packages: FullPackageData[]
): FullPackageData => {
  return searched_packages.filter((pack) => pack.uuid_id === id)[0];
};
