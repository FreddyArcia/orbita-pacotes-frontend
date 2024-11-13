import SummaryPackage from "@/components/molecules/summaryPackage";
import { navigateTo } from "@/utils";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { ItemsBookingAction } from "../atoms/actions/itemListBookingAction";

type ActionType = "see-reserve" | "deactivate";

export const RenderBookingItem = ({
  itemData,
  onCallBack,
  collection_uuid,
}: {
  itemData: Partial<GetBookingDetailsResponse>;
  onCallBack: (uuid_id: string) => void;
  collection_uuid: string;
}) => {
  const { booking, selected_data } = itemData;
  const handleActions = (action: ActionType) => {
    switch (action) {
      case "see-reserve": {
        navigateTo("/booking/detail/" + booking?.booking_uuid);
        break;
      }
      case "deactivate": {
        onCallBack(booking?.booking_uuid!);
        break;
      }
      default: {
        console.info("[handleActions]: Action not mash!");
        break;
      }
    }
  };

  return (
    <SummaryPackage
      isSelected={false}
      sectionPriceNode={
        <ItemsBookingAction
          bookingId={booking?.booking_uuid!}
          collection_uuid={collection_uuid}
          bookingStatus={booking?.booking_status!}
          data={selected_data!}
          onCallBack={handleActions}
        />
      }
      data={selected_data!}
      step={1}
      onCallBack={() => {}}
    />
  );
};
