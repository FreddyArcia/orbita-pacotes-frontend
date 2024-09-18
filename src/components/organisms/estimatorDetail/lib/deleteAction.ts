import { GetCollectionsDetailsData } from "@/api/packages/collections/type";
import { BarActionsType } from "../type";

const deleteFeaturedPackage = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
): GetCollectionsDetailsData => {
  const mewData = prev.availability_requests.filter(
    (item) => ids.some((i) => i !== item.availability_request_uuid) && item
  );
  return {
    ...prev,
    availability_requests: mewData,
  };
};

const deletePackageList = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
): GetCollectionsDetailsData => {
  const updateSelectedData = prev.availability_requests.map((item) => {
    const someIds = ids.some((i) => i === item.availability_request_uuid);
    if (someIds) {
      const newData = {
        ...item,
        selected: false,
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
