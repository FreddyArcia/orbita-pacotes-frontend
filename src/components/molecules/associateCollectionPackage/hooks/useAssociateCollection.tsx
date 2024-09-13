import { useEffect, useMemo, useState } from "react";
import { useCourier } from "@/lib/CourierContext";
import { ListCollectionsData } from "@/api/packages/collections/type";
import {
  get_collections,
  link_booking_collection,
  move_booking_collection,
} from "@/api/packages/collections";
import { CloseDialogType, CollectionActionType } from "..";

export const useAssociateCollection = (
  action?: CollectionActionType,
  bookingId?: string,
  collectionId?: string,
  onCallBack?: (action: CloseDialogType) => void
) => {
  const [gridData, setGridData] = useState<ListCollectionsData[] | null>(null);
  const [itemSelected, setItemSelected] = useState<ListCollectionsData | null>(
    null
  );
  const { courier, setCourier } = useCourier();

  const dataActualCollection = useMemo(
    () => gridData?.filter((item) => item.collection_uuid === collectionId)[0],
    [gridData]
  );

  const dataToMoveBooking = useMemo(
    () => gridData?.filter((item) => item.collection_uuid !== collectionId),
    [gridData]
  );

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

  const handleAssociate = async (actionDialog: CloseDialogType) => {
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

  const handleMove = async (actionDialog: CloseDialogType) => {
    const response = await move_booking_collection({
      data: {
        old_collection_uuid: collectionId!,
        new_collection_uuid: itemSelected?.collection_uuid!,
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

  const handleGetCollections = async () => {
    await get_collections()
      .then((rep) => setGridData(rep.data as ListCollectionsData[]))
      .catch((error) => console.error(error));
  };

  const handleActions = async (actionDialog: CloseDialogType) => {
    switch (actionDialog) {
      case "save":
        if (action === "associate") {
          await handleAssociate(actionDialog);
        }
        if (action === "move") {
          await handleMove(actionDialog);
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

  useEffect(() => {
    handleGetCollections();
  }, []);

  return {
    dataToMoveBooking,
    dataActualCollection,
    gridData,
    itemSelected,
    setItemSelected,
    handleActions,
    setGridData,
    handleGetCollections,
  };
};
