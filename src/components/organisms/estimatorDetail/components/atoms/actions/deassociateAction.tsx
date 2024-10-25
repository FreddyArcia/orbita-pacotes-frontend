import { remove_booking_collection } from "@/api/packages/collections";
import { ButtonAtom } from "@/components/atoms";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { useCourier } from "@/lib/CourierContext";

export const DeassociateAction = ({
  onCallBack,
  bookingId,
  collection_uuid,
}: {
  onCallBack: () => void;
  bookingId: string;
  collection_uuid: string;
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
  const handleDeassociate = async (bookingId: string) => {
    const response = await remove_booking_collection({
      data: {
        collection_uuid: collection_uuid!,
        booking_uuid: bookingId!,
      },
    });

    if (response.data === true) {
      onCallBack();
      showSnackbar(`A reserva foi desassociada com sucesso à coleção.`);
      setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
    }
  };
  const handleRemoveToCollection = (bookingId: string) => {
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
          onCallBack={() => handleDeassociate(bookingId)}
        />
      ),
    });
  };
  const handleOnCallBack = () => {
    handleRemoveToCollection(bookingId);
  };
  return (
    <ButtonAtom
      style={{ width: "100%" }}
      onClick={handleOnCallBack}
      variant="outlined"
      adVariant="linkStyle"
    >
      Desassociar da coleção
    </ButtonAtom>
  );
};
