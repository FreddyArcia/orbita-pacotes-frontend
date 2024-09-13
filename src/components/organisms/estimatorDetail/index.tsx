import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { ContainerAtom, GridAtom } from "../../atoms";
import { FullPackageData } from "@/api/packages/type";
import testColectionPacks from "@/api/testData/testColectionPacks.json";
import {
  collecctionData,
  addAction,
  deleteAction,
  seePackageDetail,
  deactivateAction,
} from "./lib";
import {
  ActionsType,
  BarActionsType,
  Header,
  HeaderVariant,
} from "./components";
import { ClientData } from "./components/atoms/clientData";
import { CollectionsSection } from "./components/views/collectionsSection";
import { NotesSection } from "./components/views/notesSection";
import { PackageDetailsSection } from "./components/views/packageDetailsSection";
import { scrollToTop } from "@/utils";
import {
  BudgetStatus,
  GetCollectionsData,
  GetCollectionsDetailsData as CollectionsDetails,
} from "@/api/packages/collections/type";
import { get_collection_details } from "@/api/packages/collections";

export type CollecctionDetailType = Partial<GetCollectionsData> & {
  featured_package: Array<string>;
};

export interface CollectionDataIt {
  searched_packages: FullPackageData[];
  collection_detail: CollecctionDetailType;
}
export const EstimatorDetailOrganism = () => {
  const { uuid: collection_uuid } = useParams();
  const [switchView, setSwitchView] = useState<HeaderVariant>("collection");
  const [packageData, setPackageData] = useState<FullPackageData | null>(null);
  const [collectionData, setCollectionData] =
    useState<Partial<CollectionsDetails> | null>(null);

  const CollectionData: CollectionDataIt = useMemo(
    () => ({
      searched_packages: testColectionPacks,
      collection_detail: {
        ...(collecctionData as CollecctionDetailType),
        collection_uuid,
      },
    }),
    [testColectionPacks]
  );

  const [optimistData, setOptimistData] =
    useState<CollectionDataIt>(CollectionData);

  const handleCollectionData = (ids: Array<string>, action: BarActionsType) => {
    if (action.includes("see")) {
      setSwitchView("package-details");
      setPackageData(
        seePackageDetail(ids[0], CollectionData.searched_packages)
      );
    } else if (action.includes("delete")) {
      setCollectionData((prev) => {
        if (prev) {
          const result = deleteAction(ids, prev as CollectionsDetails, action);
          return result;
        }
        return prev;
      });
    } else if (action.includes("add")) {
      setCollectionData((prev) => {
        if (prev) {
          const result = addAction(ids, prev as CollectionsDetails);
          return result;
        }
        return prev;
      });
    } else if (action.includes("deactivate")) {
      setCollectionData((prev) => {
        if (prev) {
          const result = deactivateAction(ids, prev as CollectionsDetails);
          return result;
        }
        return prev;
      });
    }
    scrollToTop();
    // Envia la data al back
  };

  const handleCollectionState = (
    newState: BudgetStatus,
    action: ActionsType
  ) => {
    if (action === "select-state") {
      setOptimistData((prev) => ({
        ...prev,
        collection_detail: { ...prev.collection_detail, state: newState },
      }));
      setCollectionData((prev) => ({ ...prev, state: newState }));
      // Envia la data al back
    }
    if (action === "edit") {
      getCollectionById(collection_uuid!);
    }
  };

  const getCollectionById = (collection_uuid: string) => {
    get_collection_details({ collection_uuid }).then((response) => {
      if (response) {
        setCollectionData(response.data as CollectionsDetails);
      }
    });
  };

  useEffect(() => {
    if (collection_uuid) {
      getCollectionById(collection_uuid);
    }
  }, []);

  useEffect(() => {
    if (collectionData) {
      console.log(
        "[EstimatorDetailOrganism] [uuid] %c%s",
        "color: #00c3ff",
        collection_uuid,
        collectionData
      );
    }
  }, [collectionData]);

  if (!collection_uuid || !collectionData) {
    return;
  }

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <Header
          data={collectionData as CollectionsDetails}
          variant={switchView}
          setVariant={setSwitchView}
          onCallBack={handleCollectionState}
        />
        <>
          <ClientData />
          {switchView === "collection" && (
            <CollectionsSection
              data={collectionData as CollectionsDetails}
              dataOld={optimistData}
              onCallBack={handleCollectionData}
            />
          )}
          {switchView === "notes" && (
            <NotesSection
              uuid={collection_uuid}
              notes={collectionData?.notes ?? ""}
            />
          )}
          {switchView === "package-details" && packageData && (
            <PackageDetailsSection data={packageData} />
          )}
        </>
      </GridAtom>
    </ContainerAtom>
  );
};

export default EstimatorDetailOrganism;
