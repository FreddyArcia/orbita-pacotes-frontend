import { useAtom } from "jotai";
import { GridAtom, TitleAtom, DividingLineAtom } from "../../atoms";
import "./style.css";
import { formDataStore } from "@/store/packages/formDataAtom";
import { useEffect } from "react";
import { summarizeGuests } from "./utils/summarizeGuests";
import { parseDateToUx } from "@/components/atoms/inputDate/hook/parseDateToUx";
import { navigateTo } from "@/utils";

export const SearchDetailsMolecule = () => {
  const [formData] = useAtom(formDataStore)

  useEffect(() => {
    !formData?.destination && navigateTo('/')
  }, [])

  if(!formData?.destination) {
    return <>...</>
  }

  return (
    <GridAtom gap={3}>
      <TitleAtom type="h2">Detalhes da Pesquisa</TitleAtom>
      <GridAtom direction="row" nameClass="searchRecapMolecule">
        <GridAtom
          nameClass="SRM_item"
          gap={0.5}
          style={{ maxWidth: 190, flex: 1, minWidth: 180 }}
          direction="column"
        >
          <TitleAtom type="h6">Destino</TitleAtom>
          <TitleAtom type="h3">{formData.destination && formData.destination?.name}</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noSm" />
        <GridAtom
          nameClass="SRM_item"
          gap={0.5}
          style={{ maxWidth: 90, flex: 1, minWidth: 80 }}
          direction="column"
        >
          <TitleAtom type="h6">Datas</TitleAtom>
          <TitleAtom type="h3">{parseDateToUx(formData.starting_date!)}</TitleAtom>
        </GridAtom>
        <DividingLineAtom />
        <GridAtom
          nameClass="SRM_item"
          gap={0.5}
          style={{ maxWidth: 100, flex: 1, minWidth: 90 }}
          direction="column"
        >
          <TitleAtom type="h6">Número de noites</TitleAtom>
          <TitleAtom type="h3">{formData.number_of_nights!} noites</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noMd noSm" />
        <GridAtom
          nameClass="SRM_item"
          gap={0.5}
          style={{ flex: 1 }}
          direction="column"
        >
          <TitleAtom type="h6">Distribuição</TitleAtom>
          <TitleAtom type="h3">{summarizeGuests(formData.distribution!, true)}</TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default SearchDetailsMolecule;
