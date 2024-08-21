import { FullPackageData } from "@/api/packages/type";
import { GridAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import SummaryPackage from "@/components/molecules/summaryPackage";
import { navigateTo } from "@/utils";
import { useEffect, useState } from "react";
import { useAtom } from "jotai";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
import { ItemsAction } from "./actions/itemListAction";
import { BarActions } from "./barActions";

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
    [selectedItems]
  );
  return (
    <SummaryPackage
      isSelected={isSelected}
      sectionPriceNode={
        <ItemsAction data={itemData} isSelected={isSelected} onCallBack={handleActions} />
      }
      data={itemData}
      step={1}
      onCallBack={() => {}}
    />
  );
};

export const CollectionList = ({
  data,
  notDataNode,
}: {
  data?: FullPackageData[];
  notDataNode?: React.ReactNode;
}) => {
  const [selectedItems, setSelectedItems] = useState<Array<string>>([]);
  if (!data) {
    return (
      <GridAtom style={{ width: "100%" }}>
        {notDataNode ?? (
          <TextAtom
            style={{ opacity: 0.7, textAlign: "center", width: "100%" }}
          >
            Ainda não adicionou pacotes a esta coleção
          </TextAtom>
        )}
      </GridAtom>
    );
  }

  const handleItemSelection = (uuid_id: string, action: "add" | "remove") => {
    console.log(uuid_id, action);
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
      <BarActions
        data={data}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
      />
      {data.map((itemData: FullPackageData, index) => {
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
