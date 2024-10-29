import { ListDigitizersData, GetDigitizersData } from "../type";

export const cleanDataGetDigitizers = (
  arrayA: GetDigitizersData[]
): ListDigitizersData[] => {
  const result = arrayA.map((item) => {
    const name = Array.from(
      new Set(
        item.storage_objects.map((i) => i.name.split("/").pop()?.split(".")[0])
      )
    ).join(", ");
    const format = Array.from(
      new Set(
        item.storage_objects.map((i) => i.name.split("/").pop()?.split(".")[1])
      )
    ).join(", ");
    return {
      id: item.collection_id!,
      collection_uuid: item.collection_uuid,
      created_at: item.created_at.split(" ")[0],
      digitizer_uuid: item.digitizer_uuid,
      quantity: item.storage_objects.length,
      state: item.state,
      format: format,
      name: name,
      storage_uuid: item.storage_objects.map(i=>i.uuid),
      bucket_name: item.storage_objects.map(i=>i.bucket)
    };
  });
  return result;
};
