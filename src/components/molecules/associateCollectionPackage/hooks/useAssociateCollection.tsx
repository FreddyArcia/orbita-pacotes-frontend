import { useEffect, useState } from "react";
import { useCourier } from "@/lib/CourierContext";
import {
  GetCollectionsData,
  ListCollectionsData,
} from "@/api/packages/collections/type";
import {
  get_collections,
  link_booking_collection,
} from "@/api/packages/collections";
import { CloseDialogType, CollectionActionType } from "..";

export const useAssociateCollection = (
  bookingId?: string,
  _data?: Partial<GetCollectionsData>,
  action?: CollectionActionType,
  onCallBack?: (action: CloseDialogType) => void
) => {
  const [gridData, setGridData] = useState<ListCollectionsData[] | null>(null);
  const [itemSelected, setItemSelected] = useState<ListCollectionsData | null>(
    null
  );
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

  const handleSuccess = (actionDialog: CloseDialogType) => {
    const message = `Coleção ${
      action === "create"
        ? "criada"
        : action === "edit"
        ? "editada"
        : "duplicada"
    } com sucesso.`;
    showSnackbar(message);
    onCallBack && onCallBack(actionDialog);
    closeDialog();
  };

  const handleSaveAssociate = async (actionDialog: CloseDialogType) => {
    const response = await link_booking_collection({
      data: {
        collection_uuid: itemSelected?.collection_uuid!,
        booking_uuid: bookingId!,
      },
    });

    if (response.data === true) {
      showSnackbar(`A reserva foi acrescentada com sucesso à coleção.`);
      onCallBack && onCallBack(actionDialog);
      closeDialog();
    }
  };

  const closeDialog = () => {
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
    });
  };

  const handleActions = async (actionDialog: CloseDialogType) => {
    switch (actionDialog) {
      case "save":
        if (action === "associate") {
          await handleSaveAssociate(actionDialog);
        }
        break;
      case "success":
        handleSuccess(actionDialog);
        break;
      case "cancel":
        closeDialog();
        break;
    }
  };

  const handleGetCollections = () => {
    get_collections()
      .then((rep) => setGridData(rep.data as ListCollectionsData[]))
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    handleGetCollections();
  }, []);

  return {
    gridData,
    itemSelected,
    setItemSelected,
    handleActions,
    setGridData,
  };
};
