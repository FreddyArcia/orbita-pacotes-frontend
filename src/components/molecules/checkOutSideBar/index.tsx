import { FlightsInfo, HotelInfo, PriceInfo, ServicesInfo } from "./components";
import { GridAtom, DividingLineAtom } from "../../atoms";
import "./style.css";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";;

export const CheckOutSideBarMolecule = () => {
  const [packData] = useAtom(packDataStore);

  if (!packData) {
    return <>...</>;
  }

  return (
    <GridAtom className="checkOutSideBarMolecule">
      <GridAtom gap={4}>
        <PriceInfo />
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
