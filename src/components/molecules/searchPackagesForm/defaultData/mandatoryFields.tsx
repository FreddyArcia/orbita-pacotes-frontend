import { FieldsDataIt } from "../../../../api/type";


export const mandatoryFields = ({
  destination,
  starting_date,
  exit_point,
  number_of_nights,
  distribution,
}: FieldsDataIt) => {
  if (destination && starting_date && exit_point && number_of_nights && distribution) {
    return true;
  } else {
    return false;
  }
};
