import { createContext, useEffect, useMemo, useState } from "react";
import { GridAtom, ContainerAtom } from "../../atoms";
import { StepperAtomType } from "../../atoms/stepper";
import CheckOutStepsMolecule from "../../molecules/checkOutSteps";
import ActionButtonsMolecule from "../../molecules/checkOutSteps/actionButtons";
import CheckOutSideBarMolecule from "../../molecules/checkOutSideBar";
import { FormContextType, DataFormType } from "./type";
import { defaultDataForm } from "./testData";

export const CheckoutMainContext = createContext<FormContextType | undefined>(
  undefined
);

export type CheckoutOrganismType = {
  setLayoutType: any;
  stepper: StepperAtomType;
  setStepper: any;
};

export const CheckoutOrganism = ({
  setLayoutType,
  setStepper,
  stepper,
}: CheckoutOrganismType) => {
  const [formData, setFormData] = useState<DataFormType>(defaultDataForm);

  const upDateFormData = (newFormData: DataFormType) => {
    setFormData(newFormData);
  };

  const obj = useMemo(() => ({ formData, upDateFormData }), [formData]);

  const setLayoutTypeFunc = () => {
    setLayoutType({
      type: 2,
      sideBar: <CheckOutSideBarMolecule />,
    });
  };

  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState<{
    [k: number]: boolean;
  }>({});

  useEffect(() => {
    setLayoutTypeFunc();
  }, [1]);

  useEffect(() => {
    setStepper({
      stepsLabel: [
        "Informações Pessoais",
        "Informações de Pagamento",
        "Confirmação de Reserva",
      ],
      activeStep: activeStep | 0,
      setActiveStep: setActiveStep,
      completed: completed,
    });
  }, [activeStep, completed]);

  return (
    <ContainerAtom>
      <CheckoutMainContext.Provider value={obj}>
        <GridAtom p={2} gap={4}>
          <CheckOutStepsMolecule
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        </GridAtom>
        <ActionButtonsMolecule
          activeStep={activeStep}
          setActiveStep={setActiveStep}
          completed={completed}
          setCompleted={setCompleted}
          stepper={stepper}
        />
      </CheckoutMainContext.Provider>
    </ContainerAtom>
  );
};

export default CheckoutOrganism;
