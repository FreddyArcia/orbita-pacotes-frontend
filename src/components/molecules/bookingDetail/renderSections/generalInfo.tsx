import { GridAtom, SortedListsAtom, TitleAtom } from "../../../atoms";

export const GeneralInfoMolecule = ({data}: any) => {
  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações Gerais</TitleAtom>
      <GridAtom>
        <SortedListsAtom data={data}/>
      </GridAtom>
    </GridAtom>
  );
};
