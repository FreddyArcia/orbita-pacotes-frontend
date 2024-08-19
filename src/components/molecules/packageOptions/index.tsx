import { useEffect, useState } from "react";
import { BodyTabView, HeaderTabView } from "./rendering";
import "./style.css";
import { FullPackageData } from "@/api/packages/type";
import { GridAtom, TabViewAtom } from "@/components/atoms";

export const PackageOptionsMolecule = ({
  startListValue,
  setStartListValue,
  packageData,
}: {
  packageData: FullPackageData;
  setStartListValue: React.Dispatch<React.SetStateAction<number>>;
  startListValue: number;
}) => {
  const [listValue, setListValue] = useState(startListValue);

  const handleListChange = (_event: React.SyntheticEvent, newValue: number) => {
    setStartListValue(newValue);
    setListValue(newValue);
  };

  useEffect(() => {
    setListValue(startListValue);
  }, [startListValue]);

  return (
    <GridAtom className="PackageOptions_Molecule" direction="row">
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
