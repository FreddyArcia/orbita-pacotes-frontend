import { navigateTo } from "@/utils";
import {
  DeactivateAction,
  DeleteAction,
  DuplicateAction,
  EditAction,
  GoToNotesAction,
  SelectStateAction,
} from "../atoms/actions";
import { HeaderActionsType, HeaderRenderActionsProps } from "../../type";
import { ActivateAction } from "../atoms/actions/activateAction";

export const HeaderRenderActions = ({
  data,
  actionsList,
  onCallBack,
}: HeaderRenderActionsProps) => {
  if (!data) {
    return;
  }
  const { collection_uuid, state } = data;
  return actionsList.map((action: HeaderActionsType, index: number) => {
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
            currentState={state}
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
        return (
          <ActivateAction
            key={index + 1}
            uuid={collection_uuid}
            onCallBack={() => {
              navigateTo("/estimator");
            }}
          />
        );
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
