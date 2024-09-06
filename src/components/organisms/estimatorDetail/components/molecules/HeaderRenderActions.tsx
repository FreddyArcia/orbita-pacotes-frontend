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
  data: Partial<GetCollectionsData>;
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
            uuid={data.collection_uuid!}
            currentState={data.state!}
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
        if (data.state !== "inactive") {
          return (
            <DeactivateAction
              key={index + 1}
              uuid={data.collection_uuid}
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
            uuid={data.collection_uuid}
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
