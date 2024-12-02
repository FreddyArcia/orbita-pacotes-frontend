import {
  ButtonAtom,
  GridAtom,
  IconTextAtom,
  TitleAtom,
} from "../../../../atoms";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { PackageServices } from "@/api/packages/type";

interface ServiceInfoProps {
  package_services: PackageServices[];
  allServicesInclided: boolean;
  onCallBack?: (n: number) => void;
}

export const ServiceInfo = ({
  package_services,
  allServicesInclided,
  onCallBack,
}: ServiceInfoProps) => {

  return (
    <GridAtom gap={4}>
      <TitleAtom type="h2">Serviços Incluídos</TitleAtom>
      <GridAtom
        direction="row"
        gap={2}
        style={{
          position: "relative",
          maxHeight: 350,
          overflow: "hidden",
        }}
      >
        {package_services?.map((services: PackageServices, index: number) => {
          return (
            <div
              key={`${index + 1}`}
              style={{ position: "relative", zIndex: 1 }}
            >
              <IconTextAtom
                icon={<CheckRoundedIcon />}
                className="IncludedServicesIcon"
                label={services.title}
              />
            </div>
          );
        })}
      </GridAtom>
      {package_services.length > 6 && (
        <span
          style={{
            background: "linear-gradient(0deg, #fff, #ffffff00 90%)",
            width: "100%",
            marginTop: -100,
            height: 70,
            transition: ".4s",
            left: 0,
            bottom: 0,
            zIndex: 2,
          }}
        />
      )}
      {package_services.length > 6 && onCallBack && (
        <ButtonAtom
          style={{ padding: 0, lineHeight: 1 }}
          className="linkStyle"
          onClick={() => onCallBack && onCallBack(2)}
          variant="outlined"
        >
          Ver todos
        </ButtonAtom>
      )}
      {!allServicesInclided && onCallBack &&(
        <ButtonAtom
          style={{ padding: 0, lineHeight: 1 }}
          className="linkStyle"
          onClick={() => {
            onCallBack && onCallBack(2);
          }}
          variant="outlined"
        >
          Adicionar/Alterar
        </ButtonAtom>
      )}
    </GridAtom>
  );
};
