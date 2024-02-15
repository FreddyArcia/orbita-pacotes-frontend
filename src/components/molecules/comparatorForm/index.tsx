import { useContext, useState } from "react";
import { GridAtom, ButtonAtom } from "../../atoms";
import { Alert, Box, Grid } from "@mui/material";
import { MainContext } from "../../organisms/comparatorForm-Old";
import BookingInfoMolecule from "./bookingInfo";
import HotelInfoMolecule from "./hotelDetails";
import AllocationInfoModule from "./allocationInfo";
import { defaultDataForm, mandatoryFields } from "./defaultData";

type ComparatorFormMoleculeType = {
  fieldsData: any;
  setFieldsData: any;
  repeatComparator: boolean;
};
export const ComparatorFormMolecule = ({
  fieldsData,
  setFieldsData,
  repeatComparator,
}: ComparatorFormMoleculeType) => {
  const propsContext = useContext(MainContext);


  const [cleanValue, setCleanValue] = useState(false);

  const [errorField, setErrorField] = useState(false);

  const handlePesquisarClick = () => {
    setFieldsData({
      level: fieldsData.level,
      hotel: fieldsData.hotel,
      country: fieldsData.country,
      region: fieldsData.region,
      checkInDate: fieldsData.checkInDate,
      checkOutDate: fieldsData.checkOutDate,
      pensionType: fieldsData.pensionType,
      distribution: fieldsData.distribution,
    });

    if (!mandatoryFields(fieldsData)) {
      setErrorField(true);
      return;
    }
    setErrorField(false);

    propsContext?.upDateFormData(fieldsData);
  };

  const refreshPage = () => {
    setCleanValue(true);
    setFieldsData(defaultDataForm);
    propsContext?.upDateFormData(defaultDataForm);

    setInterval(() => {
      setCleanValue(false);
    }, 1000);
  };

  return (
    <Box
      component="form"
      id="main_comparator_form"
      sx={{
        "& .MuiTextField-root": { m: 0, width: "100%" },
      }}
      noValidate={false}
      autoComplete="on"
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handlePesquisarClick();
        }
      }}
    >
      {" "}
      <GridAtom gap={4}>
        <GridAtom>
          <BookingInfoMolecule
            cleanValue={cleanValue}
            name="reservation_type"
            defaultValue={fieldsData.level === "economic" ? 0 : 1} //0 is the first element
            onChangeCallback={(data: string) => {
              setFieldsData({ ...fieldsData, level: data });
            }}
          />
        </GridAtom>
        <GridAtom>
          <HotelInfoMolecule
            cleanValue={cleanValue}
            error={errorField}
            setFieldsData={setFieldsData}
            fieldsData={fieldsData}
          />
        </GridAtom>
        <GridAtom>
          <AllocationInfoModule
            fieldsData={fieldsData}
            cleanValue={cleanValue}
            repeatComparator={repeatComparator}
            onChangeCallback={(data: Array<any>) =>
              setFieldsData({ ...fieldsData, distribution: data })
            }
          />
        </GridAtom>
        <GridAtom>
          <GridAtom direction="row" justifyContent="flex-end">
            <Grid item p={1}>
              {errorField && (
                <Alert
                  severity="error"
                  style={{
                    border: "1px solid #d32f2f28",
                    pointerEvents: "none",
                  }}
                >
                  ** Os campos marcados com um asterisco vermelho (*) são
                  obrigatórios para continuar.
                </Alert>
              )}
            </Grid>
            <Grid item p={1}>
              <ButtonAtom
                onClick={() => {
                  refreshPage();
                }}
                variant="outlined"
              >
                Limpar Formulário
              </ButtonAtom>
            </Grid>
            <Grid item p={1}>
              <ButtonAtom
                onClick={() => {
                  handlePesquisarClick();
                }}
              >
                Persquisar
              </ButtonAtom>
            </Grid>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </Box>
  );
};
export default ComparatorFormMolecule;
