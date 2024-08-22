import { CollectionDataIt } from "..";
import { BarActionsType } from "../components";

export const stateOptions = [
  { option: "Em progresso", value: "in-progress" },
  { option: "Enviado", value: "sent" },
  { option: "Pendente", value: "pending" },
  { option: "Reservado", value: "reserved" },
];

export const collecctionData = {
  state: "in-progress", // "in-progress" | "sent" | "pending" | "reserved"
  featured_package: [], // "q34t-5e6uy-j678j-34t-strhs4-tryg2"
};

export const updateFeaturedPackage = (
  prev: CollectionDataIt,
  ids: Array<string>
) => {
  return prev.collecction_detail.featured_package.filter((item) =>
    ids.every((id) => id !== item)
  );
};

export const updatePackageList = (
  prev: CollectionDataIt,
  ids: Array<string>
) => {
  return prev.package_list.filter((item) =>
    ids.every((id) => id !== item.uuid_id)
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
      collecction_detail: {
        ...prev.collecction_detail,
        featured_package: newData ?? [],
      },
    };
  } else {
    newData = updatePackageList(prev, ids);
    return {
      ...prev,
      package_list: newData,
    };
  }
};

export const addAction = (
  ids: Array<string>,
  prev: CollectionDataIt
): CollectionDataIt => {
  const updatedFeaturedPackage = Array.from(
    new Set([...prev.collecction_detail.featured_package, ...ids])
  );
  return {
    ...prev,
    collecction_detail: {
      ...prev.collecction_detail,
      featured_package: updatedFeaturedPackage,
    },
  };
};
