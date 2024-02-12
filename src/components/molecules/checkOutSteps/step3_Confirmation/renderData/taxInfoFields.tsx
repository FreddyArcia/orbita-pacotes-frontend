import { GridAtom, TitleAtom } from "../../../../atoms";
import { TaxInfoType } from "../../../../organisms/checkOut/type";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";

export const taxInfo = (taxInfo: TaxInfoType, setActiveStep: any) => {
  return (
    <GridAtom xs={12} gap={2}>
      <GridAtom direction="row" alignItems="center">
        <TitleAtom type="h2">Informações Fiscal</TitleAtom>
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
          <strong>Nome:</strong> {taxInfo.name} {taxInfo.last_name}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Empresa:</strong> {taxInfo.company}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>NIF:</strong> {taxInfo.nif}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>País:</strong> {taxInfo.country}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Morada:</strong> {taxInfo.address}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Cidade:</strong> {taxInfo.city}
        </TitleAtom>

        <TitleAtom type="h4">
          <strong>Código-Postal:</strong> {taxInfo.zip_code}
        </TitleAtom>
      </GridAtom>
    </GridAtom>
  );
};
