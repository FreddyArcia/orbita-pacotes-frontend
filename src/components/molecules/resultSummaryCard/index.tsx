import {
  CardAtom,
  DividingLineAtom,
  GridAtom,
  TitleAndActionBtnAtom,
  TitleAtom,
} from "../../atoms";
import { FlightInfo } from "./rendering";
import testData from './data/test.json'

export const ResultSummaryCardMolecule = () => {

  return (
    <GridAtom gap={3} direction="row" style={{ padding: "0 0 64px 0" }}>
      <TitleAtom type="h2">Recomendações por Operador</TitleAtom>
      <GridAtom direction="row" gap={2}>
        <CardAtom>
          <GridAtom
            direction="row"
            justifyContent="space-between"
            alignItems="stretch"
          >
            <GridAtom style={{ flex: 1 }}>
              <TitleAndActionBtnAtom
                title="Hotel"
                labelBtn="Alterar"
                clickCallBack={() => {
                  console.log("[clickCallBack Alterar]");
                }}
              />
            </GridAtom>
            <DividingLineAtom />
            <GridAtom style={{ flex: 2 }}>
              <FlightInfo {...testData}/>
            </GridAtom>
            <DividingLineAtom />
            <GridAtom style={{ flex: 1 }}>
              <GridAtom p={2}>
                <TitleAtom type="h2">Serviços Incluídos</TitleAtom>
              </GridAtom>
            </GridAtom>
            <DividingLineAtom />
            <GridAtom style={{ flex: 1 }}>
              <GridAtom p={2}>
                <TitleAtom type="h2">Preço</TitleAtom>
              </GridAtom>
            </GridAtom>
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default ResultSummaryCardMolecule;
