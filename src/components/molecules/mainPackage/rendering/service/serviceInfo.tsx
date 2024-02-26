import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import {
  ButtonAtom,
  GridAtom,
  IconTextAtom,
  TitleAtom,
} from "../../../../atoms";

export interface ListDataType {
  label: string;
}

interface ServiceInfoProps {
  services_info: ListDataType[];
}

export const ServiceInfo = ({ services_info }: ServiceInfoProps) => (
  <GridAtom gap={4}>
    <TitleAtom type="h2">Serviços Incluídos</TitleAtom>
    <GridAtom gap={2}>
      {services_info?.map((list_data: ListDataType, index: number) => {
        return (
          <div key={`${index + 1}`}>
            <IconTextAtom
              icon={<CheckRoundedIcon />}
              className="IncludedServicesIcon"
              label={list_data.label}
            />
          </div>
        );
      })}
      <ButtonAtom
        style={{ padding: 0, lineHeight: 1 }}
        className="linkStyle"
        onClick={() => {
          console.log("[Adicionar/Alterar]");
        }}
        variant="outlined"
      >
        Adicionar/Alterar
      </ButtonAtom>
    </GridAtom>
  </GridAtom>
);
