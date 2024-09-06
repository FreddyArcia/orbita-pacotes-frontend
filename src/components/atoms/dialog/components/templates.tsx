import {
  ButtonAtom,
  GridAtom,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import { BtnColor } from "@/components/atoms/button/type";

export const DialogTemplate = ({
  actionBtnColor,
  title,
  textBtn,
  description,
  onCallBack,
  onCancelBack,
}: {
  actionBtnColor?: BtnColor;
  title: string;
  textBtn: string;
  description: string;
  onCallBack: () => void;
  onCancelBack: () => void;
}) => {
  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      <GridAtom gap={1}>
        <TitleAtom type="h2">{title}</TitleAtom>
        {description && <TextAtom>{description}</TextAtom>}
      </GridAtom>
      <RowAtom justifyContent="space-between" gap={2}>
        <ButtonAtom
          variant="outlined"
          className="linkStyle"
          size="small"
          style={{ flex: "initial", minWidth: 100 }}
          onClick={onCancelBack}
        >
          Cancelar
        </ButtonAtom>
        <ButtonAtom
          style={{ flex: "initial", minWidth: 100 }}
          size="small"
          color={actionBtnColor}
          onClick={onCallBack}
        >
          {textBtn}
        </ButtonAtom>
      </RowAtom>
    </GridAtom>
  );
};
