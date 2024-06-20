import {
  AccordionAtom,
  CardAtom,
  GridAtom,
} from "@/components/atoms";
import { packDataStore } from "@/store/packages/packDataAtom";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { useAtom } from "jotai";
import { useMemo } from "react";
import { priceData } from "./accordionData";

export const PackPriceDetail = () => {
  const [packData] = useAtom(packDataStore);

  const packDetails = useMemo(() => {
    if (packData) {
      console.log('[packDetails packData?.package_details]', packData?.package_details)
      return packData?.package_details;
    }
  }, [packData]);

  const handleDefaultExpanded = () => {
    return true;
  };

  return (
    <CardAtom>
      <GridAtom p={4}>
        <AccordionAtom
          initialExpanded={handleDefaultExpanded()}
          expandIcon={<KeyboardArrowDownRoundedIcon />}
          data={[
            priceData(packDetails!)
          ]}
        />
      </GridAtom>
    </CardAtom>
  );
};









