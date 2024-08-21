import { PackageDataIt } from "@/api/packages/type";
import { GridAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import SummaryPackage from "@/components/molecules/summaryPackage";

export const CollectionList = ({
  data,
  notDataNode,
}: {
  data?: PackageDataIt[];
  notDataNode?: React.ReactNode;
}) => {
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

  const RenderItem = (itemData: PackageDataIt) => {
    return <SummaryPackage sectionPriceNode={<>Aca</>} data={itemData} step={1} onCallBack={() => {}} />;
  };

  return data.map((itemData, index) => {
    return <RenderItem key={index + 1} {...itemData} />;
  });
};
