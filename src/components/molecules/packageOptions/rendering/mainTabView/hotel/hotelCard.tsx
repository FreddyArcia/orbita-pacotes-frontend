import {
  ButtonAtom,
  CardAtom,
  DividingLineAtom,
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconAtom,
  IconTextAtom,
  ImgAtom,
  TitleAtom,
} from "../../../../../atoms";
import TestImg from "../../../../../../assets/testResources/testImg.webp";

import { GeneralTable } from "../generalTable";
import { useState } from "react";
import { defautColDefs } from "../../../data/defautColDefs";
import { Distributions, Hotels } from "../../../../mainPackage/rendering";

export interface HotelCardProps {
  hotels: Hotels[];
}

export const HotelCard = ({ hotels }: HotelCardProps) => {
  const [expandText, setExpandText] = useState<boolean>(false);



  const onCellClicked = (params: any) => {
    console.log("[onCellClicked params]", params.node.selected);
  };





  return (
    <GridAtom gap={4}>
      {hotels.map((hotel: Hotels) => {
        return (
          <CardAtom key={hotel.id}>
            <GridAtom
              nameClass="HotelGrid_HeaderCard"
              direction="row"
              alignItems="stretch"
            >
              <GridAtom direction="row" style={{ flex: 5 }} p={3} gap={5}>
                <GridAtom style={{ flex: 2 }}>
                  <ImgAtom
                    url={hotel.image.length !== 0 ? hotel.image : TestImg}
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
                      title={hotel.hotel_name}
                    />
                    <p style={{ fontSize: 14 }}>{hotel.hotel_address}</p>
                  </GridAtom>
                  <p
                    style={{
                      fontSize: 16,
                      maxHeight: expandText ? "initial" : 40,
                      overflow: "hidden",
                    }}
                    className="ExpandText"
                  >
                    {hotel.hotel_description}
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

            {hotel.distributions.map(
              (distribution: Distributions, index: number) => {
                return (
                  <GridAtom
                    nameClass="HotelGrid_BodyCard_Room"
                    key={distribution.id}
                  >
                    <GridAtom p={3} gap={1}>
                      <IconTextAtom
                        icon={<IconAtom color="#2B5769" icon={"bed"} />}
                        alignItems="center"
                        labelNode={
                          <strong style={{ color: "#2B5769" }}>
                            Quarto {index + 1}
                          </strong>
                        }
                        big
                      />
                      <DividingLineAtom orientation="h" />
                    </GridAtom>
                    <GeneralTable
                      mainColDefs={defautColDefs()}
                      rowData={distribution.rooms ?? []}
                      onCellClicked={onCellClicked}
                      tableStyle="list"
                      onlyOne
                    />
                  </GridAtom>
                );
              }
            )}
          </CardAtom>
        );
      })}
    </GridAtom>
  );
};
