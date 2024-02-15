import { ComparatorFormData } from "../../../organisms/comparatorForm-Old";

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
