import { GridAtom, TitleAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import { useMemo, useState } from "react";
import { BarActions } from "./barActions";
import { RenderItem } from "./collectItemList";
import { AvaReq_Collections } from "@/api/packages/collections/type";
import { CollectionListProps } from "../../type";

export const CollectionList = ({
  collection_uuid,
  data,
  variant,
  state,
  onCallBack,
}: CollectionListProps) => {
  const [selectedItems, setSelectedItems] = useState<Array<string>>([]);

  const filtredData = useMemo(
    () =>
      data?.filter((item) => {
        if (variant === "selected-by-clients") {
          return item.selected;
        } else if (variant === "não-selecionado") {
          return !item.selected;
        } else {
          return true;
        }
      }),
    [variant, data]
  );

  if (!filtredData || filtredData.length === 0) {
    if (variant === "selected-by-clients") {
      return (
        <GridAtom style={{ width: "100%" }} gap={2}>
          <TitleAtom type="h2">Pacote(s) seleção(s) do cliente</TitleAtom>

          <TextAtom style={{ opacity: 0.7, width: "100%", maxWidth: 560 }}>
            Ainda não destacou nenhum pacote como selecionado pelo cliente. Para
            destacar pacote, vá a “Não selecionados” e selecione os pretendidos.
          </TextAtom>
        </GridAtom>
      );
    } else {
      return (
        <GridAtom style={{ width: "100%" }} gap={2}>
          <TitleAtom type="h2">
            {state === "reserved"
              ? "Pesquisa(s) realizadas"
              : "Pacote(s) não selecionados"}
          </TitleAtom>

          <TextAtom style={{ opacity: 0.7, width: "100%", maxWidth: 560 }}>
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
        <TitleAtom type="h2">Pacote(s) seleção(s) do cliente</TitleAtom>
      )}
      {variant === "não-selecionado" && (
        <TitleAtom type="h2">
          {state === "reserved"
            ? "Pesquisa(s) realizadas"
            : "Pacote(s) não selecionados"}
        </TitleAtom>
      )}
      <BarActions
        data={{
          collection_uuid,
          selectedItems,
          variant,
          state,
          collectionsData: filtredData,
        }}
        setSelectedItems={setSelectedItems}
        onCallBack={(ids, action) => onCallBack(ids, action, variant)}
      />
      {filtredData.map((itemData: AvaReq_Collections, index) => {
        return (
          <RenderItem
            key={index + 1}
            provider={itemData.provider}
            itemData={itemData.selected_data}
            uuid_id={itemData.availability_request_uuid}
            collection_uuid={collection_uuid}
            selectedItems={selectedItems}
            onCallBack={handleItemSelection}
          />
        );
      })}
    </GridAtom>
  );
};
