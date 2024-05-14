import { useState } from "react";
import { BodyTabView, HeaderTabView } from "./rendering";
import "./style.css";
import { FullPackageData } from "@/api/packages/type";
import { GridAtom, TabViewAtom } from "@/components/atoms";

export const PackageOptionsMolecule = ({
  packageData,
}: {
  packageData: FullPackageData;
}) => {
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
        body={<BodyTabView tabValue={listValue} bodyData={packageData} />}
      />
    </GridAtom>
  );
};
