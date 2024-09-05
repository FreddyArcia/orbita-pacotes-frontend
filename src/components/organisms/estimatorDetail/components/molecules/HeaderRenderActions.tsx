import { navigateTo } from "@/utils";
import {
  DeactivateAction,
  DeleteAction,
  DuplicateAction,
  EditAction,
  GoToNotesAction,
  SelectStateAction,
} from "../atoms/actions";
import {
  ActionsListType,
  ActionsType,
  HeaderVariant,
} from "./header";
import { BudgetStatus } from "@/api/packages/collections/type";

export const HeaderRenderActions = ({
  currentState,
  actionsList,
  onCallBack,
}: {
  currentState: BudgetStatus;
  actionsList: ActionsListType;
  variant: HeaderVariant;
  onCallBack: (actionName: ActionsType, value?: BudgetStatus) => void;
}) => {
  return actionsList.map((action: ActionsType, index: number) => {
    switch (action) {
      case "select-state": {
        return (
          <SelectStateAction
            key={index + 1}
            currentState={currentState}
            onCallBack={(value) => onCallBack(action, value)}
          />
        );
      }
      case "go-to-notes": {
        return (
          <GoToNotesAction
            key={index + 1}
            onCallBack={() => onCallBack(action)}
          />
        );
      }
      case "edit": {
        return <EditAction key={index + 1} />;
      }
      case "duplicate": {
        return <DuplicateAction key={index + 1} />;
      }
      case "deactivate": {
        return <DeactivateAction key={index + 1} />;
      }
      case "delete": {
        return (
          <DeleteAction
            key={index + 1}
            action="delete-collection"
            onCallBack={() => {
              navigateTo("/estimator");
            }}
          />
        );
      }
    }
  });
};
