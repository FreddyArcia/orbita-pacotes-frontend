import { useEffect, useState } from "react";
import { testData } from "./testData";
import { OperatorDataItemType } from "./type";
import RenderCards from "./renderCards";
import { GridAtom, TitleAtom } from "../../../atoms";

const OpetarorCardResultMolecule = () => {
  const [operatorData, setOperatorData] = useState<OperatorDataItemType[]>([]);

  useEffect(() => {
    if (import.meta.env.MODE === "development") {
      console.log("[getOperatorsApi result development]", testData);
      setOperatorData(testData);
    }
  }, []);

  return (
    <>
      {operatorData ? (
        operatorData?.map((item: any) => (
          <RenderCards key={item.id} {...item} />
        ))
      ) : (
        <GridAtom alignItems="center" justifyContent="center" p={6}>
          <TitleAtom type="h4">
            Oops!, parece que temos um erro interno, por favor contacte o apoio
            técnico.
          </TitleAtom>
        </GridAtom>
      )}
    </>
  );
};

export default OpetarorCardResultMolecule;
