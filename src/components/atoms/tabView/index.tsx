import Box from "@mui/material/Box";
import "./style.css";
import { useState } from "react";
import { Tab, Tabs } from "@mui/material";
import { CustomTabPanel } from "./utils/customTabPanel";

interface TabViewAtomPropsIt {
  header: React.ReactNode;
  body: React.ReactNode;
}
export type TabViewDataType = {
  id: number;
  header: string;
  body: React.ReactNode;
};
interface TabViewAtomV2 {
  style?: React.CSSProperties;
  ariaLabel: string;
  indexInit: number;
  data: Array<TabViewDataType>;
  onCallBack?: (value: number) => void;
}

function a11yProps(index: number, ariaLabel: string) {
  return {
    id: `${ariaLabel}-${index}`,
    "aria-controls": `${ariaLabel}-${index}`,
  };
}

export const TabViewAtom = ({ header, body }: TabViewAtomPropsIt) => {
  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>{header}</Box>
      <Box>{body}</Box>
    </Box>
  );
};

export const TabViewAtomV2 = ({
  style,
  ariaLabel,
  data,
  indexInit,
  onCallBack,
}: TabViewAtomV2) => {
  const [value, setValue] = useState(indexInit);
  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
    onCallBack && onCallBack(newValue);
  };
  return (
    <Box
      sx={{
        ...style,
        width: "100%",
        flex: 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={value} onChange={handleChange} aria-label={ariaLabel}>
          {data.map((item, inx) => (
            <Tab
              key={inx + 1}
              label={item.header}
              {...a11yProps(inx, ariaLabel)}
            />
          ))}
        </Tabs>
      </Box>
      <Box>
        {data.map((item, inx) => (
          <CustomTabPanel key={inx + 1} value={value} index={inx}>
            {item.body}
          </CustomTabPanel>
        ))}
      </Box>
    </Box>
  );
};
