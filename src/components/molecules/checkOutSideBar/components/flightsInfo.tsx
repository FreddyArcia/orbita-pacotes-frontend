import { GridAtom, TitleAtom } from "@/components/atoms";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useMemo } from "react";
import { PackageFlight } from "@/api/packages/type";
import { FlightInfo } from "./flightInfo";

export const FlightsInfo = () => {
  const [packData] = useAtom(packDataStore);
  const packFlightsStays = useMemo(() => packData?.package_flight, [packData]);

  return (
    <GridAtom gap={2}>
      <TitleAtom type={"h2"}>Voos</TitleAtom>
      {packFlightsStays?.map((flight: PackageFlight, index: number) => {
        return (
          <GridAtom key={`${flight.id}_${index + 1}`} gap={2}>
            <FlightInfo flight={flight} type="from" />
            <FlightInfo flight={flight} type="to" />
          </GridAtom>
        );
      })}
    </GridAtom>
  );
};
