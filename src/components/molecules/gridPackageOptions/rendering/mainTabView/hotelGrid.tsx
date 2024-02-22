import {
  ButtonAtom,
  CardAtom,
  DividingLineAtom,
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconAtom,
  IconTextAtom,
  ImgAtom,
  TitleAndActionBtnAtom,
  TitleAtom,
} from "../../../../atoms";
import TestImg from "../../../../../assets/testResources/testImg.webp";
// import bedIcon from "../../../../../assets/icons/bedIcon.svg";
import { useState, useEffect } from "react";
import { defautColDefs } from "../../data/defautColDefs";
import { testData } from "../../data/testData";
import defaultResultApi from "../../data/defaultResultApi.json";
import { GeneralTable } from "./generalTable";

export const HotelGrid = () => {
  const devMode = import.meta.env.MODE === "development";
  const [expandText, setExpandText] = useState<boolean>(false);
  const [rowData, setRowData] = useState(testData);

  const handleResearch = async () => {
    if (devMode) {
      return defaultResultApi;
    }
  };

  const onCellClicked = (params: any) => {
    console.log("[onCellClicked params]", params.node.selected);
  };

  const handleRowData = (data: any) => {
    return data?.map((item: any) => {
      return {
        id: item?.reserve_id,
        room_type: item?.reserve_created_at.split(" ")[0],
        regime: "Todo Incluído",
        total_price: item.price,
      };
    });
  };

  useEffect(() => {
    if (rowData) {
      handleResearch()
        .then((result: any) => {
          if (result.error) {
            setRowData([]);
            console.error("[api Error]", result);
          } else {
            setRowData(handleRowData(result));
            console.log("[api result]", result);
          }
        })
        .catch((err: any) => {
          console.error("[handleResearch api Error]", err);
        });
    }
  }, []);

  return (
    <GridAtom nameClass="TabViewItem" direction="row" gap={3}>
      <GridAtom>
        <br />
      </GridAtom>
      <GridAtom
        nameClass="PackageOptions_Sidebar"
        direction="row"
        style={{ flex: 1.5 }}
        alignItems="stretch"
      >
        <CardAtom>
          <GridAtom p={3}>
            GeneralTableContainer
            <TitleAndActionBtnAtom
              title="Filtrar Resultados"
              labelBtn="Limpar"
              clickCallBack={() => {
                console.log("[clickCallBack Filtrar HomeGrid]");
              }}
            />
          </GridAtom>
        </CardAtom>
      </GridAtom>
      <GridAtom
        nameClass="PackageOptions_Grid"
        direction="row"
        style={{ flex: 5 }}
        gap={2}
      >
        <CardAtom>
          <GridAtom direction="row" alignItems="stretch">
            <GridAtom direction="row" style={{ flex: 5 }} p={3} gap={5}>
              <GridAtom style={{ flex: 2 }}>
                <ImgAtom
                  url={TestImg}
                  alt="Hotel Img"
                  width={251}
                  height={168}
                />
              </GridAtom>
              <GridAtom gap={2} style={{ flex: 4 }}>
                <GridAtom gap={1}>
                  <HotelOperatorAndStarsAtom
                    useTag={false}
                    starsCuantity={5}
                    title={"Nombre del hotel"}
                  />
                  <p style={{ fontSize: 14 }}>
                    30 Avenue Moulay، Moulay R Chid، Gueliz Marrakech 40000,
                    Marrocos
                  </p>
                </GridAtom>
                <p
                  style={{
                    fontSize: 16,
                    maxHeight: expandText ? "initial" : 40,
                    overflow: "hidden",
                  }}
                  className="ExpandText"
                >
                  Localização - O moderno hotel urbano situa-se em frente ao
                  estádio Charlety perto do centro de congressos. Até ao centro
                  de Paris são apenas 20 minutos por meio de comboios urbanos
                  (RER) e os transportes públicos encontram-se a 500 metros. Até
                  ao aeroporto de Orly são cerca de 8 km.. Instalações - Este
                  hotel foi criado em 1978. Os hóspedes podem descontrair
                  confortavelmente num dos 277 quartos. As comodidades incluem
                  um restaurante, uma sala de refeições, um bar e uma sala de
                  conferências. Os hóspedes que viajem de automóvel poderão
                  deixá-lo na garagem (mediante taxa extra) ou no parque de
                  estacionamento.. Habitações - Nos quartos há ar condicionado e
                  uma casa de banho. Haverá também um cofre. Para umas férias
                  muito confortáveis haverá também ao dispor acesso à Internet,
                  um telefone e uma televisão. O estabelecimento oferece quartos
                  familiares e quartos para não-fumadores.
                </p>
                <ButtonAtom
                  style={{ padding: 0, lineHeight: 1 }}
                  className="linkStyle"
                  onClick={() => {
                    setExpandText(!expandText);
                  }}
                  variant="outlined"
                >
                  {expandText ? "Ver menos" : "Ver mais"}
                </ButtonAtom>
              </GridAtom>
            </GridAtom>
            <GridAtom
              style={{ flex: 1, background: "#397189" }}
              p={3}
              alignItems="center"
              justifyContent="center"
            >
              <TitleAtom type="h2" style={{ color: "#fff", fontWeight: 700 }}>
                1310.30 €
              </TitleAtom>
              <TitleAtom type="span" style={{ color: "#fff" }}>
                Selecionado
              </TitleAtom>
            </GridAtom>
          </GridAtom>

          <DividingLineAtom orientation="h" />

          <GridAtom>
            <GridAtom p={3} gap={1}>
              <IconTextAtom
                icon={<IconAtom color="#2B5769" icon={"bed"} />}
                alignItems="center"
                labelNode={
                  <strong style={{ color: "#2B5769" }}>Quarto 1</strong>
                }
                big
              />
              <DividingLineAtom orientation="h" />
            </GridAtom>
            <GeneralTable
              mainColDefs={defautColDefs()}
              rowData={rowData ?? []}
              onCellClicked={onCellClicked}
              tableStyle="list"
              onlyOne
            />
          </GridAtom>

          <GridAtom>
            <GridAtom p={3} gap={1}>
              <IconTextAtom
                icon={<IconAtom color="#2B5769" icon={"bed"} />}
                alignItems="center"
                labelNode={
                  <strong style={{ color: "#2B5769" }}>Quarto 2</strong>
                }
                big
              />
              <DividingLineAtom orientation="h" />
            </GridAtom>
            <GeneralTable
              mainColDefs={defautColDefs()}
              rowData={rowData ?? []}
              onCellClicked={onCellClicked}
              tableStyle="list"
              onlyOne
            />
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
