import { ContainerAtom, GridAtom, TitleAtom } from "../../atoms";
import { HeaderActions } from "./components/headerActions";
import { useParams } from "react-router-dom";
import { useEffect, useMemo } from "react";
import RowAtom from "@/components/atoms/row";
import ColumnAtom from "@/components/atoms/column";
import TextAtom from "@/components/atoms/text";
import { CollectionList } from "./components/collectionList";
import testColectionPacks from "@/api/testData/testColectionPacks.json"
import { PackageDataIt } from "@/api/packages/type";

export interface BookingDetailData {}

export const EstimatorDetailOrganism = () => {
  const { uuid } = useParams();

  const CollectionData: PackageDataIt[] = useMemo(()=>(testColectionPacks),[testColectionPacks])

  useEffect(() => {
    if (uuid) {
      console.log("[EstimatorDetailOrganism] [uuid] %c%s", "color: #00c3ff", uuid);
    }
  }, [uuid]);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <HeaderActions />
        <RowAtom justifyContent="space-between" gap={4}>
          <ColumnAtom gap={1}>
            <TitleAtom type="h2">Nome do Cliente - 23324354</TitleAtom>
            <TextAtom>cliente@email.com | 912345678</TextAtom>
          </ColumnAtom>
          <ColumnAtom gap={1} alignItems="flex-end">
            <TextAtom>14/09/23</TextAtom>
            <TextAtom>Nome do agente</TextAtom>
          </ColumnAtom>
        </RowAtom>
        <CollectionList data={CollectionData} />
      </GridAtom>
    </ContainerAtom>
  );
};

export default EstimatorDetailOrganism;
