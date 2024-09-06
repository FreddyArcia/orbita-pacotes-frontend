import { GridAtom } from "@/components/atoms";
import { CollectionList } from "../molecules/collectionList";
import { CollectionDataIt } from "../..";
import { BarActionsType } from "../molecules/barActions";

export const CollectionsSection = ({
  data,
  onCallBack,
}: {
  data: CollectionDataIt;
  onCallBack: (ids: Array<string>, action: BarActionsType) => void;
}) => {
  const { searched_packages, collection_detail } = data;
  return (
    <GridAtom gap={8}>
      {collection_detail.state !== "in-progress" && (
        <CollectionList
          data={searched_packages}
          featured_package={collection_detail.featured_package}
          variant={"selected-by-clients"}
          onCallBack={onCallBack}
          state={collection_detail.state!}
        />
      )}
      <CollectionList
        data={searched_packages}
        featured_package={collection_detail.featured_package}
        variant={
          collection_detail.state !== "in-progress" ? "não-selecionado" : "all"
        }
        onCallBack={onCallBack}
        state={collection_detail.state!}
      />
    </GridAtom>
  );
};
