import { ButtonAtom, GridAtom } from "@/components/atoms";

export const ActionDialog = ({
  onCallBack,
}: {
  onCallBack: (instruction: string) => void;
}) => {
  return (
    <GridAtom gap={1} direction="row" justifyContent="flex-end">
      <ButtonAtom
        variant="outlined"
        onClick={() => {
          onCallBack("go_back");
        }}
        className="linkStyle"
      >
        "Voltar para Resultados"
      </ButtonAtom>

      <ButtonAtom
        onClick={() => {
          onCallBack("continue");
        }}
      >
        "Finalizar Reserva"
      </ButtonAtom>
    </GridAtom>
  );
};
