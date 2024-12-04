import {
  ButtonAtom,
  ColumnAtom,
  GridAtom,
  RowAtom,
  TitleAtom,
} from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import { useCourier } from "@/lib/CourierContext";
import { AssociateReserve } from "@/components/molecules/associateReserveCollection";
import AddIcon from "@mui/icons-material/Add";
import { BudgetStatus } from "@/api/packages/collections/type";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { RenderBookingItem } from "./bookingItemList";
// import { SendAction } from "../atoms";
// import PdfGenerator from "@/components/organisms/pdfGenerator";
// import { useMemo } from "react";
// import { FullPackageData } from "@/api/packages/type";

type OnCallBack = {
  action?: "reload";
  ids?: Array<string>;
};

export const BookingList = ({
  bookings,
  collection_uuid,
  onCallBack,
  state,
}: {
  bookings: Array<Partial<GetBookingDetailsResponse>> | null;
  collection_uuid: string;
  state: BudgetStatus;
  onCallBack: ({ action, ids }: OnCallBack) => void;
}) => {
  // const localSelectedData = useMemo(() => {
  //   const selectedData =
  //     !!bookings && !!bookings[0].selected_data
  //       ? bookings.map((i) => i.selected_data as FullPackageData)
  //       : [];
  //   console.log("[NavBarActions]", selectedData);
  //   return selectedData;
  // }, [bookings]);

  const { setCourier } = useCourier();
  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateReserve
          bookings={bookings as Array<GetBookingDetailsResponse>}
          collection_uuid={collection_uuid}
          onCallBack={() => onCallBack({ action: "reload" })}
        />
      ),
    });
  };

  if (!bookings || bookings?.length! === 0) {
    return (
      <GridAtom style={{ width: "100%" }} gap={2}>
        <TitleAtom type="h2">Pacote(s) reservado(s)</TitleAtom>
        {state === "reserved" && (
          <ButtonAtom
            style={{}}
            onClick={handleEstimator}
            variant="outlined"
            adVariant="linkStyle"
            startIcon={<AddIcon />}
          >
            Associar da página de reservas
          </ButtonAtom>
        )}
        <TextAtom style={{ opacity: 0.7, width: "100%", maxWidth: 560 }}>
          Não existe nenhuma reserva no DataSync associada com esta coleção.
          Selecione pacotes desta coleção ou associe pacotes da página de
          reservas.
        </TextAtom>
      </GridAtom>
    );
  }

  const handleItemSelection = (uuid_id: string) => {
    onCallBack({ ids: [uuid_id] });
  };

  return (
    <GridAtom gap={4}>
      {bookings && bookings.length > 0 ? (
        <TitleAtom type="h2">Pacote(s) reservado(s)</TitleAtom>
      ) : (
        <TitleAtom type="h2">Pacote(s) não reservado(s)</TitleAtom>
      )}
      <RowAtom alignItems="center" gap={4} style={{ minHeight: 40 }}>
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <ButtonAtom
            style={{}}
            onClick={handleEstimator}
            variant="outlined"
            adVariant="linkStyle"
            startIcon={<AddIcon />}
          >
            Associar da página de reservas
          </ButtonAtom>
        </ColumnAtom>
        {/* <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <SendAction dataList={localSelectedData} type="PackgeDetails" />
        </ColumnAtom> */}
        {/* <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <PdfGenerator
            dataList={localSelectedData}
            type="PackgeDetails"
            variant="outlined-icon"
          />
        </ColumnAtom> */}
      </RowAtom>
      {bookings.map((itemData: Partial<GetBookingDetailsResponse>, index) => {
        return (
          <RenderBookingItem
            collection_uuid={collection_uuid}
            key={index + 1}
            itemData={itemData}
            onCallBack={handleItemSelection}
          />
        );
      })}
    </GridAtom>
  );
};
