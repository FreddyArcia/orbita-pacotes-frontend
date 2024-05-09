import { GridAtom, TitleAtom } from "@/components/atoms";
// import DividingLineAtom from "@/components/atoms/dividingLine";
// import AccessTimeFilledOutlinedIcon from "@mui/icons-material/AccessTimeFilledOutlined";
// import FlightClassRoundedIcon from "@mui/icons-material/FlightClassRounded";
// import LuggageRoundedIcon from "@mui/icons-material/LuggageRounded";
// import LockRoundedIcon from "@mui/icons-material/LockRounded";

export const AccordionBottom = () => {
  return (
    <GridAtom
      p={4}
      style={{ background: "#F6F6F6" }}
      direction="row"
      gap={2}
      justifyContent="space-between"
    >
      <GridAtom gap={1} style={{ flex: 1, maxWidth: 1130, minWidth: 120 }}>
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
          <TitleAtom type="span">Porto (OPO)</TitleAtom>
          <TitleAtom type="span">Nº do voo: 1756</TitleAtom>
          <TitleAtom type="span">Classe: P</TitleAtom>
          <TitleAtom type="span">Terminal 3</TitleAtom>
        </GridAtom>
      </GridAtom>

      {/* <GridAtom gap={1} style={{ flex: 1, maxWidth: 390 }}>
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
        <GridAtom direction="row" gap={1} alignItems="stretsh">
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
        <GridAtom direction="row" gap={0}>
          <GridAtom style={{ flex: 1 }}>
            <IconTextAtom
              icon={<AccessTimeFilledOutlinedIcon />}
              label={"18h 20min"}
              className="Small"
              alignItems="center"
            />
          </GridAtom>
          <GridAtom style={{ flex: 1 }}>
            <IconTextAtom
              icon={<FlightClassRoundedIcon />}
              label={"classe T"}
              className="Small"
              alignItems="center"
            />
          </GridAtom>
          <GridAtom style={{ flex: 1 }}>
            <IconTextAtom
              icon={<LuggageRoundedIcon />}
              label={"1x20kg"}
              className="Small"
              alignItems="center"
            />
          </GridAtom>
          <GridAtom style={{ flex: 1 }}>
            <IconTextAtom
              icon={<LockRoundedIcon />}
              label={"Taxa Flexível"}
              className="Small"
              alignItems="center"
            />
          </GridAtom>
        </GridAtom>

        <DividingLineAtom
          orientation="h"
          style={{ background: "#397189", height: 1 }}
        />
      </GridAtom> */}
      <GridAtom gap={1} style={{ flex: 1, maxWidth: 1130 }}>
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
          <TitleAtom type="span">Marraquexe (RAK)</TitleAtom>
          <TitleAtom type="span">Nº do voo: 1756</TitleAtom>
          <TitleAtom type="span">Classe: P</TitleAtom>
          <TitleAtom type="span">Terminal 3</TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
