import { OptionsSelectAtomIt } from "@/components/atoms";
import { OptionAuto } from "../packagesInfo/destinationField/components/autocomplete/AutocompleteAtom";
import { product_details } from "@/api/packages/filterAndSearch";
import {
  BaseResponseOP,
  ProductDetailsResponse,
} from "@/api/packages/filterAndSearch/type";
import { clearStrings } from "@/utils";

export const handlePackSelected = (
  data: OptionAuto | null,
  setDataToExitPoint: React.Dispatch<
    React.SetStateAction<OptionsSelectAtomIt[] | null>
  >,
  setDataToNights: React.Dispatch<
  React.SetStateAction<OptionsSelectAtomIt[] | null>
>,
  setPackSelected: React.Dispatch<React.SetStateAction<ProductDetailsResponse | null>>
): any => {
  console.log("[handlePackSelected]", data);

  setDataToExitPoint(null);
  setDataToNights(null);
  product_details(data?.uuid_id!)
    .then((response: BaseResponseOP) => {
      const newData = response.data as ProductDetailsResponse | string;
      
      console.log("[product_details]", newData);
      if (typeof newData === "string") {
        setDataToExitPoint(null);
        setDataToNights(null);
        return null;
      }

      setPackSelected(newData)

      const uniqueOrigins: { [key: string]: boolean } = {};
      const dataToExitPoint = newData.check_in_dates
        .filter((item) => {
          const cleanOrigin = clearStrings(item.origin);
          if (!uniqueOrigins[cleanOrigin]) {
            uniqueOrigins[cleanOrigin] = true;
            return true;
          }
          return false;
        })
        .map((item) => ({
          option: item.origin,
          value: clearStrings(item.origin),
        }));

      setDataToExitPoint(dataToExitPoint);

      const formatingNights = newData.package_details.nights.map((item: number)=>({
        option: item.toString(),
        value: item,
      }) )

      setDataToNights(formatingNights)

      return dataToExitPoint
    })
    .catch((error) => console.error(error));
};
