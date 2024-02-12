import { useContext, useState } from "react";
import { GridAtom, ButtonAtom } from "../../../atoms";
import { StepperAtomType } from "../../../atoms/stepper";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { CheckoutMainContext } from "../../../organisms/checkOut";
import { Alert } from "@mui/material";
import { scrollToTop } from "../../../../hooks/useScrolling";

type ActionButtonsMoleculeType = {
  activeStep: number;
  setActiveStep: any;
  completed: {
    [k: number]: boolean;
  };
  setCompleted: any;
  stepper: StepperAtomType;
};

const ActionButtonsMolecule = ({
  activeStep,
  setActiveStep,
  completed,
  setCompleted,
  stepper,
}: ActionButtonsMoleculeType) => {
  const propsContext = useContext(CheckoutMainContext);
  const [errorField, setErrorField] = useState(false);

  const totalSteps = () => {
    return stepper.stepsLabel?.length ?? 0;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };

  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };

  const areAllFieldsPresent = (fields: any) => {
    return fields.every((field: any) => field);
  };

  const holderFields = [
    propsContext?.formData?.holder?.name,
    propsContext?.formData?.holder?.last_name,
    propsContext?.formData?.holder?.birthdate,
    propsContext?.formData?.holder?.email,
    propsContext?.formData?.holder?.phone_number,
  ];

  const taxInfoFields = [
    propsContext?.formData?.tax_info?.name,
    propsContext?.formData?.tax_info?.last_name,
    propsContext?.formData?.tax_info?.company,
    propsContext?.formData?.tax_info?.nif,
    propsContext?.formData?.tax_info?.country,
    propsContext?.formData?.tax_info?.address,
    propsContext?.formData?.tax_info?.city,
    propsContext?.formData?.tax_info?.zip_code,
  ];

  const goToStepTwo = async () => {
    if (areAllFieldsPresent(holderFields)) {
      if (
        !propsContext?.formData?.have_tax_info ||
        areAllFieldsPresent(taxInfoFields)
      ) {
        setErrorField(false);
        console.log("\n[goToStepeTwo]", propsContext?.formData, "\n");
        scrollToTop()
        return true;
      } else {
        setErrorField(true);
      }
    } else {
      setErrorField(true);
    }
    return false;
  };

  const handleNext = () => {
    const newActiveStep =
      isLastStep() && !allStepsCompleted()
        ? stepper.stepsLabel?.findIndex((_step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep ?? 0);
  };

  const validateStepe = () => {
    if (activeStep === 0) {
      goToStepTwo().then((result: boolean) => {
        result && handleNext();
      });
    } else if (activeStep === 1) {
      if (propsContext?.formData?.payment_type) {
        console.log("\n[goToStepeThree]", propsContext?.formData, "\n");
        scrollToTop()
        handleNext();
      }
    } else if (activeStep === 2) {
      if (propsContext?.formData?.save_information) {
        scrollToTop()
        handleNext();
      }
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep: number) => prevActiveStep - 1);
  };

  const handleComplete = () => {
    const newCompleted = completed;
    newCompleted[activeStep || 0] = true;
    setCompleted(newCompleted);
    validateStepe();
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  return (
    <GridAtom p={2} gap={1} direction="row" justifyContent="flex-end">
      {errorField && (
        <Alert
          severity="error"
          style={{
            width: "calc(100% - 300px)",
            border: "1px solid #d32f2f28",
            pointerEvents: "none",
          }}
        >
          ** Os campos marcados com um asterisco vermelho (*) são obrigatórios
          para continuar.
        </Alert>
      )}
      <ButtonAtom
        variant="outlined"
        disabled={activeStep === 0}
        onClick={handleBack}
        startIcon={
          <ArrowBackIosNewRoundedIcon
            style={{ width: 12, top: -1, position: "relative" }}
          />
        }
        className="linkStyle"
      >
        Voltar para trás
      </ButtonAtom>
      {activeStep !== stepper.stepsLabel?.length &&
        (completed[activeStep] ? (
          <ButtonAtom onClick={validateStepe}>Continuar</ButtonAtom>
        ) : (
          <ButtonAtom
            onClick={handleComplete}
            disabled={!propsContext?.formData?.save_information}
          >
            {completedSteps() === totalSteps() - 1 ? "Finalizar" : "Continuar"}
          </ButtonAtom>
        ))}
      {allStepsCompleted() && (
        <ButtonAtom onClick={handleReset}>Reset</ButtonAtom>
      )}
    </GridAtom>
  );
};

export default ActionButtonsMolecule;
