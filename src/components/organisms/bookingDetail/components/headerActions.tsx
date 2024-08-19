import {
  ButtonAtom,
  GridAtom,
  IconGoBack,
  SelectAtom,
  TitleAtom,
} from "@/components/atoms";
import PdfGenerator from "../../pdfGenerator";
import { stateOptions } from "../../bookings/lib";
import { useCourier } from "@/lib/CourierContext";
import { DialogCancelBooking } from "./dialogCancelBooking";
// import { FilesList } from "./filesList";
import { useMemo, useState } from "react";
import { CancelDetail } from "./cancelDetail";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";

export const HeaderActions = ({
  bookingData,
}: {
  bookingData?: GetBookingDetailsResponse;
}) => {
  const { setCourier } = useCourier();
  const [loading, setLoading] = useState(false);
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

  const handleStateSelect = (value: string) => {
    if (value === "canceled") {
      setLoading(true);
      handleCancelBooking();
    } else {
      setActualState(value);
    }
  };

  return (
    <GridAtom gap={8}>
      <GridAtom gap={2}>
        <TitleAtom startIcon={<IconGoBack url="/bookings" />} type="h1">
          Detalhes de Pacote
        </TitleAtom>

        <GridAtom gap={3}>
          <GridAtom direction="row" gap={2}>
            <PdfGenerator
              data={bookingData!}
              type="BookingDetail"
              btnLabel="Download de Detalhes de Reserva"
            />
            <ButtonAtom
              disabled
              onClick={handleCancelBooking}
              adVariant="linkStyle"
              style={{ color: "#D82F39", opacity: 0.3 }}
            >
              Cancelar Reserva
            </ButtonAtom>
          </GridAtom>
        </GridAtom>

        <GridAtom
          direction="row"
          gap={2}
          style={{
            pointerEvents: "none",
            opacity: 0.3,
            filter: "grayscale(1)",
          }}
        >
          <TitleAtom type="h2">
            Estado:{" "}
            {loading ? (
              "Loading..."
            ) : (
              <strong>
                <SelectAtom
                  onChangeCallback={(value) => {
                    handleStateSelect(value as string);
                  }}
                  options={stateOptions}
                  defaultValue={defautValueState}
                  variant="linkStyle"
                />
              </strong>
            )}
          </TitleAtom>
        </GridAtom>
      </GridAtom>

      {/* <FilesList /> */}

      {defautValueState === "canceled" && <CancelDetail />}
    </GridAtom>
  );
};
