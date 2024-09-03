import { FullPackageData } from "@/api/packages/type";
import SummaryPackage from "@/components/molecules/summaryPackage";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
import { navigateTo } from "@/utils";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { ItemsAction } from "../atoms";

type ActionType = "reserve" | "select" | "detail";

export const RenderItem = ({
    itemData,
    onCallBack,
    selectedItems,
  }: {
    itemData: FullPackageData;
    selectedItems: string[];
    onCallBack: (uuid_id: string, action: "add" | "remove" | "see") => void;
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
          onCallBack(itemData.uuid_id!, "see");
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