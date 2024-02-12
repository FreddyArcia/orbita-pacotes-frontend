import { GridAtom, SortedListsAtom, TitleAtom } from "../../../atoms";

export const PaymentInfoMolecule = ({data}: any) => {
  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações de Pagamento</TitleAtom>
      <GridAtom>
        <SortedListsAtom data={data} />
      </GridAtom>
    </GridAtom>
  );
};
