import { useEffect } from "react";
import { GridAtom, TitleAtom, DividingLineAtom } from "../../atoms";
import "./style.css";
import { useAtom } from "jotai";
import { comparatorDataAtom } from "../../../store";
import { navigateTo } from "../../../utils";

export const SearchRecapMolecule = () => {
  const [comparatorData] = useAtom(comparatorDataAtom);
  let [checkin, checkout] = comparatorData.checkinCheckout.split(" - ");

  useEffect(() => {
    if (!comparatorData.hotel) {
      navigateTo("/");
    }
  }, [comparatorData]);

  return (
    <GridAtom gap={3}>
      <TitleAtom type="h2">Detalhes da Pesquisa</TitleAtom>
      <GridAtom direction="row" nameClass="searchRecapMolecule">
        <GridAtom
          lg={0.8}
          md={3.45}
          sm={5}
          gap={0.5}
          style={{ minWidth: 115 }}
          direction="column"
        >
          <TitleAtom type="h6">Hotel</TitleAtom>
          <TitleAtom type="h3">{comparatorData.hotel}</TitleAtom>
        </GridAtom>
        <DividingLineAtom />
        <GridAtom
          lg={0.8}
          md={3.45}
          sm={5}
          gap={0.5}
          style={{ minWidth: 148 }}
          direction="column"
        >
          <TitleAtom type="h6">Local</TitleAtom>
          <TitleAtom type="h3">{comparatorData.local}</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noSm" />
        <GridAtom
          lg={0.1}
          md={3.45}
          sm={5}
          gap={0.5}
          style={{ minWidth: 130 }}
          direction="column"
        >
          <TitleAtom type="h6">Pensão</TitleAtom>
          <TitleAtom type="h3">{comparatorData.pensao.length > 0 ? comparatorData.pensao : 'N/A'}</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noMd" />
        <GridAtom
          lg={0.1}
          md={3.45}
          sm={5}
          gap={0.5}
          style={{ minWidth: 80 }}
          direction="column"
        >
          <TitleAtom type="h6">Reserva</TitleAtom>
          <TitleAtom type="h3">{comparatorData.reserva}</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noSm" />
        <GridAtom
          lg={0.1}
          md={3.45}
          sm={5}
          gap={0.5}
          style={{ minWidth: 91 }}
          direction="column"
        >
          <TitleAtom type="h6">Check-in</TitleAtom>
          <TitleAtom type="h3">{checkin}</TitleAtom>
        </GridAtom>
        <DividingLineAtom />
        <GridAtom
          lg={0.1}
          md={3.45}
          sm={5}
          gap={0.5}
          style={{ minWidth: 91 }}
          direction="column"
        >
          <TitleAtom type="h6">Check-out</TitleAtom>
          <TitleAtom type="h3">{checkout}</TitleAtom>
        </GridAtom>
        <DividingLineAtom className="noMd noSm" />
        <GridAtom
          lg={2.5}
          md={12}
          gap={0.5}
          style={{ minWidth: 130 }}
          direction="column"
        >
          <TitleAtom type="h6">Distribuição</TitleAtom>
          <TitleAtom type="h3">{comparatorData.distribuicao}</TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default SearchRecapMolecule;
