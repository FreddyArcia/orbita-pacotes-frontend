import { FullPackageData } from "@/api/packages/type";
import { useEffect, useState } from "react";
import { ActionsType, BarActionsType, HeaderVariant } from "../components";
import {
  BudgetStatus,
  GetCollectionsDetailsData as ColDetails,
} from "@/api/packages/collections/type";
import { addAction, deactivateAction, deleteAction } from "../lib";
import { scrollToTop } from "@/utils";
import { get_collection_details } from "@/api/packages/collections";

export const useEstimatorDetail = (collection_uuid: string) => {
  const [switchView, setSwitchView] = useState<HeaderVariant>("collection");
  const [packageData, setPackageData] = useState<FullPackageData | null>(null);
  const [collectionData, setCollectionData] =
    useState<Partial<ColDetails> | null>(null);

  const handleCollectionData = (ids: Array<string>, action: BarActionsType) => {
    if (action.includes("see")) {
      const itemDetailsData = collectionData?.availability_requests?.find(
        (i) => i.package_details_uuid === ids[0]
      )!.availability_requests.selected_data!;

      if (itemDetailsData) {
        setPackageData(itemDetailsData);
        setSwitchView("package-details");
      }
    } else if (action.includes("delete")) {
      setCollectionData((prev) =>
        deleteAction(ids, prev as ColDetails, action)
      );
    } else if (action.includes("add")) {
      setCollectionData((prev) => addAction(ids, prev as ColDetails));
    } else if (action.includes("deactivate")) {
      setCollectionData((prev) => deactivateAction(ids, prev as ColDetails));
    } else {
      getCollectionById(collection_uuid);
    }
    scrollToTop();
  };

  const handleCollectionState = (
    newState: BudgetStatus,
    action: ActionsType
  ) => {
    if (action === "select-state") {
      setCollectionData((prev) => ({ ...prev, state: newState }));
    }
    if (action === "edit") {
      getCollectionById(collection_uuid);
    }
  };

  const getCollectionById = (collection_uuid: string) => {
    get_collection_details({ collection_uuid }).then((response) => {
      setCollectionData(null);
      if (response) setCollectionData(response.data as ColDetails);
    });
  };

  useEffect(() => {
    getCollectionById(collection_uuid);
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

  return {
    collectionData,
    switchView,
    setSwitchView,
    handleCollectionState,
    handleCollectionData,
    setCollectionData,
    packageData,
  };
};
