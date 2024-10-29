import { GetCollectionsDetailsData } from "@/api/packages/collections/type";

const addPackageList = (
  prev: GetCollectionsDetailsData,
  ids: Array<string>
): GetCollectionsDetailsData => {
  const updateSelectedData = prev.availability_requests.map((item) => {
    const someIds = ids.some((i) => i === item.availability_request_uuid);
    if (someIds) {
      const newData = {
        ...item,
        selected: true,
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

export const addAction = (
  ids: Array<string>,
  prev: GetCollectionsDetailsData
): GetCollectionsDetailsData => {
  return addPackageList(prev, ids);
};
