import { FormDataAtom } from "@/store/packages/formDataAtom";

export const mandatoryFields = (formData: FormDataAtom) => {
  if (
    formData?.destination &&
    formData?.starting_date &&
    formData?.exit_point &&
    formData?.number_of_nights &&
    formData?.distribution
  ) {
    return true;
  } else {
    return false;
  }
};
