import {
  ButtonAtom,
  GridAtom,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import { BtnColor } from "@/components/atoms/button/type";
import { useCourier } from "@/lib/CourierContext";
import { CircularProgress } from "@mui/material";
import { useState } from "react";

export const DialogTemplate = ({
  isLoading,
  actionBtnColor,
  title,
  textBtn,
  description,
  nodeDescription,
  onCallBack,
  onCancelBack,
}: {
  isLoading?: boolean;
  actionBtnColor?: BtnColor;
  title: string;
  textBtn: string;
  description?: string;
  nodeDescription?: React.ReactNode;
  onCallBack: () => void;
  onCancelBack?: () => void;
}) => {
  const [loading, setLoading] = useState(isLoading ?? false);
  const { courier, setCourier } = useCourier();
  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      <GridAtom gap={1}>
        <TitleAtom type="h2">{title}</TitleAtom>
        {nodeDescription ?? <TextAtom>{description}</TextAtom>}
      </GridAtom>
      <RowAtom justifyContent="space-between" gap={2}>
        <ButtonAtom
          variant="outlined"
          className="linkStyle"
          size="small"
          style={{ flex: "initial", minWidth: 100 }}
          onClick={() =>
            onCancelBack
              ? onCancelBack()
              : setCourier({
                  ...courier,
                  isOpen: false,
                  type: "dialog",
                  size: "small",
                })
          }
        >
          Cancelar
        </ButtonAtom>
        <ButtonAtom
          style={{ flex: "initial", minWidth: 100 }}
          size="small"
          color={actionBtnColor}
          onClick={() => {
            setLoading(true);
            onCallBack();
          }}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : textBtn}
        </ButtonAtom>
      </RowAtom>
    </GridAtom>
  );
};
