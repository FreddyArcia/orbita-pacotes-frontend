import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import { useMemo, useState } from "react";
import { BarActions, BarActionsType } from "./barActions";
import { RenderItem } from "./collectItemList";
import { useCourier } from "@/lib/CourierContext";
import { AssociateReserve } from "@/components/molecules/associateReserveCollection";
import AddIcon from "@mui/icons-material/Add";
import {
  AvaReq_Collections,
  BudgetStatus,
} from "@/api/packages/collections/type";

export type CollectionListVariant =
  | "selected-by-clients"
  | "não-selecionado"
  | "all"
  | null;

interface CollectionListProps {
  collection_uuid: string;
  data: Array<AvaReq_Collections> | [];
  featured_package: string[];
  variant: CollectionListVariant;
  state: BudgetStatus;
  onCallBack: (
    ids: Array<string>,
    action: BarActionsType,
    variant: CollectionListVariant
  ) => void;
}
export const CollectionList = ({
  collection_uuid,
  data,
  featured_package,
  variant,
  onCallBack,
  state,
}: CollectionListProps) => {
  const [selectedItems, setSelectedItems] = useState<Array<string>>([]);
  const { setCourier } = useCourier();
  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: <AssociateReserve />,
    });
  };
  const filtredData = useMemo(
    () =>
      data?.filter((item) => {
        if (variant === "selected-by-clients") {
          return item.availability_requests.selected;
        } else if (variant === "não-selecionado") {
          return !item.availability_requests.selected;
        } else {
          return true;
        }
      }),
    [featured_package, variant, data]
  );

  if (!data || !filtredData || filtredData?.length! === 0) {
    if (variant === "selected-by-clients") {
      return (
        <GridAtom style={{ width: "100%" }} gap={2}>
          <TitleAtom type="h2">
            {state === "reserved"
              ? "Pacote(s) reservado(s)"
              : "Seleção do cliente"}
          </TitleAtom>
          {state === "reserved" && (
            <ButtonAtom
              style={{}}
              onClick={handleEstimator}
              variant="outlined"
              adVariant="linkStyle"
              startIcon={<AddIcon />}
            >
              Associar da página de reservas
            </ButtonAtom>
          )}
          <TextAtom style={{ opacity: 0.7, width: "100%", maxWidth: 560 }}>
            {state === "reserved"
              ? "Não existe nenhuma reserva no DataSync associada com esta coleção. Selecione pacotes desta coleção ou associe pacotes da página de reservas."
              : "Ainda não destacou nenhum pacote como selecionado pelo cliente. Para destacar pacote, vá a “Não selecionados” e selecione os pretendidos."}
          </TextAtom>
        </GridAtom>
      );
    } else {
      return (
        <GridAtom style={{ width: "100%" }}>
          <TextAtom
            style={{ opacity: 0.7, textAlign: "center", width: "100%" }}
          >
            Ainda não adicionou pacotes a esta coleção
          </TextAtom>
        </GridAtom>
      );
    }
  }

  const handleItemSelection = (
    uuid_id: string,
    action: "add" | "remove" | "see"
  ) => {
    if (action === "see") {
      onCallBack([uuid_id], "see-package-details", null);
    }
    setSelectedItems((prev: Array<string>) => {
      if (action === "remove") {
        const newData: Array<string> = prev.filter((i) => i !== uuid_id);
        return newData;
      }
      const newData: Array<string> = [...prev, uuid_id];
      return newData;
    });
  };

  return (
    <GridAtom gap={4}>
      {variant === "selected-by-clients" && (
        <TitleAtom type="h2">
          {state === "reserved"
            ? "Pacote(s) reservado(s)"
            : "Seleção do cliente"}
        </TitleAtom>
      )}
      {variant === "não-selecionado" && (
        <TitleAtom type="h2">
          {state === "reserved"
            ? "Pacote(s) não reservado(s)"
            : "Não selecionados"}
        </TitleAtom>
      )}
      <BarActions
        collection_uuid={collection_uuid}
        selectedItems={selectedItems}
        variant={variant}
        state={state}
        data={filtredData}
        setSelectedItems={setSelectedItems}
        onCallBack={(ids, action) => onCallBack(ids, action, variant)}
      />
      {filtredData.map((itemData: AvaReq_Collections, index) => {
        return (
          <RenderItem
            key={index + 1}
            itemData={itemData.availability_requests.selected_data}
            uuid_id={itemData.package_details_uuid}
            selectedItems={selectedItems}
            onCallBack={handleItemSelection}
          />
        );
      })}
    </GridAtom>
  );
};
