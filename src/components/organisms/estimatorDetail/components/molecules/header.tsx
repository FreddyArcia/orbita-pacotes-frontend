import { CardAtom, IconGoBack, TitleAtom } from "@/components/atoms";
import ColumnAtom from "@/components/atoms/column";
import RowAtom from "@/components/atoms/row";
import { useEffect, useState } from "react";
import { HeaderRenderActions } from "./HeaderRenderActions";
import { collectionActions, notesActions } from "../../lib";
import { BudgetStatus } from "@/api/packages/collections/type";
import { HeaderActionsType, HeaderProps } from "../../type";

export const Header = ({
  data,
  onCallBack,
  variant,
  setVariant,
}: HeaderProps) => {
  const [_currentState, setCurrentState] = useState<BudgetStatus>(
    data?.state as BudgetStatus
  );

  const handleStateSelect = (
    value: BudgetStatus,
    action: HeaderActionsType
  ) => {
    onCallBack(value, action);
    setCurrentState(value);
  };

  const [actionsList, setActionsList] =
    useState<Array<HeaderActionsType>>(collectionActions);

  useEffect(() => {
    if (variant === "notes") {
      setActionsList(notesActions);
    } else {
      setActionsList(collectionActions);
    }
  }, [variant]);

  if (!data) {
    return;
  }

  return (
    <CardAtom>
      <RowAtom
        gap={4}
        style={{ minHeight: 72, padding: "16px 24px" }}
        alignItems="center"
      >
        {variant === "collection" && (
          <ColumnAtom style={{ flex: "none", width: "auto" }}>
            <TitleAtom startIcon={<IconGoBack url="/estimator" />} type="h1">
              Detalhes de coleção
            </TitleAtom>
          </ColumnAtom>
        )}
        {(variant === "notes" || variant === "package-details") && (
          <ColumnAtom style={{ flex: "none", width: "auto" }}>
            <TitleAtom
              startIcon={
                <IconGoBack onCallBack={() => setVariant("collection")} />
              }
              type="h1"
            >
              {variant === "notes" ? "Notas e Ficheiros" : "Detalhes de pacote"}
            </TitleAtom>
          </ColumnAtom>
        )}
        <ColumnAtom flex={1}>
          <RowAtom gap={6} justifyContent="flex-end">
            <HeaderRenderActions
              data={data}
              actionsList={actionsList}
              variant={variant}
              onCallBack={(actionName, value) => {
                actionName === "edit" && onCallBack(data.state!, actionName);
                actionName === "go-to-notes" && setVariant("notes");
                actionName === "select-state" &&
                  handleStateSelect(value!, actionName);
              }}
            />
          </RowAtom>
        </ColumnAtom>
      </RowAtom>
    </CardAtom>
  );
};
