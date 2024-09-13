import { GridAtom } from "@/components/atoms";
import { CollectionList } from "../molecules/collectionList";
import { CollectionDataIt } from "../..";
import { BarActionsType } from "../molecules/barActions";
import {
  BudgetStatus,
  GetCollectionsDetailsData,
} from "@/api/packages/collections/type";
import { BookingList } from "../molecules/bookingList";

interface CollectionsSectionProps {
  data: GetCollectionsDetailsData | null;
  dataOld: CollectionDataIt;
  onCallBack: (ids: Array<string>, action: BarActionsType) => void;
}

export const CollectionsSection = ({
  data,
  dataOld,
  onCallBack,
}: CollectionsSectionProps) => {
  const { collection_detail } = dataOld;

  if (!data) {
    return;
  }

  const { state, availability_requests, bookings } = data;

  const renderSelectedByClients = (state: BudgetStatus) => {
    if (state === "sent" || state === "pending") {
      return (
        <CollectionList
          collection_uuid={data.collection_uuid}
          data={availability_requests}
          featured_package={collection_detail.featured_package}
          variant={"selected-by-clients"}
          onCallBack={onCallBack}
          state={state}
        />
      );
    } else if (state === "reserved") {
      return (
        <BookingList
          collection_uuid={data.collection_uuid}
          bookings={bookings}
          onCallBack={(ids) => onCallBack(ids, "deactivate-booking")}
          state={state}
        />
      );
    }
    return;
  };

  return (
    <GridAtom gap={8}>
      {state !== "in-progress" && renderSelectedByClients(state)}
      <CollectionList
        collection_uuid={data.collection_uuid}
        data={availability_requests}
        featured_package={collection_detail.featured_package}
        variant={state !== "in-progress" ? "não-selecionado" : "all"}
        onCallBack={onCallBack}
        state={state}
      />
    </GridAtom>
  );
};
