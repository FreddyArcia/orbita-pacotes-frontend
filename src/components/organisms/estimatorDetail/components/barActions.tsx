import { InputCheckBoxAtom } from "@/components/atoms";
import ColumnAtom from "@/components/atoms/column";
import RowAtom from "@/components/atoms/row";
import { DeleteAction } from "./actions/deleteAction";
import PdfGenerator from "../../pdfGenerator";
import { SendAction } from "./actions/sendAction";
import { FullPackageData } from "@/api/packages/type";
import { useEffect, useMemo, useState } from "react";

export const BarActions = ({
  selectedItems,
  data,
  setSelectedItems,
}: {
  selectedItems: string[];
  data: FullPackageData[];
  setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>;
}) => {
  const nSelectedItems = useMemo(() => selectedItems.length, [selectedItems]);
  const nItems = useMemo(() => data.length, [data]);
  const [allSelected, setAllSelected] = useState(nSelectedItems === nItems);

  useEffect(() => setAllSelected(nSelectedItems === nItems), [nSelectedItems]);

  const handleChangeSelectAllItems = () => {
    if (allSelected) {
      setSelectedItems([]);
      setAllSelected(false);
    } else {
      const newData: Array<string> = data.map((i) => i.uuid_id ?? "");
      setSelectedItems(newData);
      setAllSelected(true);
    }
  };

  return (
    <RowAtom alignItems="center" gap={4} style={{minHeight: 40}}>
      <ColumnAtom style={{ flex: "none", width: "auto" }}>
        <InputCheckBoxAtom
          defaultValue={allSelected ? "selected" : ""}
          onChangeCallback={handleChangeSelectAllItems}
          name="Selecionar todas as opções"
          options={[
            {
              value: "selected",
              option: allSelected
                ? "Anular a seleção"
                : "Selecionar todas as opções",
            },
          ]}
        />
      </ColumnAtom>
      {nSelectedItems !== 0 && (
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <RowAtom alignItems="center" gap={4}>
            <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <SendAction />
            </ColumnAtom>
            <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <PdfGenerator
                data={{}}
                type="BookingDetail"
                variant="outlined-icon"
              />
            </ColumnAtom>
            <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <DeleteAction />
            </ColumnAtom>
          </RowAtom>
        </ColumnAtom>
      )}
    </RowAtom>
  );
};
