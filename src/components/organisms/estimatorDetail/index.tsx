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
    collectionData: collectData,
    switchView,
    setSwitchView,
    handleCollectionState,
    handleCollectionData,
    setCollectionData,
    packageData,
    getCollectionById,
  } = useEstimatorDetail(collection_uuid);

  if (!collectData) {
    return;
  }
  const { state } = collectData;
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <Header
          data={collectData as ColDetails}
          variant={switchView}
          setVariant={setSwitchView}
          onCallBack={handleCollectionState}
        />
        <>
          <ClientData collectionData={collectData as ColDetails} />
          <GridAtom
            style={
              state === "inactive"
                ? { opacity: 0.3, pointerEvents: "none" }
                : {}
            }
          >
            {switchView === "collection" && (
              <CollectionsSection
                data={collectData as ColDetails}
                onCallBack={({ ids, action }) =>
                  handleCollectionData(ids, action)
                }
              />
            )}
            {switchView === "notes" && (
              <NotesSection
                onCallBack={(value) => {
                  if (value) {
                    setCollectionData((prev) => {
                      if (prev) {
                        return { ...prev, notes: value };
                      }
                      return prev;
                    });
                  } else {
                    getCollectionById(collection_uuid);
                  }
                }}
                uuid={collection_uuid}
                notes={collectData?.notes ?? ""}
                fileData={collectData.storage_objects!}
              />
            )}
            {switchView === "package-details" && packageData && (
              <PackageDetailsSection
                collection_uuid={collection_uuid}
                data={packageData}
                setVariant={setSwitchView}
              />
            )}
          </GridAtom>
        </>
      </GridAtom>
    </ContainerAtom>
  );
};

export default EstimatorDetailOrganism;
