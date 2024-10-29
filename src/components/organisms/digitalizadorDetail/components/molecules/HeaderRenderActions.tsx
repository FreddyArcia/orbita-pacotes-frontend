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
  HeaderActionsType,
  HeaderRenderActionsProps,
  HeaderVariant,
} from "../../type";
import { ActivateAction } from "../atoms/actions/activateAction";
import { ColumnAtom } from "@/components/atoms";
import { MenuItem } from "@mui/material";
import useWindowDimensions from "@/hooks/useWindowDimensions";

const shouldRenderAction = (
  width: number,
  variant: HeaderVariant | undefined,
  action: HeaderActionsType
): "menu" | "column" | null => {
  if (variant === "mobile") {
    if (width <= 1350 && width > 1100) {
      if (
        ["duplicate", "edit", "go-to-notes", "select-state"].includes(action)
      ) {
        return null;
      }
    }
    if (width <= 1100 && width > 868) {
      if (["go-to-notes", "select-state"].includes(action)) {
        return null;
      }
    }
    return "menu";
  }

  if (width <= 868) return null;
  if (width <= 1350 && width > 1100) {
    if (["delete", "deactivate"].includes(action)) return null;
  }
  if (width <= 1100) {
    if (["delete", "deactivate", "duplicate", "edit"].includes(action))
      return null;
  }

  return "column";
};

const ColumnConstructor = ({
  children,
  variant,
  closeMenu,
  action,
}: {
  children: JSX.Element;
  variant?: HeaderVariant;
  closeMenu?: () => void;
  action: HeaderActionsType;
}) => {
  const { width } = useWindowDimensions();

  const renderLocation = shouldRenderAction(width, variant, action);

  if (renderLocation === "menu") {
    return (
      <MenuItem
        disableRipple={true}
        style={{ padding: 0, minHeight: "initial" }}
        onClick={closeMenu}
      >
        {children}
      </MenuItem>
    );
  }

  if (renderLocation === "column") {
    return (
      <ColumnAtom style={{ flex: "none", width: "auto" }}>
        {children}
      </ColumnAtom>
    );
  }

  return null; // No renderiza el elemento si retorna `null`
};

export const HeaderRenderActions = ({
  data,
  actionsList,
  variant,
  onCallBack,
  closeMenu,
}: HeaderRenderActionsProps) => {
  if (!data) {
    return;
  }
  const { collection_uuid, state } = data;
  return actionsList.map((action: HeaderActionsType, index: number) => {
    switch (action) {
      case "select-state": {
        return (
          <ColumnConstructor
            action={action}
            key={index + 1}
            variant={variant}
            closeMenu={closeMenu}
          >
            <SelectStateAction
              uuid={collection_uuid!}
              currentState={state}
              onCallBack={(value) => onCallBack(action, value)}
              color={variant === "mobile" ? "#171F23" : undefined}
            />
          </ColumnConstructor>
        );
      }
      case "go-to-notes": {
        return (
          <ColumnConstructor
            action={action}
            key={index + 1}
            variant={variant}
            closeMenu={closeMenu}
          >
            <GoToNotesAction
              key={index + 1}
              currentState={state}
              onCallBack={() => onCallBack(action)}
              color={variant === "mobile" ? "#171F23" : undefined}
            />
          </ColumnConstructor>
        );
      }
      case "edit": {
        return (
          <ColumnConstructor
            action={action}
            key={index + 1}
            variant={variant}
            closeMenu={closeMenu}
          >
            <EditAction
              key={index + 1}
              data={data}
              onCallBack={() => onCallBack(action)}
              color={variant === "mobile" ? "#171F23" : undefined}
            />
          </ColumnConstructor>
        );
      }
      case "duplicate": {
        return (
          <ColumnConstructor
            action={action}
            key={index + 1}
            variant={variant}
            closeMenu={closeMenu}
          >
            <DuplicateAction
              key={index + 1}
              data={data}
              onCallBack={() => {
                navigateTo("/estimator");
              }}
              color={variant === "mobile" ? "#171F23" : undefined}
            />
          </ColumnConstructor>
        );
      }
      case "deactivate": {
        if (state !== "inactive") {
          return (
            <ColumnConstructor
              action={action}
              key={index + 1}
              variant={variant}
              closeMenu={closeMenu}
            >
              <DeactivateAction
                key={index + 1}
                uuid={collection_uuid}
                onCallBack={() => {
                  navigateTo("/estimator");
                }}
                color={variant === "mobile" ? "#171F23" : undefined}
              />
            </ColumnConstructor>
          );
        }
        return (
          <ColumnConstructor
            action={action}
            key={index + 1}
            variant={variant}
            closeMenu={closeMenu}
          >
            <ActivateAction
              key={index + 1}
              uuid={collection_uuid}
              onCallBack={() => {
                navigateTo("/estimator");
              }}
              color={variant === "mobile" ? "#171F23" : undefined}
            />
          </ColumnConstructor>
        );
      }
      case "delete": {
        return (
          <ColumnConstructor
            action={action}
            key={index + 1}
            variant={variant}
            closeMenu={closeMenu}
          >
            <DeleteAction
              uuid={collection_uuid}
              key={index + 1}
              action="delete-collection"
              onCallBack={() => {
                navigateTo("/estimator");
              }}
              color={variant === "mobile" ? "#171F23" : undefined}
            />
          </ColumnConstructor>
        );
      }
    }
  });
};
