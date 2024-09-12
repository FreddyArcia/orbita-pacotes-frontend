import { navigateTo } from "@/utils";
import {
  DeactivateAction,
  DeleteAction,
  DuplicateAction,
  EditAction,
  GoToNotesAction,
  SelectStateAction,
} from "../atoms/actions";
import { ActionsListType, ActionsType, HeaderVariant } from "./header";
import {
  BudgetStatus,
  GetCollectionsData,
} from "@/api/packages/collections/type";

export const HeaderRenderActions = ({
  data,
  actionsList,
  onCallBack,
}: {
  data: GetCollectionsData | null;
  actionsList: ActionsListType;
  variant: HeaderVariant;
  onCallBack: (actionName: ActionsType, value?: BudgetStatus) => void;
}) => {
  if (!data) {
    return;
  }
  const { collection_uuid, state } = data;
  return actionsList.map((action: ActionsType, index: number) => {
    switch (action) {
      case "select-state": {
        return (
          <SelectStateAction
            key={index + 1}
            uuid={collection_uuid!}
            currentState={state}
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
        return (
          <EditAction
            key={index + 1}
            data={data}
            onCallBack={() => onCallBack(action)}
          />
        );
      }
      case "duplicate": {
        return (
          <DuplicateAction
            key={index + 1}
            data={data}
            onCallBack={() => {
              navigateTo("/estimator");
            }}
          />
        );
      }
      case "deactivate": {
        if (state !== "inactive") {
          return (
            <DeactivateAction
              key={index + 1}
              uuid={collection_uuid}
              onCallBack={() => {
                navigateTo("/estimator");
              }}
            />
          );
        }
        return;
      }
      case "delete": {
        return (
          <DeleteAction
            uuid={collection_uuid}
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
