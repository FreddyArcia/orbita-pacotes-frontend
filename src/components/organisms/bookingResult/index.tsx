import { GridAtom, ContainerAtom } from "../../atoms";
import ResultBottomMolecule from "../../molecules/bookingResultBottom";
import ResultTopMolecule from "../../molecules/bookingResultTop";

export const BookingResultOrganism = () => {
  return (
    <ContainerAtom>
      <GridAtom gap={10} justifyContent="center" alignItems="center">
        <ResultTopMolecule />
        <ResultBottomMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default BookingResultOrganism;
