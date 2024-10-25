import { Add } from "@mui/icons-material";
import { Accordion, AccordionDetails, AccordionSummary } from "@mui/material";
import React, { useEffect, useState } from "react";
import "./style.css";

type AccordionAtomType = {
  data: [{ id: string; header: React.ReactNode; content: React.ReactNode }];
  initialExpanded: boolean;
  expandIcon: React.ReactNode;
  style?: React.CSSProperties;
};

export const AccordionAtom = ({
  data,
  initialExpanded,
  expandIcon,
  style,
}: AccordionAtomType) => {
  const [expanded, setExpanded] = useState(initialExpanded);

  useEffect(() => {
    setExpanded(initialExpanded);
  }, [initialExpanded]);

  const renderItemsAccordion = () => {
    return data.map((item) => (
      <Accordion
        style={style}
        key={item.id}
        className="accordionAtom"
        expanded={expanded}
        onChange={() => setExpanded(!expanded)}
      >
        <AccordionSummary
          expandIcon={expandIcon ?? <Add />}
          aria-controls="panel1a-content"
          id="panel1a-header"
        >
          {item.header}
        </AccordionSummary>
        <AccordionDetails>{item.content}</AccordionDetails>
      </Accordion>
    ));
  };

  return <>{renderItemsAccordion()}</>;
};

export default AccordionAtom;
