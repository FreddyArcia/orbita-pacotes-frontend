import List from "./components/list";
import { CustomTabPanel } from "@/components/atoms/tabView/utils/customTabPanel";
import { Continent, Destinations } from "@/api/packages/filterAndSearch/type";

interface BodyListIt {
  value: any;
  data?: Array<Continent>;
  setAnchorEl: (anchorEl: null | HTMLElement) => any;
  onCallBack: (data: Destinations) => void;
}

export const BodyList = ({
  value,
  data,
  setAnchorEl,
  onCallBack,
}: BodyListIt) => {
  const handleCallBack = (data: Destinations) => {
    onCallBack(data);
    setAnchorEl(null);
  };
  if (data) {
    return (
      <div className="BodyList">
        {data.map((data: Continent, index: number) => {
          return (
            <CustomTabPanel value={value} index={index} key={index + 1}>
              <List
                onCallBack={handleCallBack}
                dropdownData={data.destinations}
              />
            </CustomTabPanel>
          );
        })}
      </div>
    );
  }
};
