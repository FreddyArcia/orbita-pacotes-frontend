import { useEffect, useState } from "react";

import { useAtom } from "jotai";
import { comparatorIdAtom } from "../../../../store";
import { apiComparatorGetResults } from "../../../../api/apiQuery";
import { testData } from "./testData";
import { OperatorDataItemType } from "./type";
import RenderCards from "./renderCards";
import { GridAtom, TitleAtom } from "../../../atoms";

const OpetarorCardResultMolecule = () => {
  const [comparatorId] = useAtom(comparatorIdAtom);
  const [operatorData, setOperatorData] = useState<OperatorDataItemType[]>([]);

  useEffect(() => {
    const getOperatorsApi = async (comparatorId: any) => {
      try {
        const result = await apiComparatorGetResults(comparatorId);
        if (!result.error) {
          setOperatorData(result);
        } else {
          console.error("[apiComparatorGetResults err]", result);
        }
      } catch (err) {
        console.log("[getOperatorsApi err]", err);
      }
    };
    if (comparatorId && import.meta.env.MODE !== "development") {
      getOperatorsApi(comparatorId);
    } else if (import.meta.env.MODE === "development") {
      console.log("[getOperatorsApi result development]", testData);
      setOperatorData(testData);
    }
  }, [comparatorId]);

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
