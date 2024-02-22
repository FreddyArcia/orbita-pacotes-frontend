import { useState } from "react";
import {
  GridAtom,
  TabViewAtom,
} from "../../atoms";
import { BodyTabView, HeaderTabView } from "./rendering";
import './style.css'

export const GridPackageOptionsMolecule = () => {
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
        body={<BodyTabView tabValue={listValue} />}
      />
    </GridAtom>
  );
};
