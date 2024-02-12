import { GridAtom } from "../../atoms";
import PersonalInfoMolecule from "./step1_PersonalInfo";
import PaymentInfoMolecule from "./step2_ PaymentInfo";
import ConfirmationMolecule from "./step3_Confirmation";
import FinalStep from "./step4_Final";

export type CheckOutStepsMoleculeType = {
  activeStep: number;
  setActiveStep: any;
};
export const CheckOutStepsMolecule = ({
  activeStep,
  setActiveStep,
}: CheckOutStepsMoleculeType) => {
  const renderSteps = () => {
    if (activeStep == 0) {
      return <PersonalInfoMolecule />;
    } else if (activeStep == 1) {
      return <PaymentInfoMolecule />;
    } else if (activeStep == 2) {
      return (
        <ConfirmationMolecule
          setActiveStep={setActiveStep}
        />
      );
    } else {
      return <FinalStep />;
    }
  };

  return <GridAtom>{renderSteps()}</GridAtom>;
};

export default CheckOutStepsMolecule;
