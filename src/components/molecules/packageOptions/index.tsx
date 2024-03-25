import { useState } from "react";
import { GridAtom, TabViewAtom } from "../../atoms";
import { BodyTabView, HeaderTabView } from "./rendering";
import "./style.css";
import { FullPackageData } from "@/api/packages/type";

interface PackageOptionsMolecule {
  data: FullPackageData;
}

export const PackageOptionsMolecule = ({ data }: PackageOptionsMolecule) => {
  const [listValue, setListValue] = useState(0);

  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setListValue(newValue);
  };

  return (
    <GridAtom nameClass="PackageOptions_Molecule" direction="row">
      <TabViewAtom
        header={
          <HeaderTabView
            tabValue={listValue}
            handleListChange={handleListChange}
          />
        }
        body={<BodyTabView tabValue={listValue} data={data}/>}
      />
    </GridAtom>
  );
};
