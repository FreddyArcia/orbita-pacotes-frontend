import {
  GetBookingDetailsResponse,
  GetBookingsState,
} from "@/api/packages/bookings/type";
import PdfGenerator from "../../pdfGenerator";
import { ArchiveAction } from "../components/actions/ArchiveAction";
import { AssociateAction } from "../components/actions/AssociateAction";
import { DeassociateAction } from "../components/actions/DeassociateAction";
import { MoveAction } from "../components/actions/MoveAction";
import { useState } from "react";
import { TextAtom } from "@/components/atoms";
import { CancelReservation } from "../components/actions/CancelReservation";
import { CustomerPayment } from "../components/actions/CustomerPayment";
import { OperatorPayment } from "../components/actions/OperatorPayment";
import useWindowDimensions from "@/hooks/useWindowDimensions";

export const useHeaderActions = ({
  bookingData,
  onCallBack,
}: {
  bookingData?: GetBookingDetailsResponse;
  onCallBack: () => void;
}) => {
  const [anchorMenu, setAnchorMenu] = useState<null | HTMLElement>(null);
  const { width } = useWindowDimensions();
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorMenu(event.currentTarget);
  };
  const closeMenu = () => {
    setAnchorMenu(null);
  };
  const dropdownMenu = [
    width <= 600 && (
      <TextAtom
        style={{
          borderBottom: "1px solid #e4e4e4",
          width: "100%",
          padding: "8px 16px",
        }}
      >
        Estado: {bookingData?.booking.booking_status}
      </TextAtom>
    ),
    <PdfGenerator
      style={{ padding: "8px 16px", width: "100%" }}
      data={bookingData!}
      type="BookingDetailView"
      btnLabel="Exportar"
      variant="outlined-icon"
      color="#171F23"
    />,
    <ArchiveAction
      state={bookingData?.booking.booking_status! as GetBookingsState}
      onCallBack={onCallBack}
      booking_uuid={bookingData?.booking.booking_uuid!}
      color="#171F23"
    />,
    bookingData?.collections?.length! > 0 &&
      !bookingData?.booking.is_external && (
        <MoveAction
          onCallBack={onCallBack}
          booking_uuid={bookingData?.booking.booking_uuid!}
          collection_uuid={bookingData?.collections![0].collection_uuid!}
          color="#171F23"
        />
      ),
    bookingData?.collections?.length! > 0 &&
      !bookingData?.booking.is_external && (
        <DeassociateAction
          onCallBack={onCallBack}
          booking_uuid={bookingData?.booking.booking_uuid!}
          collection_uuid={bookingData?.collections![0].collection_uuid!}
          color="#171F23"
        />
      ),
    bookingData?.collections?.length! === 0 &&
      !bookingData?.booking.is_external && (
        <AssociateAction
          onCallBack={onCallBack}
          booking_uuid={bookingData?.booking.booking_uuid!}
          color="#171F23"
        />
      ),
    width <= 1350 && (
      <CustomerPayment
        onCallBack={onCallBack}
        booking_uuid={bookingData?.booking.booking_uuid!}
        color="#171F23"
      />
    ),
    width <= 1150 && (
      <OperatorPayment
        onCallBack={onCallBack}
        booking_uuid={bookingData?.booking.booking_uuid!}
        color="#171F23"
      />
    ),
    width <= 730 && (
      <CancelReservation
        state={bookingData?.booking.booking_status! as GetBookingsState}
        onCallBack={onCallBack}
        booking_uuid={bookingData?.booking.booking_uuid!}
      />
    ),
  ];
  const menu = [
    width > 600 ? (
      <TextAtom>Estado: {bookingData?.booking.booking_status}</TextAtom>
    ) : null,
    width > 730 ? (
      <CancelReservation
        state={bookingData?.booking.booking_status! as GetBookingsState}
        onCallBack={onCallBack}
        booking_uuid={bookingData?.booking.booking_uuid!}
      />
    ) : null,
    width > 1350 ? (
      <CustomerPayment
        onCallBack={onCallBack}
        booking_uuid={bookingData?.booking.booking_uuid!}
      />
    ) : null,
    width > 1150 ? (
      <OperatorPayment
        onCallBack={onCallBack}
        booking_uuid={bookingData?.booking.booking_uuid!}
      />
    ) : null,
  ];
  return { menu, dropdownMenu, anchorMenu, openMenu, closeMenu, width };
};
