import styled, { css } from "styled-components";
interface TabProps {
  active: boolean;
}
export const Tab = styled.button<TabProps>`
  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 400;
  cursor: pointer;
  background: transparent;
  border: none;
  outline: none;
  transition: background-color 0.3s ease;
  border-bottom: 3px solid transparent; // Add this to maintain consistent height
  height: 100%;
  white-space: nowrap;
  padding: 4px 8px;

  &:hover {
    border-bottom: 2px solid #ebedee;
  }

  ${({ active }) =>
    active &&
    css`
      font-weight: bold;
      border-bottom: 2px solid #5ebbe3 !important;
      color: #171f23;
    `}
`;
export const TabContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 48px;
  overflow: hidden;
  padding: 8px 16px;
  gap: 8px;
  width: auto;
  min-height: 48px;
  flex-flow: wrap;
`;

export const ButtonContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0px;
`;