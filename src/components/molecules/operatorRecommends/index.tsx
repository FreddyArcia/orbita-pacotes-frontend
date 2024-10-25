import { InputTextAtom, SelectAtom, TitleAtom, GridAtom } from "../../atoms";
import ImportExportIcon from "@mui/icons-material/ImportExport";
import OpetarorCardResultMolecule from "./operatorCardResult";

export const OperatorRecommendsMolecule = () => {
  return (
    <GridAtom gap={3} direction="row" style={{ padding: "0 0 64px 0" }}>
      <TitleAtom type="h2">Recomendações por Operador</TitleAtom>
      <GridAtom direction="row" gap={2}>
        <GridAtom lg={3} md={3} sm={3}>
          <InputTextAtom
            onChangeCallback={() => {}}
            field={{
              placeholder: "Pesquisar nos resultados"
            }}
          />
        </GridAtom>
        <GridAtom lg={2} md={2} sm={2} style={{ maxWidth: "140px" }}>
          <SelectAtom
            options={[
              { value: "az", option: "AZ" },
              { value: "za", option: "ZA" },
            ]}
            IconComponent={ImportExportIcon}
            placeholder="Ordem"
            onChangeCallback={()=>{}}
          />
        </GridAtom>
      </GridAtom>
      <OpetarorCardResultMolecule />
    </GridAtom>
  );
};

export default OperatorRecommendsMolecule;
