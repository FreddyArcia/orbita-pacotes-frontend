import { GridAtom, TitleAtom } from "../../../atoms";

export const AdditionalInfoMolecule = () => {
  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2" style={{ flex: "100%" }}>
        Informação Adicional
      </TitleAtom>
      <p>Informação adicional da operadora ou do estabelicimento.</p>
    </GridAtom>
  );
};
