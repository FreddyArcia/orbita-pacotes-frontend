import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import { useCourier } from "@/lib/CourierContext";
import { AssociateReserve } from "@/components/molecules/associateReserveCollection";
import AddIcon from "@mui/icons-material/Add";
import { BudgetStatus } from "@/api/packages/collections/type";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { RenderBookingItem } from "./bookingItemList";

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
  bookings?: Array<Partial<GetBookingDetailsResponse>> | null;
  collection_uuid: string;
  state: BudgetStatus;
  onCallBack: ({ action, ids }: OnCallBack) => void;
}) => {
  const { setCourier } = useCourier();
  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateReserve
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
      {/* <BarActions
        selectedItems={selectedItems}
        variant={variant}
        state={state}
        data={filtredData}
        setSelectedItems={setSelectedItems}
        onCallBack={(ids, action) => onCallBack(ids, action, variant)}
      /> */}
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
