import {
  DestinationApiResponse as DestinationAR,
  DestinationApiResponse,
  PackagesDestination,
} from "@/api/packages/detinationField/type";
import List from "./components/list";
import { CustomTabPanel } from "@/components/atoms/tabView/utils/customTabPanel";

interface BodyListIt {
  value: any;
  data?: DestinationApiResponse[];
  setValue: any;
  setAnchorEl: (anchorEl: null | HTMLElement) => any;
}

export const BodyList = ({
  value,
  data,
  setValue,
  setAnchorEl,
}: BodyListIt) => {
  const handlePackageSelected = (value: PackagesDestination) => {
    setValue(value);
    setAnchorEl(null);
  };

  if (data) {
    return (
      <div className="BodyList">
        {data.map((data: DestinationAR, index: number) => {
          return (
            <CustomTabPanel value={value} index={index} key={data.id}>
              <List
                dropdownData={data.countries}
                itemSelected={(value: PackagesDestination) => {
                  handlePackageSelected(value);
                }}
              />
            </CustomTabPanel>
          );
        })}
      </div>
    );
  }
};
