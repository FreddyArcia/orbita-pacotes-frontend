import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import {
  ButtonAtom,
  GridAtom,
  IconTextAtom,
  TitleAtom,
} from "../../../../atoms";



export interface PackageServices {
  id: number;
  type: string;
  title: string;
  description: string;
  image: string;
  price: number;
  option_type: string;
  selection_type: string;
}

interface ServiceInfoProps {
  package_services: PackageServices[];
  allServicesInclided: boolean
}

export const ServiceInfo = ({ package_services, allServicesInclided }: ServiceInfoProps) => {
  return (
    <GridAtom gap={4}>
      <TitleAtom type="h2">Serviços Incluídos</TitleAtom>
      <GridAtom gap={2}>
        {package_services?.map((services: PackageServices, index: number) => {
          if(index > 4) return;
          return (
            <div key={`${index + 1}`}>
              <IconTextAtom
                icon={<CheckRoundedIcon />}
                className="IncludedServicesIcon"
                label={services.title}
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
          {allServicesInclided ? 'Ver todos' : 'Adicionar/Alterar'} 
        </ButtonAtom>
      </GridAtom>
    </GridAtom>
  );
};
