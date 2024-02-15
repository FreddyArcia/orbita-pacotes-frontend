import { GridAtom, TitleAtom, DividingLineAtom } from "../../atoms";
import "./style.css";

export const SearchRecapMolecule = () => {
  let [checkin, checkout] = '1990/02/02 - 1990/02/02'.split(" - ");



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
          <TitleAtom type="h3">{'nombre del hotel'}</TitleAtom>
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
          <TitleAtom type="h3">{'dirección del local'}</TitleAtom>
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
          <TitleAtom type="h3">{'N/A'}</TitleAtom>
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
          <TitleAtom type="h3">{'...'}</TitleAtom>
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
          <TitleAtom type="h3">{'...'}</TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default SearchRecapMolecule;
