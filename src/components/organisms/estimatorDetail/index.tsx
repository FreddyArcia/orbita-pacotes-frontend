import { useParams } from "react-router-dom";
import { ContainerAtom, GridAtom } from "../../atoms";
import { Header } from "./components";
import { ClientData } from "./components/atoms/clientData";
import { CollectionsSection } from "./components/views/collectionsSection";
import { NotesSection } from "./components/views/notesSection";
import { PackageDetailsSection } from "./components/views/packageDetailsSection";
import { GetCollectionsDetailsData as ColDetails } from "@/api/packages/collections/type";
import { useEstimatorDetail } from "./hooks/useEstimatorDetail";

export const EstimatorDetailOrganism = () => {
  const { uuid: collection_uuid } = useParams();

  if (!collection_uuid) {
    return;
  }

  const {
    collectionData: colData,
    switchView,
    setSwitchView,
    handleCollectionState,
    handleCollectionData,
    setCollectionData,
    packageData,
  } = useEstimatorDetail(collection_uuid);

  if (!colData) {
    return;
  }
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <Header
          data={colData as ColDetails}
          variant={switchView}
          setVariant={setSwitchView}
          onCallBack={handleCollectionState}
        />
        <>
          <ClientData collectionData={colData as ColDetails} />
          {switchView === "collection" && (
            <CollectionsSection
              data={colData as ColDetails}
              onCallBack={({ ids, action }) =>
                handleCollectionData(ids, action)
              }
            />
          )}
          {switchView === "notes" && (
            <NotesSection
              onCallBack={(value) => {
                setCollectionData((prev) => {
                  if (prev) {
                    return { ...prev, notes: value };
                  }
                  return prev;
                });
              }}
              uuid={collection_uuid}
              notes={colData?.notes ?? ""}
              fileData={colData.storage_objects!}
            />
          )}
          {switchView === "package-details" && packageData && (
            <PackageDetailsSection
              collection_uuid={collection_uuid}
              data={packageData}
              setVariant={setSwitchView}
            />
          )}
        </>
      </GridAtom>
    </ContainerAtom>
  );
};

export default EstimatorDetailOrganism;
