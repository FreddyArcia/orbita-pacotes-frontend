import { createContext, useEffect, useMemo, useState } from "react";
import { TitleAtom, GridAtom, ContainerAtom } from "../../atoms";
import {
  ComparatorFormMolecule,
  ComparatorGridResultMolecule,
} from "../../molecules";
import {
  defaultDataForm,
  mandatoryFields,
} from "../../molecules/comparatorForm/defaultData";
import { apiQueryComparator } from "../../../api/apiQuery";
import { Alert, Snackbar } from "@mui/material";
import { scrollToTopSive } from "../../../hooks/useScrolling";

export type ComparatorFormData = {
  level?: string;
  hotel: string;
  country: string;
  region: string;
  checkInDate?: string;
  checkOutDate?: string;
  pensionType?: string;
  distribution: Array<any>;
};

export type ComparatorFormContextType = {
  repeatComparator: boolean;
  setRepeatComparator: any;
  formData: ComparatorFormData;
  upDateFormData: (newFormData: ComparatorFormData) => void;
};
export const MainContext = createContext<ComparatorFormContextType | undefined>(
  undefined
);

export const ComparatorFormOrganism: React.FC = () => {
  const [fieldsData, setFieldsData] =
    useState<ComparatorFormData>(defaultDataForm);

  const [repeatComparator, setRepeatComparator] = useState(false);

  const [formData, setFormData] = useState<ComparatorFormData>(defaultDataForm);

  const [dataSent, setDataSent] = useState(false);

  const [errorToSendData, setErrorToSendData] = useState(false);

  const upDateFormData = (newFormData: ComparatorFormData) => {
    setFormData(newFormData);
  };

  useEffect(() => {
    if (mandatoryFields(formData)) {
      scrollToTopSive(2550);

      apiQueryComparator(formData)
        .then((response) => {
          console.log("[Response] ->", response);
          setDataSent(true);
          setErrorToSendData(false);
        })
        .catch((err) => {
          setDataSent(false);
          setErrorToSendData(true);
          return err;
        });
    }
  }, [formData]);

  const obj = useMemo(
    () => ({
      formData,
      upDateFormData,
      repeatComparator,
      setRepeatComparator,
    }),
    []
  );

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={6}>
        <GridAtom>
          <TitleAtom type="h1">Comparador</TitleAtom>
        </GridAtom>
        <MainContext.Provider value={obj}>
          <ComparatorFormMolecule
            fieldsData={fieldsData}
            setFieldsData={setFieldsData}
            repeatComparator={repeatComparator}
          />
          <ComparatorGridResultMolecule setFieldsData={setFieldsData} />
        </MainContext.Provider>
        {!dataSent && !errorToSendData && (
          <Snackbar
            open={dataSent}
            autoHideDuration={6000}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert
              variant="outlined"
              severity="success"
              onClose={() => {
                setDataSent(false);
                setErrorToSendData(false);
              }}
              style={{ background: "#fff" }}
            >
              A pesquisa foi bem sucedida!!!
            </Alert>
          </Snackbar>
        )}
        {!dataSent && errorToSendData && (
          <Snackbar
            open={dataSent}
            autoHideDuration={6000}
            anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
          >
            <Alert
              variant="outlined"
              severity="error"
              style={{ background: "#fff" }}
              onClose={() => {
                setDataSent(false);
                setErrorToSendData(false);
              }}
            >
              Ocorreu um erro, contacte a assistência.
            </Alert>
          </Snackbar>
        )}
      </GridAtom>
    </ContainerAtom>
  );
};

export default ComparatorFormOrganism;
