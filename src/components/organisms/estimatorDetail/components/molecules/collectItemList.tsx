import { FullPackageData } from "@/api/packages/type";
import SummaryPackage from "@/components/molecules/summaryPackage";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { ItemsAction } from "../atoms";
import { useSearchPackage } from "@/hooks/apiQueri/useSearchPackage";

type ActionType = "reserve" | "select" | "detail";

export const RenderItem = ({
  itemData,
  onCallBack,
  selectedItems,
  uuid_id,
  collection_uuid,
  provider,
}: {
  itemData: FullPackageData;
  selectedItems: string[];
  onCallBack: (uuid_id: string, action: "add" | "remove" | "see") => void;
  uuid_id: string;
  collection_uuid: string;
  provider?: string;
}) => {
  const [, setSearchFormData] = useAtom(searchFormDataStore);
  const [isSelected, setIsSelected] = useState(false);
  const { handleSearchPackage } = useSearchPackage();
  const handleActions = (action: ActionType) => {
    switch (action) {
      case "reserve": {
        setSearchFormData(itemData.package_search!);
        handleSearchPackage({
          data: itemData.package_search?.availability_request!,
          collection_uuid,
        });
        break;
      }
      case "select": {
        onCallBack(uuid_id, isSelected ? "remove" : "add");
        setIsSelected(!isSelected);
        break;
      }
      case "detail": {
        onCallBack(uuid_id, "see");
        break;
      }
      default: {
        console.info("[handleActions]: Action not mash!");
        break;
      }
    }
  };
  useEffect(
    () => setIsSelected(!!selectedItems.find((i) => i === uuid_id)),
    [selectedItems, itemData]
  );

  return (
    <SummaryPackage
      provider={provider}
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
