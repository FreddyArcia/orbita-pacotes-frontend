import { useEffect, useMemo, useState } from "react";
import { useCourier } from "@/lib/CourierContext";
import { ListCollectionsData } from "@/api/packages/collections/type";
import {
  get_collections,
  link_booking_collection,
  create_search_package,
  move_booking_collection,
} from "@/api/packages/collections";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { AssociateCollectionProps, CloseDialogType } from "../type";
import { showSnackbar } from "../libs/showSnackbar";
import { closeDialog } from "../libs/closeDialog";
import { preBookingDataStore } from "@/store/packages/preBooking";

export const useAssociateCollection = ({
  onCallBack,
  action,
  bookingId,
  collectionId,
  requestId,
}: Partial<AssociateCollectionProps>) => {
  const [packData] = useAtom(packDataStore);
  const [preBookingData] = useAtom(preBookingDataStore);
  const [loading, setLoading] = useState<boolean>(false);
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

  const handleSuccess = (actionDialog: CloseDialogType) => {
    const message = `Coleção ${
      action === "create"
        ? "criada"
        : action === "edit"
        ? "editada"
        : "duplicada"
    } com sucesso.`;
    showSnackbar(setCourier, courier, message);
    onCallBack && onCallBack(actionDialog);
    closeDialog(setCourier, courier);
    setLoading(false);
  };

  const handleAssociate = async (actionDialog: CloseDialogType) => {
    if (bookingId) {
      const response = await link_booking_collection({
        data: {
          collection_uuid: itemSelected?.collection_uuid!,
          booking_uuid: bookingId,
        },
      }).finally(() => setLoading(false));

      if (response.data === true) {
        showSnackbar(
          setCourier,
          courier,
          `A reserva foi acrescentada com sucesso à coleção.`
        );
        onCallBack && onCallBack(actionDialog);
        closeDialog(setCourier, courier);
      }
    } else if (requestId) {
      if (preBookingData && preBookingData.prebooking_standard_data) {
        const response = await create_search_package({
          data: {
            collection_uuid: itemSelected?.collection_uuid!,
            selected_data: {
              ...packData,
              package_details:
                preBookingData.prebooking_standard_data.package_details,
              request_uuid: preBookingData.request_uuid,
            },
            request_uuid: preBookingData.request_uuid,
          },
        }).finally(() => setLoading(false));

        if (response.data === true) {
          showSnackbar(
            setCourier,
            courier,
            `A pesquisa foi acrescentada com sucesso à coleção.`
          );
          onCallBack && onCallBack(actionDialog);
          closeDialog(setCourier, courier);
        }
      } else {
        const response = await create_search_package({
          data: {
            collection_uuid: itemSelected?.collection_uuid!,
            selected_data: packData,
            request_uuid: requestId,
          },
        }).finally(() => setLoading(false));

        if (response.data === true) {
          showSnackbar(
            setCourier,
            courier,
            `A pesquisa foi acrescentada com sucesso à coleção.`
          );
          onCallBack && onCallBack(actionDialog);
          closeDialog(setCourier, courier);
        }
      }
    } else {
      onCallBack && onCallBack("error");
      closeDialog(setCourier, courier);
    }
  };

  const handleMove = async (actionDialog: CloseDialogType) => {
    const response = await move_booking_collection({
      data: {
        old_collection_uuid: collectionId!,
        new_collection_uuid: itemSelected?.collection_uuid!,
        booking_uuid: bookingId!,
      },
    }).finally(() => setLoading(false));

    if (response.data === true) {
      showSnackbar(
        setCourier,
        courier,
        `A reserva foi acrescentada com sucesso à coleção.`
      );
      onCallBack && onCallBack(actionDialog);
      closeDialog(setCourier, courier);
    }
  };

  const handleGetCollections = async () => {
    setLoading(true);
    await get_collections()
      .then((rep) => {
        const data = rep.data as ListCollectionsData[];
        const sortData = data.sort((a, b) =>
          b.created_at.localeCompare(a.created_at)
        );
        setGridData(sortData);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  };

  const handleActions = async (actionDialog: CloseDialogType) => {
    setLoading(true);
    switch (actionDialog) {
      case "save":
        if (action === "associate") await handleAssociate(actionDialog);
        if (action === "move") await handleMove(actionDialog);
        break;
      case "success":
        handleSuccess(actionDialog);
        break;
      case "cancel":
        setLoading(false);
        closeDialog(setCourier, courier);
        break;
    }
  };

  useEffect(() => {
    handleGetCollections();
  }, []);

  return {
    loading,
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
