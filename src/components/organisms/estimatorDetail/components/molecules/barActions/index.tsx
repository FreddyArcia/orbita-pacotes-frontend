import { InputCheckBoxAtom } from "@/components/atoms";
import ColumnAtom from "@/components/atoms/column";
import RowAtom from "@/components/atoms/row";
import { useEffect, useMemo, useState } from "react";
import { update_collection_selected_searched_packages } from "@/api/packages/collections";
import { useCourier } from "@/lib/CourierContext";
import { BarActionProps, BarActionsType } from "../../../type";
import { NavBarActions } from "./components/navBarActions";

export const BarActions = ({
  data,
  setSelectedItems,
  onCallBack,
}: BarActionProps) => {
  const { courier, setCourier } = useCourier();
  const { collection_uuid, selectedItems, collectionsData, variant, state } =
    data;
  const nSelectedItems = useMemo(() => selectedItems.length, [selectedItems]);
  const nItems = useMemo(() => collectionsData.length, [collectionsData]);

  const [allSelected, setAllSelected] = useState(nSelectedItems === nItems);

  useEffect(() => setAllSelected(nSelectedItems === nItems), [nSelectedItems]);

  const handleChangeSelectAllItems = () => {
    if (allSelected) {
      setSelectedItems([]);
      setAllSelected(false);
    } else {
      const newData = collectionsData.map(
        (i) => i.availability_request_uuid ?? ""
      );
      setSelectedItems(newData);
      setAllSelected(true);
    }
  };

  const handleSelectedSearched = (
    selected: boolean,
    action: BarActionsType
  ) => {
    const prevData = {
      collection_uuid,
      availability_request_uuids: selectedItems,
      selected: selected,
    };

    update_collection_selected_searched_packages({
      data: prevData,
    })
      .then((response) => {
        if (response) {
          setSelectedItems([]);
          onCallBack(selectedItems, action);
        }
      })
      .finally(() => {
        setCourier({
          ...courier,
          isOpen: false,
          type: "loading",
        });
      });
  };

  return (
    <RowAtom alignItems="center" gap={4} style={{ minHeight: 40 }}>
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
        <NavBarActions
          state={state}
          variant={variant}
          collection_uuid={collection_uuid}
          selectedItems={selectedItems}
          collectionsData={collectionsData}
          handleSelected={handleSelectedSearched}
          setSelectedItems={setSelectedItems}
          onCallBack={onCallBack}
        />
      )}
    </RowAtom>
  );
};
