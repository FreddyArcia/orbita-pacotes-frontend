import { Step, StepButton, Stepper } from "@mui/material";
import "./style.css";

export type StepperAtomType = {
  stepsLabel?: Array<string>;
  activeStep?: number;
  setActiveStep?: any;
  completed?: any;
};

export const StepperAtom = ({
  stepsLabel,
  activeStep,
  setActiveStep,
  completed,
}: StepperAtomType) => {
  const handleStep = (step: number) => () => {
    setActiveStep(step);
  };

  return (
    <Stepper nonLinear activeStep={activeStep} className="stepperAtom">
      {stepsLabel?.map((label, index) => (
        <Step key={label} completed={completed[index]} className="stepAtom">
          <StepButton
            color="inherit"
            onClick={handleStep(index)}
            className="stepButtonAtom"
          >
            {label}
          </StepButton>
        </Step>
      ))}
    </Stepper>
  );
};

export default StepperAtom;
