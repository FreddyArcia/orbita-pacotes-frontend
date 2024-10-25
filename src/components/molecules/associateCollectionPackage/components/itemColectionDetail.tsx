import { ListCollectionsData } from "@/api/packages/collections/type";
import { GridAtom, TitleAtom } from "@/components/atoms";

export const ItemColectionDetail = ({ data }: { data: ListCollectionsData }) => {
  return (
    <GridAtom gap={2}>
      <GridAtom>
        <TitleAtom type="h3" style={{ margin: 0 }}>
          Coleção atual
        </TitleAtom>
      </GridAtom>
      <GridAtom direction="row" justifyContent="space-between">
        <GridAtom style={{ width: "auto", flex: 1 }} gap={1}>
          <TitleAtom type="span" style={{ color: "#78858C" }}>
            Criação
          </TitleAtom>
          <TitleAtom type="span" style={{ color: "#78858C" }}>
            {data.created_at}
          </TitleAtom>
        </GridAtom>
        <GridAtom style={{ width: "auto", flex: 1 }} gap={1}>
          <TitleAtom type="span" style={{ color: "#78858C" }}>
            Referência
          </TitleAtom>
          <TitleAtom type="span" style={{ color: "#78858C" }}>
            {data.refCode}
          </TitleAtom>
        </GridAtom>
        <GridAtom style={{ width: "auto", flex: 1 }} gap={1}>
          <TitleAtom type="span" style={{ color: "#78858C" }}>
            Cliente
          </TitleAtom>
          <TitleAtom type="span" style={{ color: "#78858C" }}>
            {data.holder}
          </TitleAtom>
        </GridAtom>
        <GridAtom style={{ width: "auto", flex: 1 }} gap={1}>
          <TitleAtom type="span" style={{ color: "#78858C" }}>
            Estado
          </TitleAtom>
          <TitleAtom type="span" style={{ color: "#78858C" }}>
            {data.state}
          </TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
