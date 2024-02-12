import {
  GridAtom,
  TitleAtom,
  ButtonAtom,
  IconTextAtom,
  ParagraphAtom,
  DividingLineAtom,
  HotelOperatorAndStarsAtom,
} from "../../atoms";
import TestImag from "../../../assets/testResources/testImg.webp";
import calendarIconV2 from "../../../assets/icons/calendarIconV2.svg";
import pingIcon from "../../../assets/icons/pingIcon.svg";
import coffeeCupIcon from "../../../assets/icons/coffeeCupIcon.svg";
import { Box, Tab, Tabs } from "@mui/material";
import { useEffect, useState } from "react";
import { navigateTo } from "../../../utils";
import "./style.css";
import { useAtom } from "jotai";
import { comparatorDataAtom } from "../../../store";
import { hotelSelectedDataAtom } from "../../../store/hotelSelectedAtom";
import { scrollToTop } from "../../../hooks/useScrolling";
import EditRoomDistMolecule from "./editRoomDistribution";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: Readonly<TabPanelProps>) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <GridAtom p={2} nameClass="customTabPanel">
          {children}
        </GridAtom>
      )}
    </div>
  );
}

function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export const numberOfNights = (checkinCheckout: string) => {
  const [startDate, endDate] = checkinCheckout.split(" - ");

  const startDateObj = new Date(startDate.split("/").reverse().join("-"));
  const endDateObj = new Date(endDate.split("/").reverse().join("-"));

  const startTimestamp = startDateObj.getTime();
  const endTimestamp = endDateObj.getTime();

  const diffInMs = endTimestamp - startTimestamp;

  return diffInMs / (1000 * 60 * 60 * 24);
};

export const OperatorDetailMolecule = () => {
  const [comparatorData] = useAtom(comparatorDataAtom);

  const [hotelSelectedData] = useAtom(hotelSelectedDataAtom);

  const [editRooms, setEditRooms] = useState(false);

  const [value, setValue] = useState(0);

  const handleChange = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const htmlString = (textBox: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(textBox, "text/html");
    return doc.body.textContent ?? "";
  };

  const nights = numberOfNights(comparatorData.checkinCheckout);

  useEffect(() => {
    if (hotelSelectedData.operator.length <= 0) {
      console.log("[OperatorDetailMolecule comparatorData]", comparatorData);
      navigateTo("/result");
    } else {
      console.log(
        "[OperatorDetailMolecule hotelSelectedData]",
        hotelSelectedData
      );
    }
    localStorage.setItem(
      "hotelSelectedData",
      JSON.stringify(hotelSelectedData)
    );
  }, [hotelSelectedData]);

  return (
    <GridAtom direction="row" nameClass="operatorDetailMolecule">
      <GridAtom nameClass="leftBox" direction="row" gap={3}>
        <GridAtom lg={2.8} md={2.7} sm={12} nameClass="referenceImage">
          <img
            src={
              hotelSelectedData.hotel.image.length > 0
                ? hotelSelectedData.hotel.image
                : TestImag
            }
            alt="IMG Operator Detail"
          />
        </GridAtom>

        <GridAtom lg={7} md={5} sm={7} gap={2} nameClass="dataContainer">
          <HotelOperatorAndStarsAtom
            useTag={true}
            tagLabel={hotelSelectedData.operator}
            starsCuantity={hotelSelectedData.hotel.stars}
            title={hotelSelectedData.hotel.hotel_name}
          />
          <IconTextAtom
            icon={pingIcon}
            label={hotelSelectedData.hotel.localization}
          />
          <IconTextAtom
            icon={calendarIconV2}
            label={`${comparatorData.checkinCheckout} (${numberOfNights(
              comparatorData.checkinCheckout
            )} Noites)`}
          />
          <span className="cancelamentoDate">
            {hotelSelectedData.cancellationDate
              ? `Cancelamento até ${hotelSelectedData.cancellationDate}`
              : "Não reembolsável"}
          </span>
          <IconTextAtom icon={coffeeCupIcon} label={hotelSelectedData.pensao} />
        </GridAtom>

        <GridAtom>
          <Box sx={{ width: "100%" }}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label="basic tabs example"
                className="ODMTabs"
              >
                <Tab label="Quartos" {...a11yProps(0)} />
                <Tab label="Descrição" {...a11yProps(1)} />
              </Tabs>
            </Box>

            <CustomTabPanel value={value} index={0}>
              <EditRoomDistMolecule
                editRooms={editRooms}
                setEditRooms={setEditRooms}
              />
            </CustomTabPanel>

            <CustomTabPanel value={value} index={1}>
              <ParagraphAtom>
                {htmlString(hotelSelectedData.hotel.description)}
              </ParagraphAtom>
            </CustomTabPanel>
          </Box>
        </GridAtom>
      </GridAtom>

      <GridAtom nameClass="rightBox" gap={3}>
        <GridAtom nameClass="valueDataContainer">
          <GridAtom nameClass="valueData">
            <TitleAtom style={{ fontSize: 32, fontWeight: 500 }} type="h1">
              {hotelSelectedData.hotel.price.toFixed(2)} €
            </TitleAtom>
            <span
              style={{
                fontSize: 12,
                fontStyle: "italic",
                color: "#78858C",
              }}
            >
              IVA incluído
            </span>
          </GridAtom>
          <GridAtom gap={1}>
            <TitleAtom type="h4">{`${nights} Noites`}</TitleAtom>
            <TitleAtom type="h4">
              {`${(hotelSelectedData.hotel.price / nights).toFixed(2)}`} €/noite
            </TitleAtom>
          </GridAtom>
        </GridAtom>

        <DividingLineAtom orientation="h" />

        <GridAtom gap={1} nameClass="CTAContainer">
          <ButtonAtom
            onClick={() => {
              scrollToTop();
              navigateTo("/check_out");
            }}
          >
            Reservar
          </ButtonAtom>
          <ButtonAtom
            variant="outlined"
            onClick={() => {
              console.log("");
            }}
            className="linkStyle"
          >
            Reservar na Operadora
          </ButtonAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default OperatorDetailMolecule;
