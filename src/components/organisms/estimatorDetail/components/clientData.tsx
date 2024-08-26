import { ColumnAtom, RowAtom, TextAtom, TitleAtom } from "@/components/atoms";

export const ClientData = () => {
  return (
    <RowAtom justifyContent="space-between" gap={4}>
      <ColumnAtom gap={1}>
        <TitleAtom type="h2">Nome do Cliente - 23324354 </TitleAtom>
        <TextAtom>cliente@email.com | 912345678</TextAtom>
      </ColumnAtom>
      <ColumnAtom gap={1} alignItems="flex-end">
        <TextAtom>14/09/23</TextAtom>
        <TextAtom>Nome do agente</TextAtom>
      </ColumnAtom>
    </RowAtom>
  );
};
