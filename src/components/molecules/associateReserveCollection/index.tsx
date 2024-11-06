import { GridAtom, TableAtom, TitleAtom } from "@/components/atoms";
import { colDefs } from "./data/ColDefs";
import { useEffect, useState } from "react";
import { Actions } from "./components/actions";
import { useCourier } from "@/lib/CourierContext";
import {
  GetBookingDetailsResponse,
  GetBookingsData,
} from "@/api/packages/bookings/type";
import { link_booking_collection } from "@/api/packages/collections";
// import { handleGetBookings } from "@/components/organisms/bookings/lib";
import { useGetBookings } from "@/hooks/apiQueri/useGetBookings";

export interface TableDataProps {
  id: number;
  booking_uuid: string;
}

export type CloseDialogType = "cancel" | "error" | "success" | "save";

export const AssociateReserve = ({
  collection_uuid,
  bookings,
  onCallBack,
}: {
  collection_uuid?: string;
  bookings: Array<GetBookingDetailsResponse> | null;
  onCallBack?: () => void;
}) => {
  const [itemSelected, setItemSelected] = useState<TableDataProps | null>(null);
  const [gridData, setGridData] = useState<GetBookingsData[] | null>(null);
  const { handleGetBookings } = useGetBookings();
  const [loading, setLoading] = useState(false);

  const { courier, setCourier } = useCourier();

  const handleFilter = (gridData: GetBookingsData[]): GetBookingsData[] => {
    console.log(
      "[handleFilter]",
      "\n[gridData]",
      gridData,
      "\n[bookings]",
      bookings
    );
    const dataFiltred = gridData.filter(
      (i) => !bookings?.some((b) => b.booking.booking_uuid === i.booking_uuid)
    );
    return dataFiltred;
  };

  const handleCloseDialog = async (action: CloseDialogType) => {
    if (action === "save") {
      if (collection_uuid && itemSelected) {
        setLoading(true);
        const newData = {
          collection_uuid: collection_uuid,
          booking_uuid: itemSelected.booking_uuid,
        };
        await link_booking_collection({ data: newData })
          .then(() => {
            handleGetBookings(setGridData);
            onCallBack!();

            setTimeout(() => {
              setCourier({
                ...courier,
                isOpen: true,
                duration: 7000,
                type: "snackbar",
                severity: "success",
                message: "Coleção criada com sucesso.",
              });
            }, 200);
            setCourier({
              ...courier,
              isOpen: false,
              type: "dialog",
            });
          })
          .finally(() => setLoading(false));
      }
    } else {
      setCourier({
        ...courier,
        isOpen: false,
        type: "dialog",
      });
    }
  };

  useEffect(() => {
    handleGetBookings(setGridData);
  }, []);

  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      <GridAtom>
        <TitleAtom type="h2">Associar reservas</TitleAtom>
        <p>Selecione reservas para associar a esta coleção.</p>
      </GridAtom>
      <GridAtom>
        <TableAtom
          defaultSelectedRowId={itemSelected?.id}
          rowData={handleFilter(gridData!)}
          mainColDefs={colDefs()}
          tableStyle="list"
          length={5}
          onlyOne
          filter
          onCellClicked={(e: { data: TableDataProps }) => {
            console.log("[TableAtom]", e.data);
            setItemSelected(e.data);
          }}
        />
      </GridAtom>
      <Actions
        loading={loading}
        setLoading={setLoading}
        itemSelected={itemSelected}
        handleCloseDialog={handleCloseDialog}
      />
    </GridAtom>
  );
};
