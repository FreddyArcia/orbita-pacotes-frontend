import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  ColumnAtom,
  ContainerAtom,
  GridAtom,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "../../atoms";

import { FullPackageData } from "@/api/packages/type";
import testColectionPacks from "@/api/testData/testColectionPacks.json";
import { collecctionData, addAction, deleteAction } from "./lib";
import {
  BarActionsType,
  BudgetStatus,
  CollectionList,
  Header,
} from "./components";

export type CollecctionDetailType = {
  state: BudgetStatus;
  featured_package: Array<string>;
};

export interface CollectionDataIt {
  package_list: FullPackageData[];
  collecction_detail: CollecctionDetailType;
}

export const EstimatorDetailOrganism = () => {
  const { uuid } = useParams();

  const CollectionData: CollectionDataIt = useMemo(
    () => ({
      package_list: testColectionPacks,
      collecction_detail: collecctionData as CollecctionDetailType,
    }),
    [testColectionPacks]
  );

  const [OptimistData, setOptimistData] = useState(CollectionData);
  const { package_list, collecction_detail } = OptimistData;

  const handleCollectionData = (ids: Array<string>, action: BarActionsType) => {
    if (action.includes("delete")) {
      setOptimistData((prev) => deleteAction(ids, prev, action));
    } else if (action.includes("add")) {
      setOptimistData((prev) => addAction(ids, prev));
    }
    // Envia la data al back
  };
  const handleCollectionState = (newState: BudgetStatus) => {
    setOptimistData((prev) => ({
      ...prev,
      collecction_detail: { ...prev.collecction_detail, state: newState },
    }));

    // Envia la data al back
  };

  useEffect(() => {
    if (uuid) {
      console.log(
        "[EstimatorDetailOrganism] [uuid] %c%s",
        "color: #00c3ff",
        uuid,
        OptimistData
      );
    }
  }, [uuid, OptimistData]);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <Header
          state={collecction_detail.state}
          onCallBack={handleCollectionState}
        />
        <RowAtom justifyContent="space-between" gap={4}>
          <ColumnAtom gap={1}>
            <TitleAtom type="h2">Nome do Cliente - 23324354 </TitleAtom>
            <TextAtom>cliente@email.com | 912345678</TextAtom>
          </ColumnAtom>
          <ColumnAtom gap={1} alignItems="flex-end">
            <TextAtom>14/09/23</TextAtom>
            <TextAtom>Nome do agente</TextAtom>
          </ColumnAtom>
        </RowAtom>
        {collecction_detail.state !== "in-progress" && (
          <CollectionList
            data={package_list}
            featured_package={collecction_detail.featured_package}
            variant={"selected-by-clients"}
            onCallBack={handleCollectionData}
            state={collecction_detail.state}
          />
        )}
        <CollectionList
          data={package_list}
          featured_package={collecction_detail.featured_package}
          variant={
            collecction_detail.state !== "in-progress"
              ? "não-selecionado"
              : "all"
          }
          onCallBack={handleCollectionData}
          state={collecction_detail.state}
        />
      </GridAtom>
    </ContainerAtom>
  );
};

export default EstimatorDetailOrganism;
