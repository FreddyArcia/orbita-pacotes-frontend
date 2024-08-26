import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ContainerAtom, GridAtom } from "../../atoms";
import { FullPackageData } from "@/api/packages/type";
import testColectionPacks from "@/api/testData/testColectionPacks.json";
import { collecctionData, addAction, deleteAction } from "./lib";
import {
  BarActionsType,
  BudgetStatus,
  Header,
  HeaderVariant,
} from "./components";
import { ClientData } from "./components/clientData";
import { CollectionsSection } from "./components/collectionsSection";
import { NotesSection } from "./components/notesSection";

export type CollecctionDetailType = {
  state: BudgetStatus;
  featured_package: Array<string>;
};

export interface CollectionDataIt {
  searched_packages: FullPackageData[];
  collection_detail: CollecctionDetailType;
}
export const EstimatorDetailOrganism = () => {
  const { uuid } = useParams();
  const [switchView, setSwitchView] = useState<HeaderVariant>("collection");

  const CollectionData: CollectionDataIt = useMemo(
    () => ({
      searched_packages: testColectionPacks, // searched_Packages
      collection_detail: collecctionData as CollecctionDetailType,
    }),
    [testColectionPacks]
  );

  const [optimistData, setOptimistData] = useState(CollectionData);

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
      collection_detail: { ...prev.collection_detail, state: newState },
    }));

    // Envia la data al back
  };

  useEffect(() => {
    if (uuid) {
      console.log(
        "[EstimatorDetailOrganism] [uuid] %c%s",
        "color: #00c3ff",
        uuid,
        optimistData
      );
    }
  }, [uuid, optimistData]);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <Header
          variant={switchView}
          setVariant={setSwitchView}
          state={optimistData.collection_detail.state}
          onCallBack={handleCollectionState}
        />
        <ClientData />
        {switchView === "collection" && (
          <CollectionsSection
            data={optimistData}
            onCallBack={handleCollectionData}
          />
        )}
        {switchView === "notes" && <NotesSection />}
      </GridAtom>
    </ContainerAtom>
  );
};

export default EstimatorDetailOrganism;
