import {
  GridAtom,
  DividingLineAtom,
  ContainerAtom,
  TitleAtom,
  ButtonAtom,
} from "../../atoms";
import { SearchDetailsMolecule } from "../../molecules";
import { useEffect, useMemo, useState } from "react";
import { FullPackageData } from "@/api/packages/type";
import { RecommendedPackOrganism } from "./components/recommendedPack";
import { IconGoBack } from "@/components/atoms/iconGoBack";
import { useParams } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { useSearchPackage } from "@/hooks/apiQueri/useSearchPackage";
import { useAtom } from "jotai";
import { packDataHistoryStore } from "@/store/packages/packDataHistoryAtom";
import {
  FlightInfo,
  HotelInfo,
  ServiceInfo,
} from "@/components/molecules/mainPackage/rendering";
import { formatNumberWithCommas } from "@/utils";
import { handlePackFullPrice } from "@/api/utils";
import { summarizeGuests } from "@/components/molecules/searchDetails/utils/summarizeGuests";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";
import "./style.css";

export const CustomPackageOrganisms = () => {
  const { uuid: request_uuid } = useParams();
  const [packDataHistory] = useAtom(packDataHistoryStore);
  const [openPackDataHistory, setOpenPackDataHistory] = useState(false);
  const [apiRespData, setApiRespData] = useState<FullPackageData | null>(null);
  const [loading, setLoading] = useState(false);
  const { handleSearchPackage } = useSearchPackage();

  if (!request_uuid) return;

  const fullDataForJotai: FullPackageData = useMemo(() => {
    if (apiRespData) {
      return JSON.parse(JSON.stringify(apiRespData));
    }
  }, [apiRespData]);

  useEffect(() => {
    if (!apiRespData) {
      setLoading(true);
      handleSearchPackage({ request_uuid: request_uuid })
        .then((response) => {
          if (response) {
            const data = response as FullPackageData;
            setApiRespData(data);
          }
        })
        .finally(() => setLoading(false));
    }
  }, []);

  const guestNumber: number = packDataHistory?.package_search
    ?.availability_request.distributions
    ? summarizeGuests(
        packDataHistory?.package_search?.availability_request.distributions,
        false
      )
    : 0;

  const priceH = useMemo(() => {
    return packDataHistory ? handlePackFullPrice(packDataHistory) : null;
  }, [packDataHistory]);

  useEffect(() => {
    console.log(packDataHistory);
  }, [packDataHistory]);

  const devMode = import.meta.env.MODE === "development";

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2} p_xs={1}>
        <GridAtom>
          <TitleAtom
            startIcon={loading ? <CircularProgress /> : <IconGoBack url="/" />}
            type="h1"
          >
            Resultados de pesquisa
          </TitleAtom>
        </GridAtom>

        {fullDataForJotai && (
          <SearchDetailsMolecule data={fullDataForJotai.package_search!} />
        )}
        {fullDataForJotai && <DividingLineAtom orientation="h" />}
        <RecommendedPackOrganism
          request_uuid={request_uuid}
          fullDataForJotai={fullDataForJotai}
          apiRespData={apiRespData}
        />
      </GridAtom>
      {packDataHistory && (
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
      )}
    </ContainerAtom>
  );
};

export default CustomPackageOrganisms;
