import List from "./components/list";
import { CustomTabPanel } from "@/components/atoms/tabView/utils/customTabPanel";
import {
  Continent,
  Destinations,
  Packages,
} from "@/api/packages/filterAndSearch/type";

interface BodyListIt {
  value: any;
  data?: Array<Continent>;
  setValue: any;
  setAnchorEl: (anchorEl: null | HTMLElement) => any;
  callBack: (data: Destinations) => void;
}

export const BodyList = ({
  value,
  data,
  setValue,
  setAnchorEl,
  callBack,
}: BodyListIt) => {
  const handlePackageSelected = (value: Packages) => {
    setValue(value);
    setAnchorEl(null);
  };
  const handleCallBack = (data: Destinations) => {
    callBack(data);
  };
  if (data) {
    return (
      <div className="BodyList">
        {data.map((data: Continent, index: number) => {
          return (
            <CustomTabPanel value={value} index={index} key={index + 1}>
              <List
                callback={handleCallBack}
                dropdownData={data.destinations}
                itemSelected={(value: Packages) => {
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
