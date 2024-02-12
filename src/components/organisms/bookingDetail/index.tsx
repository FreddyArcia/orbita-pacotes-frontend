import {
  ContainerAtom,
} from "../../atoms";
import { BookingDetailMolecule } from "../../molecules/bookingDetail";

export const BookingDetailOrganism = () => {
  return (
    <ContainerAtom>
      <BookingDetailMolecule />
    </ContainerAtom>
  );
};

export default BookingDetailOrganism