import { FullPackageData } from "@/api/packages/type";
import { CollectionDataIt } from "..";
import { ActionsListType, BarActionsType } from "../components";
import { GetCollectionsDetailsData } from "@/api/packages/collections/type";

export const collectionActions: ActionsListType = [
  "select-state",
  "go-to-notes",
  "edit",
  "duplicate",
  "deactivate",
  "delete",
];
export const notesActions: ActionsListType = ["deactivate", "delete"];
export const stateOptions = [
  { option: "Em progresso", value: "in-progress" },
  { option: "Enviado", value: "sent" },
  { option: "Pendente", value: "pending" },
  { option: "Reservado", value: "reserved" },
];

export const collecctionData = {
  active: true, // | false,
  state: "in-progress", // "in-progress" | "sent" | "pending" | "reserved" | "inactive"
  featured_package: [], // "q34t-5e6uy-j678j-34t-strhs4-tryg2"
  reserved_package: [],
  notes: "", //
  person_data: [
    {
      name: "Otro Test",
      email: "bmx.arcia@gmail.com",
      phone: "910217425",
      company: null,
      birthday: null,
      zip_code: null,
      last_name: "Más",
      person_data_id: 18,
    },
  ],
};

export const updateFeaturedPackage = (
  prev: CollectionDataIt,
  ids: Array<string>
) => {
  return prev.collection_detail.featured_package.filter((item) =>
    ids.every((id) => id !== item)
  );
};

export const updatePackageList = (
  prev: CollectionDataIt,
  ids: Array<string>
) => {
  return prev.searched_packages.filter((item) =>
    ids.every((id) => id !== item.uuid_id)
  );
};

export const updateBookingList = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
)  => {
  return prev.bookings.filter((item) =>
    ids.every((id) => id !== item.booking?.booking_uuid)
  );
};

export const deleteAction = (
  ids: Array<string>,
  prev: CollectionDataIt,
  action: BarActionsType
): CollectionDataIt => {
  let newData;

  if (action === "delete-client-list") {
    newData = updateFeaturedPackage(prev, ids);
    return {
      ...prev,
      collection_detail: {
        ...prev.collection_detail,
        featured_package: newData ?? [],
      },
    };
  } else {
    newData = updatePackageList(prev, ids);
    return {
      ...prev,
      searched_packages: newData,
    };
  }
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

export const addAction = (
  ids: Array<string>,
  prev: CollectionDataIt
): CollectionDataIt => {
  const updatedFeaturedPackage = Array.from(
    new Set([...prev.collection_detail.featured_package, ...ids])
  );
  return {
    ...prev,
    collection_detail: {
      ...prev.collection_detail,
      featured_package: updatedFeaturedPackage,
    },
  };
};

export const seePackageDetail = (
  id: string,
  searched_packages: FullPackageData[]
): FullPackageData => {
  return searched_packages.filter((pack) => pack.uuid_id === id)[0];
};
