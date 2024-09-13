import { FullPackageData } from "@/api/packages/type";
import { ActionsListType, BarActionsType } from "../components";
import {
  GetCollectionsDetailsData,
} from "@/api/packages/collections/type";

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

export const deleteFeaturedPackage = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
): GetCollectionsDetailsData => {
  const mewData = prev.availability_requests.filter(
    (item) => ids.some((i) => i !== item.package_details_uuid) && item
  );
  return {
    ...prev,
    availability_requests: mewData,
  };
};

export const deletePackageList = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
): GetCollectionsDetailsData => {
  const updateSelectedData = prev.availability_requests.map((item) => {
    const someIds = ids.some((i) => i === item.package_details_uuid);
    if (someIds) {
      const newData = {
        ...item,
        availability_requests: {
          ...item.availability_requests,
          selected: false,
        },
      };
      return newData;
    }
    return item;
  });
  return {
    ...prev,
    availability_requests: updateSelectedData,
  };
};

export const addPackageList = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
): GetCollectionsDetailsData => {
  const updateSelectedData = prev.availability_requests.map((item) => {
    const someIds = ids.some((i) => i === item.package_details_uuid);
    if (someIds) {
      const newData = {
        ...item,
        availability_requests: {
          ...item.availability_requests,
          selected: true,
        },
      };
      return newData;
    }
    return item;
  });
  return {
    ...prev,
    availability_requests: updateSelectedData,
  };
};

export const updateBookingList = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
) => {
  return prev.bookings.filter((item) =>
    ids.every((id) => id !== item.booking?.booking_uuid)
  );
};

export const deleteAction = (
  ids: Array<string>,
  prev: GetCollectionsDetailsData,
  action: BarActionsType
): GetCollectionsDetailsData => {
  if (action === "delete-client-list") {
    return deletePackageList(prev, ids);
  } else {
    return deleteFeaturedPackage(prev, ids);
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
  prev: GetCollectionsDetailsData
): GetCollectionsDetailsData => {
  return addPackageList(prev, ids);
};

export const seePackageDetail = (
  id: string,
  searched_packages: FullPackageData[]
): FullPackageData => {
  return searched_packages.filter((pack) => pack.uuid_id === id)[0];
};
