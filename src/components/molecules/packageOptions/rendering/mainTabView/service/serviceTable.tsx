import { useState } from "react";
import { ButtonAtom, GridAtom, SelectAtom } from "../../../../../atoms";
import DoneRoundedIcon from "@mui/icons-material/DoneRounded";
import { PackageServices } from "@/api/packages/type";

interface ServiceTableProps {
  onCallBack: (id: number, isActive: boolean) => void;
  data: PackageServices;
}

export const ServiceTable = ({ onCallBack, data }: ServiceTableProps) => {
  const [isActive, setIsActive] = useState(false);

  return (
    <GridAtom
      direction="row"
      alignItems="center"
      style={{
        padding: '16px 24px',
        background: isActive
          ? "rgba(33, 150, 243, 0.3)"
          : "#ffffff",
      }}
    >
      <GridAtom style={{ flex: 1 }}>
        <p className="LimitedText">{data.title}</p>
      </GridAtom>
      <GridAtom style={{ flex: 1 }}>
        <SelectAtom
          defaultValue="1"
          options={[
            { option: "1", value: "1" },
            { option: "2", value: "2" },
            { option: "3", value: "3" },
          ]}
          onChangeCallback={()=>{}}
        ></SelectAtom>
      </GridAtom>
      <GridAtom style={{ flex: 1 }}>
        <p className="LimitedText"></p>
      </GridAtom>
      <GridAtom style={{ flex: 1 }}>
        <p className="LimitedText">{data.price} €</p>
      </GridAtom>
      <GridAtom style={{ flex: 1 }}>
        <ButtonAtom
          variant="outlined"
          onClick={() => {
            if (!isActive) {
              setIsActive(true);
              onCallBack(data.id, true);
            } else {
              setIsActive(false);
              onCallBack(data.id, false);
            }
          }}
          startIcon={
            <DoneRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
          }
          style={{borderWidth: isActive ? '0px' : ''}}
        >
          {!isActive && <span>Selecionar</span>}
          {isActive && <span>Selecionado</span>}
        </ButtonAtom>
      </GridAtom>
    </GridAtom>
  );
};
