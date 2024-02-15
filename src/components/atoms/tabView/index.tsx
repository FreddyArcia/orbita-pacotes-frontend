import * as React from "react";
import Box from "@mui/material/Box";
import "./style.css";

interface TabViewAtomPropsIt {
  header: React.ReactNode;
  body: React.ReactNode;
}

export const TabViewAtom = ({ header, body }: TabViewAtomPropsIt) => {
  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>{header}</Box>
      <Box>{body}</Box>
    </Box>
  );
};
