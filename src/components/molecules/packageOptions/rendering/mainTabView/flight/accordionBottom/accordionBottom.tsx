import { FlightDetails, PackageFlight } from "@/api/packages/type";
import { GridAtom, IconTextAtom, TitleAtom } from "@/components/atoms";
import { useMemo } from "react";
import DividingLineAtom from "@/components/atoms/dividingLine";
import AccessTimeFilledOutlinedIcon from "@mui/icons-material/AccessTimeFilledOutlined";
import FlightClassRoundedIcon from "@mui/icons-material/FlightClassRounded";
import LuggageRoundedIcon from "@mui/icons-material/LuggageRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";

export const AccordionBottom = ({
  flight,
  returnFlight,
}: {
  flight: PackageFlight;
  returnFlight?: boolean;
}) => {
  const flightDates = useMemo(() => {
    if (returnFlight) {
      return flight.outbound_flight;
    } else {
      return flight.inbound_flight;
    }
  }, [flight]);

  const handleData = (flightDates: FlightDetails) => {
    const landingData = flightDates.flight_dates.landing_data;
    const takeOffData = flightDates.flight_dates.take_off_data;
    const scales = flightDates.flight_dates.scales;

    return { landingData, takeOffData, scales };
  };

  const { landingData, takeOffData, scales } = handleData(flightDates);

  return (
    <GridAtom
      p={4}
      style={{ background: "#F6F6F6" }}
      direction="row"
      gap={4}
      justifyContent="space-between"
    >
      <GridAtom gap={1} style={{ flex: 2, minWidth: 100 }}>
        <TitleAtom
          type="h4"
          style={{
            background: "#fff",
            borderRadius: "5px",
            maxWidth: 126,
            width: "100%",
            padding: 2,
          }}
        >
          Origen
        </TitleAtom>
        <GridAtom gap={0.25}>
          <TitleAtom type="span">
            {landingData.location} ({landingData.airport_code})
          </TitleAtom>
          {landingData.flight_number && (
            <TitleAtom type="span">
              Nº do voo: {landingData.flight_number}
            </TitleAtom>
          )}
          <TitleAtom type="span">Classe: {flightDates.flight_class}</TitleAtom>
          {/* <TitleAtom type="span">Terminal 3</TitleAtom> */}
        </GridAtom>
      </GridAtom>

      {scales?.length! > 0 && (
        <GridAtom gap={1} style={{ flex: 4, minWidth: 300 }}>
          <TitleAtom
            type="h4"
            style={{
              background: "#fff",
              borderRadius: "5px",
              width: "100%",
              padding: 2,
            }}
          >
            Escalas
          </TitleAtom>
          <GridAtom direction="row">
            <GridAtom gap={1} style={{ flex: 1 }}>
              <TitleAtom
                type="span"
                style={{ background: "#EDEDEE", width: "100%", padding: 2 }}
              >
                Saída
              </TitleAtom>
              <GridAtom gap={0.75}>
                <GridAtom direction="row" alignItems="center">
                  <GridAtom style={{ flex: 1, maxWidth: 50 }}>
                    <TitleAtom type="span">
                      <strong> 11:00</strong>
                    </TitleAtom>
                  </GridAtom>
                  <GridAtom
                    direction="row"
                    style={{ flex: 1, marginTop: 2 }}
                    gap={0.25}
                  >
                    <TitleAtom type="span" style={{ fontSize: 12 }}>
                      qua
                    </TitleAtom>
                    <TitleAtom type="span" style={{ fontSize: 12 }}>
                      15/05/24
                    </TitleAtom>
                  </GridAtom>
                </GridAtom>
                <GridAtom gap={0.25}>
                  <TitleAtom type="span" style={{ fontSize: 12 }}>
                    (OPO) Porto
                  </TitleAtom>
                  <TitleAtom type="span" style={{ fontSize: 12 }}>
                    Francisco Sá Carneiro
                  </TitleAtom>
                </GridAtom>
              </GridAtom>
            </GridAtom>

            <GridAtom gap={1} style={{ flex: 1 }}>
              <TitleAtom
                type="span"
                style={{ background: "#EDEDEE", width: "100%", padding: 2 }}
              >
                Chegada
              </TitleAtom>
              <GridAtom gap={0.75}>
                <GridAtom direction="row" alignItems="center">
                  <GridAtom style={{ flex: 1, maxWidth: 50 }}>
                    <TitleAtom type="span">
                      <strong> 13:25</strong>
                    </TitleAtom>
                  </GridAtom>
                  <GridAtom
                    direction="row"
                    style={{ flex: 1, marginTop: 2 }}
                    gap={0.25}
                  >
                    <TitleAtom type="span" style={{ fontSize: 12 }}>
                      qua
                    </TitleAtom>
                    <TitleAtom type="span" style={{ fontSize: 12 }}>
                      15/05/24
                    </TitleAtom>
                  </GridAtom>
                </GridAtom>
                <GridAtom gap={0.25}>
                  <TitleAtom type="span" style={{ fontSize: 12 }}>
                    (LIS) Lisboa
                  </TitleAtom>
                  <TitleAtom type="span" style={{ fontSize: 12 }}>
                    Humberto Delgado
                  </TitleAtom>
                </GridAtom>
              </GridAtom>
            </GridAtom>
          </GridAtom>

          <DividingLineAtom
            orientation="h"
            style={{ background: "#397189", height: 1 }}
          />
          <GridAtom direction="row" gap={1} alignItems="stretch">
            <GridAtom gap={1} style={{ flex: 1, width: "100%" }}>
              <TitleAtom type="span" style={{ fontSize: 12 }}>
                Turkish Airlines
              </TitleAtom>
            </GridAtom>

            <DividingLineAtom />

            <GridAtom gap={1} style={{ flex: 1, width: "100%" }}>
              <TitleAtom
                type="span"
                style={{ fontSize: 12, textAlign: "center", width: "100%" }}
              >
                Nº do voo: 1756
              </TitleAtom>
            </GridAtom>

            <DividingLineAtom />

            <GridAtom gap={1} style={{ flex: 1, width: "100%" }}>
              <TitleAtom
                type="span"
                style={{ fontSize: 12, textAlign: "right", width: "100%" }}
              >
                Terminal 3
              </TitleAtom>
            </GridAtom>
          </GridAtom>
          <DividingLineAtom
            orientation="h"
            style={{ background: "#397189", height: 1 }}
          />
          <GridAtom direction="row" gap={1}>
            {scales![0]?.flight_time && <GridAtom style={{ flex: 1, minWidth: 90 }}>
              <IconTextAtom
                icon={<AccessTimeFilledOutlinedIcon />}
                label={scales![0].flight_time}
                className="Small"
                alignItems="flex-start"
              />
            </GridAtom>}
            {scales![0]?.flight_class &&<GridAtom style={{ flex: 1, minWidth: 90 }}>
              <IconTextAtom
                icon={<FlightClassRoundedIcon />}
                label={"classe T"}
                className="Small"
                alignItems="flex-start"
              />
            </GridAtom>}
            {scales![0]?.baggage_weight && (
              <GridAtom style={{ flex: 1, minWidth: 90 }}>
                <IconTextAtom
                  icon={<LuggageRoundedIcon />}
                  label={scales![0].baggage_weight}
                  className="Small"
                  alignItems="flex-start"
                />
              </GridAtom>
            )}
            {scales![0]?.kind_flight_fare && <GridAtom style={{ flex: 1, minWidth: 90 }}>
              <IconTextAtom
                icon={<LockRoundedIcon />}
                label={scales![0].kind_flight_fare}
                className="Small"
                alignItems="flex-start"
              />
            </GridAtom>}
          </GridAtom>

          <DividingLineAtom
            orientation="h"
            style={{ background: "#397189", height: 1 }}
          />
        </GridAtom>
      )}

      <GridAtom gap={1} style={{ flex: 2, minWidth: 100 }}>
        <TitleAtom
          type="h4"
          style={{
            background: "#fff",
            borderRadius: "5px",
            maxWidth: 126,
            width: "100%",
            padding: 2,
          }}
        >
          Destino
        </TitleAtom>
        <GridAtom gap={0.25}>
          <TitleAtom type="span">
            {takeOffData.location} ({takeOffData.airport_code})
          </TitleAtom>
          {takeOffData.flight_number && (
            <TitleAtom type="span">
              Nº do voo: {takeOffData.flight_number}
            </TitleAtom>
          )}
          <TitleAtom type="span">Classe: {flightDates.flight_class}</TitleAtom>
          {/* <TitleAtom type="span">Terminal 3</TitleAtom> */}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
