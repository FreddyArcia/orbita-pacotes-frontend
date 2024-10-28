import { arquive_booking } from "@/api/packages/bookings";
import { GetBookingsState } from "@/api/packages/bookings/type";
import { remove_booking_collection } from "@/api/packages/collections";
import { TitleAtom } from "@/components/atoms";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";

export type ActionType =
  | "add"
  | "move"
  | "deassociate"
  | "archive"
  | "dearchive"
  | "cancel-booking";

export const useActionMenuTable = ({
  booking_uuid,
  setAnchorEl,
  onCallBack,
}: {
  booking_uuid: string;
  setAnchorEl?: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
  onCallBack: (action: ActionType, booking_uuid: string) => void;
}) => {
  const { courier, setCourier } = useCourier();

  const showSnackbar = (message: string) => {
    setTimeout(() => {
      setCourier({
        ...courier,
        isOpen: true,
        duration: 3000,
        type: "snackbar",
        severity: "success",
        message,
      });
    }, 100);
  };

  const onArquiveBooking = async (state: GetBookingsState) => {
    await arquive_booking({
      booking_uuid: booking_uuid,
      archive: state !== "arquived",
    }).then((responce) => {
      if (responce) {
        showSnackbar(`A reserva foi desassociada com sucesso à coleção.`);
        setCourier({
          isOpen: false,
          type: "dialog",
          contentNode: undefined,
        });
        onCallBack(
          state !== "arquived" ? "archive" : "dearchive",
          booking_uuid
        );
      }
    });
  };

  const handleArchive = (state: GetBookingsState) => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <DialogTemplate
          title={`Pretende ${
            state !== "arquived" ? "arquivar" : "desarquivar"
          } esta reservas?`}
          description={""}
          textBtn={state !== "arquived" ? "Arquivar" : "Desarquivar"}
          onCancelBack={() =>
            setCourier({
              isOpen: false,
              type: "dialog",
              contentNode: undefined,
            })
          }
          onCallBack={() => onArquiveBooking(state)}
        />
      ),
    });
  };

  const handleAddToCollection = (booking_uuid: string) => {
    if (setAnchorEl) {
      setAnchorEl!(null);
    }
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          action="associate"
          bookingId={booking_uuid}
          onCallBack={() => onCallBack("add", booking_uuid!)}
        />
      ),
    });
  };

  const handleMove = async (booking_uuid: string, collection_uuid: string) => {
    if (setAnchorEl) {
      setAnchorEl!(null);
    }

    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          action="move"
          bookingId={booking_uuid}
          collectionId={collection_uuid}
          onCallBack={() => onCallBack("move", booking_uuid)}
        />
      ),
    });
  };

  const onRemoveBookingCollection = async (
    booking_uuid: string,
    collection_uuid: string
  ) => {
    const response = await remove_booking_collection({
      data: {
        collection_uuid: collection_uuid,
        booking_uuid: booking_uuid!,
      },
    });

    if (response.data === true) {
      showSnackbar(`A reserva foi desassociada com sucesso à coleção.`);
      setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
      onCallBack("deassociate", booking_uuid!);
    }
  };

  const handleRemoveToCollection = (
    booking_uuid: string,
    collection_uuid: string
  ) => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <DialogTemplate
          title="Pretende desassociar esta ação?"
          description="Ao desassociá-la, poderá voltar a associá-la a outra coleção."
          textBtn="Deassociar"
          actionBtnColor="warning"
          onCancelBack={() =>
            setCourier({
              isOpen: false,
              type: "dialog",
              contentNode: undefined,
            })
          }
          onCallBack={() =>
            onRemoveBookingCollection(booking_uuid, collection_uuid)
          }
        />
      ),
    });
  };

  const onCancelBooking = async (booking_uuid: string) => {
    // const response = await remove_booking_collection({
    //   data: {
    //     booking_uuid: booking_uuid!,
    //   },
    // });
    const response = { data: true, booking_uuid };
    if (response.data === true) {
      showSnackbar(`A reserva foi desassociada com sucesso à coleção.`);
      setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
      onCallBack("cancel-booking", booking_uuid!);
    }
  };

  const handleCancelBooking = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <DialogTemplate
          title="Deseja cancelar esta reserva?"
          nodeDescription={
            <>
              <TitleAtom
                type="h2"
                style={{ marginBottom: 0, marginTop: 8, fontWeight: 400 }}
              >
                O cancelamento desta reserva tem uma taxa associada de 1000.00€
              </TitleAtom>
              <TitleAtom type="span" style={{ margin: 0 }}>
                Esta ação será permanente.
              </TitleAtom>
            </>
          }
          textBtn="Cancelar Reserva"
          actionBtnColor="warning"
          onCancelBack={() =>
            setCourier({
              isOpen: false,
              type: "dialog",
              contentNode: undefined,
            })
          }
          onCallBack={() => onCancelBooking(booking_uuid)}
        />
      ),
    });
  };

  return {
    handleArchive,
    handleAddToCollection,
    handleMove,
    handleRemoveToCollection,
    handleCancelBooking,
  };
};
