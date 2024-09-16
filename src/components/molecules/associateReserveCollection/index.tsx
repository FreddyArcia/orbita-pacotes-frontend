import { GridAtom, TableAtom, TitleAtom } from "@/components/atoms";
import { colDefs } from "./data/ColDefs";
import { useEffect, useState } from "react";
import { Actions } from "./components/actions";
import { useCourier } from "@/lib/CourierContext";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { link_booking_collection } from "@/api/packages/collections";
import { handleGetBookings } from "@/components/organisms/bookings/lib";

export interface TableDataProps {
  booking_uuid: string;
}

export type CloseDialogType = "cancel" | "error" | "success" | "save";

export const AssociateReserve = ({
  collection_uuid,
  onCallBack,
}: {
  collection_uuid?: string;
  onCallBack?: () => void;
}) => {
  const [itemSelected, setItemSelected] = useState<TableDataProps | null>(null);
  const [gridData, setGridData] = useState<GetBookingsData[]>([]);
  const [loading, setLoading] = useState(false);

  const { courier, setCourier } = useCourier();

  const handleCloseDialog = async (action: CloseDialogType) => {
    if (action === "save") {
      if (collection_uuid && itemSelected) {
        const newData = {
          collection_uuid: collection_uuid,
          booking_uuid: itemSelected.booking_uuid,
        };
        await link_booking_collection({ data: newData }).then(() => {
          handleGetBookings(setCourier, setGridData);
        });
        onCallBack!();

        setTimeout(() => {
          setCourier({
            ...courier,
            isOpen: true,
            duration: 3000,
            type: "snackbar",
            severity: "success",
            message: "Coleção criada com sucesso.",
          });
        }, 100);
        setCourier({
          ...courier,
          isOpen: false,
          type: "dialog",
        });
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
    handleGetBookings(setCourier, setGridData);
  }, []);

  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      <GridAtom>
        <TitleAtom type="h2">Associar reservas</TitleAtom>
        <p>Selecione reservas para associar a esta coleção.</p>
      </GridAtom>
      <GridAtom>
        <TableAtom
          rowData={gridData}
          mainColDefs={colDefs()}
          tableStyle="list"
          length={5}
          filter
          onCellClicked={(e: { data: TableDataProps }) => {
            console.log("[EstimatorContent TableAtom]", e.data.booking_uuid);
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
