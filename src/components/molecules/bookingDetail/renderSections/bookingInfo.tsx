import {
  DividingLineAtom,
  GridAtom,
  SortedListsAtom,
  TitleAtom,
} from "../../../atoms";

export const BookingInfoMolecule = ({data}: any) => {

  return (
    <GridAtom gap={2}>
      <TitleAtom type="h2">Informações de Reserva</TitleAtom>
      <GridAtom direction="row" gap={10}>
        <GridAtom style={{ flex: "none", width: "initial" }} gap={2}>
          <GridAtom style={{ width: "50%" }} gap={0.5}>
            <TitleAtom type="h4" style={{ color: "#397189" }}>
              Titular
            </TitleAtom>
            <DividingLineAtom orientation="h" />
          </GridAtom>
          <SortedListsAtom data={data.holderInfo} />
        </GridAtom>
        <GridAtom style={{ flex: "none", width: "initial", maxWidth: '75%' }} gap={2}>
          <GridAtom style={{ width: "50%" }} gap={0.5}>
            <TitleAtom type="h4" style={{ color: "#397189" }}>
              Estabelecimento
            </TitleAtom>
            <DividingLineAtom orientation="h" />
          </GridAtom>
          <SortedListsAtom data={data.establishmentInfo} />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
