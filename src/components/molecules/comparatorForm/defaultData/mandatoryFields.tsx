import { ComparatorFormData } from "../../../organisms/comparatorForm";

export const mandatoryFields = ({
  hotel,
  country,
  region,
  checkInDate,
  checkOutDate,
}: ComparatorFormData) => {
  if (hotel && country && region && checkInDate && checkOutDate) {
    return true;
  } else {
    return false;
  }
};
