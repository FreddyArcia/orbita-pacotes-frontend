import { FullPackageData } from "@/api/packages/type";
import { GridAtom, TitleAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import SummaryPackage from "@/components/molecules/summaryPackage";
import { navigateTo } from "@/utils";
import { useEffect, useMemo, useState } from "react";
import { useAtom } from "jotai";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
import { ItemsAction } from "./actions/itemListAction";
import { BarActions, BarActionsType } from "./barActions";
import { BudgetStatus } from "./header";

type ActionType = "reserve" | "select" | "detail";

const RenderItem = ({
  itemData,
  onCallBack,
  selectedItems,
}: {
  itemData: FullPackageData;
  selectedItems: string[];
  onCallBack: (uuid_id: string, action: "add" | "remove") => void;
}) => {
  const [, setSearchFormData] = useAtom(searchFormDataStore);
  const [isSelected, setIsSelected] = useState(false);
  const handleActions = (action: ActionType) => {
    switch (action) {
      case "reserve": {
        setSearchFormData(itemData.package_search!);
        navigateTo("/custom-package");
        break;
      }
      case "select": {
        onCallBack(itemData.uuid_id!, isSelected ? "remove" : "add");
        setIsSelected(!isSelected);
        break;
      }
      case "detail": {
        setSearchFormData(itemData.package_search!);
        navigateTo("/custom-package");
        break;
      }
      default: {
        console.log("[handleActions]: Action not mash!");
        break;
      }
    }
  };
  useEffect(
    () => setIsSelected(!!selectedItems.find((i) => i === itemData.uuid_id!)),
    [selectedItems, itemData]
  );
  return (
    <SummaryPackage
      isSelected={isSelected}
      sectionPriceNode={
        <ItemsAction
          data={itemData}
          isSelected={isSelected}
          onCallBack={handleActions}
        />
      }
      data={itemData}
      step={1}
      onCallBack={() => {}}
    />
  );
};
export type CollectionListVariant =
  | "selected-by-clients"
  | "não-selecionado"
  | "all";

export const CollectionList = ({
  data,
  featured_package,
  variant,
  onCallBack,
  state,
}: {
  data?: FullPackageData[];
  featured_package: string[];
  variant: CollectionListVariant;
  state: BudgetStatus;
  onCallBack: (
    ids: Array<string>,
    action: BarActionsType,
    variant: CollectionListVariant
  ) => void;
}) => {
  const [selectedItems, setSelectedItems] = useState<Array<string>>([]);
  const filtredData = useMemo(
    () =>
      data?.filter((item) => {
        if (variant === "selected-by-clients") {
          return featured_package.some((id) => id === item.uuid_id);
        } else if (variant === "não-selecionado") {
          return featured_package.every((id) => id !== item.uuid_id);
        } else {
          return true;
        }
      }),
    [featured_package, variant, data]
  );
  if (!data || !filtredData || filtredData?.length! === 0) {
    if (variant === "selected-by-clients")
      return (
        <GridAtom style={{ width: "100%" }} gap={2}>
          <TitleAtom type="h2">Seleção do cliente</TitleAtom>
          <TextAtom style={{ opacity: 0.7, width: "100%", maxWidth: 560 }}>
            Ainda não destacou nenhum pacote como selecionado pelo cliente. Para
            destacar pacote, vá a “Não selecionados” e selecione os pretendidos.
          </TextAtom>
        </GridAtom>
      );
    return (
      <GridAtom style={{ width: "100%" }}>
        <TextAtom style={{ opacity: 0.7, textAlign: "center", width: "100%" }}>
          Ainda não adicionou pacotes a esta coleção
        </TextAtom>
      </GridAtom>
    );
  }

  const handleItemSelection = (uuid_id: string, action: "add" | "remove") => {
    setSelectedItems((prev: Array<string>) => {
      if (action === "remove") {
        const newData: Array<string> = prev.filter((i) => i !== uuid_id);
        return newData;
      }
      const newData: Array<string> = [...prev, uuid_id];
      return newData;
    });
  };

  return (
    <GridAtom gap={4}>
      {variant === "selected-by-clients" && (
        <TitleAtom type="h2">Seleção do cliente</TitleAtom>
      )}
      {variant === "não-selecionado" && (
        <TitleAtom type="h2">Não selecionados</TitleAtom>
      )}
      <BarActions
        variant={variant}
        state={state}
        data={filtredData}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
        onCallBack={(ids, action) => onCallBack(ids, action, variant)}
      />
      {filtredData.map((itemData: FullPackageData, index) => {
        return (
          <RenderItem
            key={index + 1}
            itemData={itemData}
            selectedItems={selectedItems}
            onCallBack={handleItemSelection}
          />
        );
      })}
    </GridAtom>
  );
};
