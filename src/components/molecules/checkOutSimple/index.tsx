import { GridAtom } from "@/components/atoms";
import { FormModule } from "../form";
import testData from "../form/data/testData.json";
import { useEffect, useState } from "react";

export const CheckOutSimpleMolecule = () => {
  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {
    if (formData) {
      console.log("[CheckOutSimpleMolecule formData]", formData);
    }
  }, [formData]);

  return (
    <GridAtom gap={6}>
      <FormModule
        setFormData={setFormData}
        groupsFields={testData}
        onCallBack={() => {
          console.log("[CheckOutSimpleMolecule]");
        }}
      />
    </GridAtom>
  );
};
