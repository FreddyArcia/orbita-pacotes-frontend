import styled from "styled-components";
import { ICellRendererParams } from "ag-grid-community";
import CreateRoundedIcon from "@mui/icons-material/CreateRounded";
import "./style.css";
import {
  GridAtom,
  TitleAtom,
  RoomDistributionAndPensionAtom,
} from "../../atoms";

// Styled-components definitions
const FullWidthPanel = styled.div`
  --ag-line-height: 60px;
  height: 100%;
  width: 100%;
`;

const FlexContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  align-items: center;
  height: var(--ag-line-height);
  width: 100%;
  overflow: hidden;
  padding: 5px 0px;
`;

const Item = styled.div`
  flex: 1;
  min-width: 0;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  align-items: center;
  padding-left: var(--ag-cell-horizontal-padding);
  padding-right: var(--ag-cell-horizontal-padding);
`;

// Define prop types for the styled component
interface SummaryContainerProps {
  isOpen: boolean;
}

const SummaryContainer = styled.div<SummaryContainerProps>`
  max-height: ${({ isOpen }) => (isOpen ? "1000px" : "0")};
  overflow: hidden;
  transition: max-height 0.3s ease-in-out;
  background-color: #f6f6f6;
  padding: 24px 48px;
  height: calc(100% - var(--ag-line-height));
`;

export default ({ context, node }: ICellRendererParams) => {
  const actionIcon = () => <CreateRoundedIcon style={{ color: "#4992B1" }} />;

  const toggleSummary = () => {
    context.toggleRowSummary(node.id);
  };

  const isSummaryVisible = context.expandedRows.has(node.id);

  return (
    <FullWidthPanel>
      <FlexContainer>
        <Item
          style={{ cursor: "pointer", maxWidth: 55 }}
          onClick={toggleSummary}
        >
          {actionIcon()}
        </Item>
        <Item style={{ maxWidth: 120 }}>{node.data.date}</Item>
        <Item>{node.data.refCode}</Item>
        <Item>{node.data.hotel}</Item>
        <Item>{node.data.local}</Item>
        <Item>{node.data.price}</Item>
        <Item>{node.data.checkinCheckout}</Item>
        <Item>{node.data.cancellationDate}</Item>
      </FlexContainer>
      <SummaryContainer isOpen={isSummaryVisible}>
        <GridAtom direction="row" nameClass="extraRowCustom" gap={3}>
          <GridAtom xs={5} gap={1} nameClass="internalCart">
            <TitleAtom type={"h3"}>Quartos</TitleAtom>
            <GridAtom nameClass="contentData" direction="row">
              <RoomDistributionAndPensionAtom styleType={2} />
            </GridAtom>
          </GridAtom>
          <GridAtom xs={3} gap={1} nameClass="internalCart">
            <TitleAtom type={"h3"}>Tipo de Alojamento</TitleAtom>
            <GridAtom nameClass="contentData" direction="row">
              <p>Descrição do tipo de alojamento pesquisado</p>
            </GridAtom>
          </GridAtom>
          <GridAtom xs={2} gap={1} nameClass="internalCart">
            <TitleAtom type={"h3"}>Pensão</TitleAtom>
            <GridAtom nameClass="contentData" direction="row">
              <p>{node.data.pen}</p>
            </GridAtom>
          </GridAtom>
          <GridAtom xs={2} gap={1} nameClass="internalCart">
            <TitleAtom type={"h3"}>Tipo de reserva</TitleAtom>
            <GridAtom nameClass="contentData" direction="row">
              <p>Económica</p>
            </GridAtom>
          </GridAtom>
        </GridAtom>
      </SummaryContainer>
    </FullWidthPanel>
  );
};
