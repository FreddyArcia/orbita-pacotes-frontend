import { GridAtom, TableAtom, TitleAtom } from "@/components/atoms";
import { colDefs } from "./data/ColDefs";
import { useEffect, useState } from "react";
import { Actions } from "./components/actions";
import { useCourier } from "@/lib/CourierContext";
import { get_bookings } from "@/api/packages/bookings";
import { GetBookingsData } from "@/api/packages/bookings/type";

export interface TableDataProps {
  id?: number;
  name?: string;
  customer?: string;
  date_created?: string;
  stage?: string;
}

export type CloseDialogType = "cancel" | "error" | "success" | "save";

export const AssociateReserve = () => {
  const [itemSelected, setItemSelected] = useState<TableDataProps | null>(null);
  const [gridData, setGridData] = useState<GetBookingsData[]>([]);
  const { courier, setCourier } = useCourier();

  const handleCloseDialog = (action: CloseDialogType) => {
    if (action === "success") {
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
    }
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
    });
  };

  useEffect(() => {
    get_bookings().then((response) => {
      if (response.status_code === 422) {
        console.error("[error] [get_bookings]", response);
        setGridData([]);
        setCourier({
          severity: "error",
          type: "snackbar",
          isOpen: true,
          duration: 9000,
          title: "Nenhum dado",
          message:
            "Não existem dados disponíveis neste momento, tente novamente mais tarde!",
        });
      } else if (response.errorData) {
        console.error("[error] [get_bookings]", response);
        setGridData([]);
        setCourier({
          severity: "error",
          type: "snackbar",
          isOpen: true,
          duration: 9000,
          title: response.errorData.name,
          message: response.errorData.body,
        });
      } else {
        setGridData(response.data as GetBookingsData[]);
      }
    });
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
            console.log("[EstimatorContent TableAtom]", e.data);
            setItemSelected(e.data);
          }}
        />
      </GridAtom>
      <Actions
        itemSelected={itemSelected}
        handleCloseDialog={handleCloseDialog}
      />
    </GridAtom>
  );
};
