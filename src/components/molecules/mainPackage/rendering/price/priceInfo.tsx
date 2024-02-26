import { ButtonAtom, GridAtom, TitleAtom } from "../../../../atoms";

export interface PriceInfo {
  price: string;
  price_by_person: string;
  included_air_supplements: boolean;
}

interface PriceInfoProps {
  price_info: PriceInfo;
}

export const PriceInfo = ({ price_info }: PriceInfoProps) => {
  return (
    <GridAtom gap={4}>
      <GridAtom gap={4}>
        <TitleAtom type="h2">Preço</TitleAtom>
        <GridAtom gap={2}>
          <TitleAtom type="span">
            {price_info.price_by_person}€ por pessoa
          </TitleAtom>
          <GridAtom>
            <TitleAtom type="h1" style={{ fontSize: 32 }}>
              {price_info.price}€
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
            {price_info.included_air_supplements && (
              <TitleAtom
                type="span"
                style={{
                  fontSize: 12,
                  fontStyle: "italic",
                  color: "#78858C",
                }}
              >
                Suplementos Aéreos Incluídos
              </TitleAtom>
            )}
          </GridAtom>
        </GridAtom>
      </GridAtom>
      <ButtonAtom
        style={{ width: "100%" }}
        onClick={() => {
          console.log("\n[ Reservar ]\n");
        }}
      >
        Reservar
      </ButtonAtom>
    </GridAtom>
  );
};
