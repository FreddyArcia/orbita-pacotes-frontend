import { GridAtom, TitleAtom } from "../../../../atoms";
import { HolderInfoType } from "../../../../organisms/checkOut/type";
import { convertDateFormat } from "../../../comparatorGridResult/hooks";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";

export const holderInfo = (haolder: HolderInfoType, setActiveStep: any) => {
  return (
    <GridAtom xs={12} gap={2}>
      <GridAtom direction="row" alignItems="center">
        <TitleAtom type="h2">Informações Pessoais</TitleAtom>
        <button
          onClick={() => {
            setActiveStep(0);
          }}
        >
          <ModeEditOutlineRoundedIcon className="iconTitle" />
        </button>
      </GridAtom>
      <GridAtom gap={1}>
        <TitleAtom type="h4">
          <strong>Nome:</strong> {haolder.name} {haolder.last_name}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Empresa:</strong> {haolder.company}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Data de Nascimento:</strong>{" "}
          {convertDateFormat(haolder.birthdate ?? "")}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Email:</strong> {haolder.email}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Telefone:</strong> {haolder.zip_code}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Código-Postal:</strong> {haolder.zip_code}
        </TitleAtom>
      </GridAtom>
    </GridAtom>
  );
};
