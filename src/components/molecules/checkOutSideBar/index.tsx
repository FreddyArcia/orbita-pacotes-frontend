import { GridAtom, TitleAtom, DividingLineAtom } from "../../atoms";
import "./style.css";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useMemo } from "react";
import { handlePackFullPrice } from "@/api/utils";
import { formatNumberWithCommas } from "@/utils";

import { FlightsInfo, HotelInfo, ServicesInfo } from "./components";

export const CheckOutSideBarMolecule = () => {
  const [packData] = useAtom(packDataStore);

  const price = useMemo(() => {
    const { fullPrice } = handlePackFullPrice(packData);
    return fullPrice;
  }, [packData]);
  // const packDetails = useMemo(() => packData?.package_details, [packData]);

  // const packServices = useMemo(() => packData?.package_services, [packData]);

  return (
    <GridAtom nameClass="checkOutSideBarMolecule">
      <GridAtom gap={4}>
        <GridAtom gap={2}>
          <GridAtom direction="row" justifyContent="space-between" pr={4}>
            <TitleAtom type="h2" style={{ flex: 1, width: "auto" }}>
              Preço Total
              <TitleAtom
                type="span"
                style={{
                  fontWeight: 400,
                  color: "#939498",
                  display: "block",
                  fontSize: 12,
                }}
              >
                IVA incluído
              </TitleAtom>
            </TitleAtom>
            <TitleAtom type="h1" style={{ color: "#4992B1" }}>
              {formatNumberWithCommas(Number(price.toFixed(2)))}€
            </TitleAtom>
          </GridAtom>
        </GridAtom>
        <DividingLineAtom orientation="h" />

        <HotelInfo />
        <DividingLineAtom orientation="h" />

        <FlightsInfo />
        <DividingLineAtom orientation="h" />

        <ServicesInfo />
      </GridAtom>
    </GridAtom>
  );
};

export default CheckOutSideBarMolecule;
