import { GridAtom } from "@/components/atoms";
import {
  CollectionList,
  CollectionListVariant,
} from "../molecules/collectionList";
import { BarActionsType } from "../molecules/barActions";
import {
  BudgetStatus,
  GetCollectionsDetailsData,
} from "@/api/packages/collections/type";
import { BookingList } from "../molecules/bookingList";

type OnCallBack = {
  action: BarActionsType;
  ids: Array<string>;
  variant?: CollectionListVariant;
};

interface CollectionsSectionProps {
  data: GetCollectionsDetailsData | null;
  onCallBack: ({ ids, action, variant }: OnCallBack) => void;
}

export const CollectionsSection = ({
  data,
  onCallBack,
}: CollectionsSectionProps) => {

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
          variant={"selected-by-clients"}
          onCallBack={(ids, action, variant) =>
            onCallBack({ ids: ids, action: action, variant: variant })
          }
          state={state}
        />
      );
    } else if (state === "reserved") {
      return (
        <BookingList
          collection_uuid={data.collection_uuid}
          bookings={bookings}
          onCallBack={({ ids, action }) => {
            if (action === "reload") {
              onCallBack({
                ids: ids!,
                action: "reload",
              });
            } else {
              onCallBack({
                ids: ids!,
                action: "deactivate-booking",
                variant: null,
              });
            }
          }}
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
        variant={state !== "in-progress" ? "não-selecionado" : "all"}
        onCallBack={(ids, action, variant) =>
          onCallBack({ ids: ids, action: action, variant: variant })
        }
        state={state}
      />
    </GridAtom>
  );
};
