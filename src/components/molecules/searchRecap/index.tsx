import { GridAtom, TitleAtom, DividingLineAtom } from "../../atoms";
import "./style.css";

export const SearchRecapMolecule = () => {
  return (
    <GridAtom gap={3}>
      <TitleAtom type="h2">Detalhes da Pesquisa</TitleAtom>
      <GridAtom direction="row" nameClass="searchRecapMolecule">
        <GridAtom
          nameClass="SRM_item"
          gap={0.5}
          style={{ minWidth: 80 }}
          direction="column"
        >
          <TitleAtom type="h6">Destino</TitleAtom>
          <TitleAtom type="h3">{"..."}</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noSm" />
        <GridAtom
          nameClass="SRM_item"
          gap={0.5}
          style={{ minWidth: 91 }}
          direction="column"
        >
          <TitleAtom type="h6">Datas</TitleAtom>
          <TitleAtom type="h3">{"..."}</TitleAtom>
        </GridAtom>
        <DividingLineAtom />
        <GridAtom
          nameClass="SRM_item"
          gap={0.5}
          style={{ minWidth: 91 }}
          direction="column"
        >
          <TitleAtom type="h6">Número de noites</TitleAtom>
          <TitleAtom type="h3">{"..."}</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noMd noSm" />
        <GridAtom
          nameClass="SRM_item"
          gap={0.5}
          style={{ minWidth: 130 }}
          direction="column"
        >
          <TitleAtom type="h6">Distribuição</TitleAtom>
          <TitleAtom type="h3">{"..."}</TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default SearchRecapMolecule;
