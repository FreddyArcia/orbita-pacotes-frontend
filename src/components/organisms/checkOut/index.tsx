import { createContext, useEffect, useMemo, useState } from "react";
import { GridAtom, ContainerAtom } from "../../atoms";
import CheckOutSideBarMolecule from "../../molecules/checkOutSideBar";
import { FormContextType, DataFormType } from "./type";
import { defaultDataForm } from "./testData";
import { CheckOutSimpleMolecule } from "@/components/molecules";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";

export const CheckoutMainContext = createContext<FormContextType | undefined>(
  undefined
);

export type CheckoutOrganismType = {
  setLayoutType: any;
};

export const CheckoutOrganism = ({ setLayoutType }: CheckoutOrganismType) => {
  const [packData] = useAtom(packDataStore);
  const navigate = useNavigate();
  useEffect(() => {
    if (!packData) {
      navigate(-1);
      // navigateTo("/custom-package");
    }
  }, [packData]);

  const [formData, setFormData] = useState<DataFormType>(defaultDataForm);
  const layoutType = 3;

  const upDateFormData = (newFormData: DataFormType) => {
    setFormData(newFormData);
  };

  const obj = useMemo(() => ({ formData, upDateFormData }), [formData]);

  const setLayoutTypeFunc = () => {
    setLayoutType({
      type: layoutType,
      sideBar: <CheckOutSideBarMolecule />,
    });
  };

  useEffect(() => {
    setLayoutTypeFunc();
  }, [1]);

  if (!packData) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <ContainerAtom layoutType={layoutType}>
      <CheckoutMainContext.Provider value={obj}>
        <GridAtom p={2} gap={4}>
          <CheckOutSimpleMolecule />
        </GridAtom>
      </CheckoutMainContext.Provider>
    </ContainerAtom>
  );
};

export default CheckoutOrganism;
