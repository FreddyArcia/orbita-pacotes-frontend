import {
  ButtonAtom,
  CardAtom,
  ColumnAtom,
  IconGoBack,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import PdfGenerator from "../../pdfGenerator";
import { useCourier } from "@/lib/CourierContext";
import { DialogCancelBooking } from "./dialogCancelBooking";
// import { FilesList } from "./filesList";
import { useMemo, useState } from "react";
import { CancelDetail } from "./cancelDetail";
import {
  GetBookingDetailsResponse,
  GetBookingsState,
} from "@/api/packages/bookings/type";

import DoNotDisturbAltOutlinedIcon from "@mui/icons-material/DoNotDisturbAltOutlined";
import { AssociateAction } from "./actions/AssociateAction";
import { DeassociateAction } from "./actions/DeassociateAction";
import { MoveAction } from "./actions/MoveAction";
import { ArchiveAction } from "./actions/ArchiveAction";

export const HeaderActions = ({
  bookingData,
  onCallBack,
}: {
  bookingData?: GetBookingDetailsResponse;
  onCallBack: () => void;
}) => {
  const { setCourier } = useCourier();
  const [_loading, setLoading] = useState(false);
  const [actualState, setActualState] = useState("active");
  const defautValueState = useMemo(() => actualState, [actualState]);

  const handleCancelBooking = () => {
    setLoading(true);
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <DialogCancelBooking
          setActualState={setActualState}
          setLoading={setLoading}
        />
      ),
    });
  };

  return (
    <CardAtom>
      <RowAtom className="HeaderMlBooking">
        <ColumnAtom style={{ flex: "none", width: "auto", minWidth: 240 }}>
          <TitleAtom startIcon={<IconGoBack url="/bookings" />} type="h1">
            Detalhes de Pacote
          </TitleAtom>
        </ColumnAtom>
        <ColumnAtom flex={1} style={{ minWidth: 240 }}>
          <RowAtom className="HeaderRenderActionsBox">
            <ColumnAtom
              style={{
                flex: "none",
                width: "auto",
              }}
              p={1}
            >
              <TextAtom>Estado: {bookingData?.booking.booking_status}</TextAtom>
            </ColumnAtom>

            <ColumnAtom
              style={{
                flex: "none",
                width: "auto",
              }}
            >
              <PdfGenerator
                data={bookingData!}
                type="BookingDetailView"
                btnLabel="Exportar"
                variant="outlined-icon"
              />
            </ColumnAtom>
            <ColumnAtom
              style={{
                flex: "none",
                width: "auto",
              }}
            >
              <ButtonAtom
                onClick={handleCancelBooking}
                startIcon={
                  <DoNotDisturbAltOutlinedIcon
                    style={{ color: "var(--mainBtnColor)" }}
                  />
                }
                disabled={true}
                adVariant="linkStyle"
                color="warning"
                style={{ textDecoration: "none", fontWeight: 400 }}
              >
                Cancelar reserva
              </ButtonAtom>
            </ColumnAtom>
            <ArchiveAction
              state={bookingData?.booking.booking_status! as GetBookingsState}
              onCallBack={onCallBack}
              booking_uuid={bookingData?.booking.booking_uuid!}
            />
            {bookingData?.collections?.length! > 0 ? (
              <>
                <ColumnAtom
                  style={{
                    flex: "none",
                    width: "auto",
                  }}
                >
                  <MoveAction
                    onCallBack={onCallBack}
                    booking_uuid={bookingData?.booking.booking_uuid!}
                    collection_uuid={
                      bookingData?.collections![0].collection_uuid!
                    }
                  />
                </ColumnAtom>
                <ColumnAtom
                  style={{
                    flex: "none",
                    width: "auto",
                  }}
                >
                  <DeassociateAction
                    onCallBack={onCallBack}
                    booking_uuid={bookingData?.booking.booking_uuid!}
                    collection_uuid={
                      bookingData?.collections![0].collection_uuid!
                    }
                  />
                </ColumnAtom>
              </>
            ) : (
              <ColumnAtom
                style={{
                  flex: "none",
                  width: "auto",
                }}
              >
                <AssociateAction
                  onCallBack={onCallBack}
                  booking_uuid={bookingData?.booking.booking_uuid!}
                />
              </ColumnAtom>
            )}
          </RowAtom>
        </ColumnAtom>

        {/* <FilesList /> */}

        {defautValueState === "canceled" && <CancelDetail />}
      </RowAtom>
    </CardAtom>
  );
};
