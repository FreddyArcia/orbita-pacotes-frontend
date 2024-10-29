import { GetCollectionsDetailsData } from "@/api/packages/collections/type";
import { ColumnAtom, RowAtom, TextAtom, TitleAtom } from "@/components/atoms";
import { uxDateFormat } from "@/utils";

export const ClientData = ({
  collectionData,
}: {
  collectionData: Partial<GetCollectionsDetailsData> | null;
}) => {
  if (!collectionData) return;

  const { person_data, created_at, reference_code, user_id } = collectionData;

  if (!person_data) return;
  return (
    <RowAtom justifyContent="space-between" gap={4}>
      <ColumnAtom gap={1}>
        <TitleAtom type="h2">
          {person_data[0].name} {person_data[0].last_name} - {reference_code}
        </TitleAtom>
        <TextAtom>
          {person_data[0].email} | {person_data[0].phone}
        </TextAtom>
      </ColumnAtom>
      <ColumnAtom gap={1} alignItems="flex-end">
        <TextAtom>{uxDateFormat(created_at!, true)}</TextAtom>
        <TextAtom>{user_id}</TextAtom>
      </ColumnAtom>
    </RowAtom>
  );
};
