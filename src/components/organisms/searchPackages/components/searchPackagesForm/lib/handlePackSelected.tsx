import { OptionAuto } from "../packagesInfo/fields/destination/components/autocomplete/AutocompleteAtom";
import { get_package_details } from "@/api/packages/filterAndSearch";
import { ProductDetailsResponse } from "@/api/packages/filterAndSearch/type";
import { clearStrings } from "@/utils";
import { DataTofieldsIt } from "../packagesInfo/type";
import { ApiResponsePackages } from "@/api/packages/type";

export const handlePackSelected = (
  data: OptionAuto | null,
  setDataToFields: React.Dispatch<React.SetStateAction<DataTofieldsIt | null>>
): any => {
  setDataToFields((prev: DataTofieldsIt | null) => {
    return {
      ...prev,
      dataToExitPoint: null,
      dataToNights: null,
    };
  });
  if (data?.uuid_id) {
    get_package_details(data?.uuid_id!)
      .then((response: ApiResponsePackages) => {
        const newData = response.data as ProductDetailsResponse | string;
        if (typeof newData === "string") {
          setDataToFields((prev: DataTofieldsIt | null) => {
            return {
              ...prev,
              dataToExitPoint: null,
              dataToNights: null,
            };
          });
          return null;
        }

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

        const formatingNights = newData.package_details.nights.map(
          (item: number) => ({
            option: `# noites ${item}`,
            value: `${item}`,
          })
        );

        setDataToFields((pref: DataTofieldsIt | null) => {
          return {
            ...pref,
            dataPack: newData,
            dataToExitPoint: dataToExitPoint,
            dataToNights: formatingNights,
            dataSelected: {
              ...pref?.dataSelected,
              package_details: {
                ...pref?.dataSelected?.package_details,
                uuid_id: newData.package_details.uuid_id,
              },
            },
          };
        });
        return dataToExitPoint;
      })
      .catch((error) => console.error(error));
  }
};
