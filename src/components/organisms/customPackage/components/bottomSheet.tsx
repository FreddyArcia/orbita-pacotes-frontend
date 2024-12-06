import { handlePackFullPrice } from "@/api/utils";
import {
  ButtonAtom,
  DividingLineAtom,
  GridAtom,
  TitleAtom,
} from "@/components/atoms";
import {
  FlightInfo,
  HotelInfo,
  ServiceInfo,
} from "@/components/molecules/mainPackage/rendering";
import { summarizeGuests } from "@/components/molecules/searchDetails/utils/summarizeGuests";
import { packDataHistoryStore } from "@/store/packages/packDataHistoryAtom";
import { formatNumberWithCommas } from "@/utils";

import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";
import { useAtom } from "jotai";
import { useMemo, useState } from "react";

export const BottomSheet = () => {
  const devMode = import.meta.env.MODE === "development";
  const [packDataHistory] = useAtom(packDataHistoryStore);
  const [openPackDataHistory, setOpenPackDataHistory] = useState(false);
  
  const guestNumber: number = useMemo(
    () =>
      packDataHistory?.package_search?.availability_request.distributions
        ? summarizeGuests(
            packDataHistory?.package_search?.availability_request.distributions,
            false
          )
        : 0,
    [packDataHistory]
  );

  const priceH = useMemo(() => {
    return packDataHistory ? handlePackFullPrice(packDataHistory) : null;
  }, [packDataHistory]);

  if (!packDataHistory) return;

  return (
    <GridAtom className={`packDataHistoryFixed ${devMode ? "" : "prod"}`}>
      <GridAtom
        style={{
          background: "#fff",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          borderRadius: "12px 12px 0 0",
          top: -36,
          right: 0,
          maxWidth: "calc(100%)",
          height: 48,
          zIndex: 5,
          boxShadow: "0 -4px 8px rgba(10,10,10,.03) ",
          overflow: "hidden",
        }}
      >
        <ButtonAtom
          onClick={() => {
            setOpenPackDataHistory(!openPackDataHistory);
          }}
          style={{
            padding: 0,
            color: "#171F23",
            height: "100%",
            width: "100%",
            borderRadius: 0,
          }}
          adVariant="iconStyle"
        >
          Pacote guardado{" "}
          {openPackDataHistory ? (
            <KeyboardArrowDownRoundedIcon />
          ) : (
            <KeyboardArrowUpRoundedIcon />
          )}
        </ButtonAtom>
      </GridAtom>
      <GridAtom
        direction="row"
        alignItems="stretch"
        gap={1}
        style={{
          maxWidth: 1434,
          overflow: openPackDataHistory ? "auto" : "hidden",
          height: openPackDataHistory ? 340 : 0,
          transition: ".3s",
          paddingBottom: openPackDataHistory ? 40 : 0,
        }}
      >
        <GridAtom style={{ flex: 1, minWidth: 250, maxWidth: 380 }} p={1}>
          <HotelInfo
            hotel_stays={packDataHistory?.package_hotel.hotel_stays}
            onCallBack={() => {}}
            simple={true}
          />
        </GridAtom>

        <DividingLineAtom />

        <GridAtom style={{ flex: 2, minWidth: 191 }} p={1}>
          <FlightInfo
            package_flight={packDataHistory?.package_flight}
            onCallBack={() => {}}
            simple={true}
          />
        </GridAtom>

        <DividingLineAtom />

        <GridAtom style={{ flex: 1, minWidth: 250, maxWidth: 380 }} p={1}>
          <ServiceInfo
            package_services={packDataHistory?.package_services}
            allServicesInclided={true}
            onCallBack={() => {}}
          />
        </GridAtom>

        <DividingLineAtom />
        {priceH && (
          <GridAtom
            style={{
              flex: 1,
              minWidth: 160,
              maxWidth: 160,
            }}
            p={1}
          >
            <GridAtom style={{ flex: 1 }} gap={4}>
              <TitleAtom type="h2">Preço</TitleAtom>
              <GridAtom gap={2}>
                <GridAtom>
                  <TitleAtom type="h1" style={{ fontSize: 32 }}>
                    {formatNumberWithCommas(priceH.fullPrice)}€
                  </TitleAtom>
                  <TitleAtom
                    type="span"
                    style={{
                      fontSize: 12,
                      fontStyle: "italic",
                      color: "#78858C",
                    }}
                  >
                    <em>IVA incluído</em>
                  </TitleAtom>
                </GridAtom>
                <GridAtom gap={1}>
                  <TitleAtom type="span" style={{}}>
                    {formatNumberWithCommas(
                      Number((priceH.fullPrice / guestNumber).toFixed(2))
                    )}
                    € por pessoa
                  </TitleAtom>
                </GridAtom>
              </GridAtom>
            </GridAtom>
          </GridAtom>
        )}
      </GridAtom>
      <span
        style={{
          background: "linear-gradient(0deg, #fff, #ffffff00 90%)",
          width: "100%",
          height: 70,
          transition: ".4s",
          left: 0,
          bottom: 0,
          zIndex: 3,
          position: "absolute",
          cursor: "none",
          pointerEvents: "none",
        }}
      />
    </GridAtom>
  );
};
