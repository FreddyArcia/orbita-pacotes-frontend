import { createContext, useEffect, useMemo, useState } from "react";
import { GridAtom, ContainerAtom } from "../../atoms";
import CheckOutStepsMolecule from "../../molecules/checkOutSteps";
import CheckOutSideBarMolecule from "../../molecules/checkOutSideBar";
import { FormContextType, DataFormType } from "./type";
import { defaultDataForm } from "./testData";

export const CheckoutMainContext = createContext<FormContextType | undefined>(
  undefined
);

export type CheckoutOrganismType = {
  setLayoutType: any;
};

export const CheckoutOrganism = ({
  setLayoutType,
}: CheckoutOrganismType) => {
  const [formData, setFormData] = useState<DataFormType>(defaultDataForm);

  const upDateFormData = (newFormData: DataFormType) => {
    setFormData(newFormData);
  };

  const obj = useMemo(() => ({ formData, upDateFormData }), [formData]);

  const setLayoutTypeFunc = () => {
    setLayoutType({
      type: 3,
      sideBar: <CheckOutSideBarMolecule />,
    });
  };

  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    setLayoutTypeFunc();
  }, [1]);


  return (
    <ContainerAtom>
      <CheckoutMainContext.Provider value={obj}>
        <GridAtom p={2} gap={4}>
          <CheckOutStepsMolecule
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        </GridAtom>

      </CheckoutMainContext.Provider>
    </ContainerAtom>
  );
};

export default CheckoutOrganism;
