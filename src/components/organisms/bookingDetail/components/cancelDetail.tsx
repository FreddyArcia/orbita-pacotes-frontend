import { GridAtom, TitleAtom } from "@/components/atoms";
import DividingLine from "@/components/atoms/dividingLine";

export const CancelDetail = () => {
  return (
    <GridAtom gap={7}>
      <GridAtom gap={3}>
        <GridAtom gap={1}>
          <TitleAtom type="h1" style={{ fontWeight: 500 }}>
            Detalhes de Cancelamento:
          </TitleAtom>
          <DividingLine orientation="h" />
        </GridAtom>
        <GridAtom gap={1} direction="row">
          <GridAtom gap={1} style={{ flex: 1, width: "auto" }}>
            <TitleAtom type="span" style={{ fontWeight: 600 }}>
              ID de Cancelamento
            </TitleAtom>
            <TitleAtom type="span" style={{ fontWeight: 400 }}>
              I8867435-at21gre-1233oq
            </TitleAtom>
          </GridAtom>

          <GridAtom gap={1} style={{ flex: 1, width: "auto" }}>
            <TitleAtom type="span" style={{ fontWeight: 600 }}>
              Data e Hora de Cancelamento
            </TitleAtom>
            <TitleAtom type="span" style={{ fontWeight: 400 }}>
              05/09/2024 14:52
            </TitleAtom>
          </GridAtom>

          <GridAtom gap={1} style={{ flex: 1, width: "auto" }}>
            <TitleAtom type="span" style={{ fontWeight: 600 }}>
              Taxa associada ao cancelamento
            </TitleAtom>
            <TitleAtom type="span" style={{ fontWeight: 400 }}>
              0000.00€
            </TitleAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>
      <GridAtom gap={1} style={{ marginBottom: -40 }}>
        <TitleAtom type="h1" style={{ fontWeight: 500 }}>
          Detalhes de Reserva:
        </TitleAtom>
        <DividingLine orientation="h" />
      </GridAtom>
    </GridAtom>
  );
};
