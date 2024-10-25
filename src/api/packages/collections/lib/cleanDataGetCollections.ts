import { ListCollectionsData, GetCollectionsData } from "../type";

export const cleanDataGetCollections = (
  arrayA: GetCollectionsData[]
): ListCollectionsData[] => {
  return arrayA.map((item) => ({
    id: item.collection_id!,
    collection_uuid: item.collection_uuid,
    created_at: item.created_at.split(' ')[0],
    refCode: item.reference_code,
    state: item.state,
    holder: `${item.person_data[0]?.name || ""} ${
      item.person_data[0]?.last_name || ""
    }`,
  }));
};
