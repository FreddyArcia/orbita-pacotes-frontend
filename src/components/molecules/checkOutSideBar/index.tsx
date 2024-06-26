import { FlightsInfo, HotelInfo, PriceInfo, ServicesInfo } from "./components";
import { GridAtom, DividingLineAtom } from "../../atoms";
import "./style.css";

export const CheckOutSideBarMolecule = () => {
  return (
    <GridAtom nameClass="checkOutSideBarMolecule">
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
