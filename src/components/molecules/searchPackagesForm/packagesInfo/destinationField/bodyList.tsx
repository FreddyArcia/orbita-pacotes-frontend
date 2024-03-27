import { Box } from "@mui/material";

import { DestinationApiResponse as DestinationAR, DestinationApiResponse, PackagesDestination } from "@/api/packages/detinationField/type";
import List from "./components/list";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const CustomTabPanel = (props: Readonly<TabPanelProps>) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 1 }}>{children}</Box>}
    </div>
  );
};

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
    setValue(value)
    setAnchorEl(null)
  }

  if(data) {
    return (
      <div className="BodyList">
        {data.map((data: DestinationAR, index: number) => {
          return (
            <CustomTabPanel value={value} index={index} key={data.id}>
              <List dropdownData={data.countries} itemSelected={(value: PackagesDestination)=>{handlePackageSelected(value)}}/>
            </CustomTabPanel>
          )
        })}
      </div>
    )
  }
};
