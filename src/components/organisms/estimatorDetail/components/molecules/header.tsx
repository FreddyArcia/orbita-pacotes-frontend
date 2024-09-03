import { CardAtom, IconGoBack, TitleAtom } from "@/components/atoms";
import ColumnAtom from "@/components/atoms/column";
import RowAtom from "@/components/atoms/row";
import { useEffect, useState } from "react";
import { HeaderRenderActions } from "./HeaderRenderActions";
import { collectionActions, notesActions } from "../../lib";
// import FileUploader from "./testInputFile";

export type BudgetStatus = "in-progress" | "sent" | "pending" | "reserved";
export type HeaderVariant = "collection" | "notes" | "package-details";
export type ActionsType =
  | "select-state"
  | "go-to-notes"
  | "edit"
  | "duplicate"
  | "deactivate"
  | "delete";
export type ActionsListType = Array<ActionsType>;

export const Header = ({
  state,
  onCallBack,
  variant,
  setVariant,
}: {
  onCallBack: (newState: BudgetStatus) => void;
  state: BudgetStatus;
  variant: HeaderVariant;
  setVariant: React.Dispatch<React.SetStateAction<HeaderVariant>>;
}) => {
  const [currentState, setCurrentState] = useState<BudgetStatus>(state);

  const handleStateSelect = (value: BudgetStatus) => {
    onCallBack(value);
    setCurrentState(value);
  };

  const [actionsList, setActionsList] =
    useState<ActionsListType>(collectionActions);

  useEffect(() => {
    if (variant === "notes") {
      setActionsList(notesActions);
    } else {
      setActionsList(collectionActions);
    }
  }, [variant]);

  return (
    <CardAtom>
      <RowAtom gap={4} p={2} pr={3} pl={3} style={{ minHeight: 72 }} alignItems="center">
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
              currentState={currentState}
              actionsList={actionsList}
              variant={variant}
              onCallBack={(actionName, value) => {
                actionName === "go-to-notes" && setVariant("notes");
                actionName === "select-state" && handleStateSelect(value!);
              }}
            />
          </RowAtom>
        </ColumnAtom>
        {/* <FileUploader /> */}
      </RowAtom>
    </CardAtom>
  );
};
