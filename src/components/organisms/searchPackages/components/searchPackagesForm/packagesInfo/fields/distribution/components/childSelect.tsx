import { GridAtom, LabelAtom, SelectAtom } from "@/components/atoms";
import InputText from "@/components/atoms/inputText";
import { useChildrenSelection } from "../../../../hooks/useChildrenSelection";
import { ChildSelectProps } from "../type";

export const ChildSelect = (props: ChildSelectProps) => {
  const {
    childList,
    childAges,
    nChildren,
    setChildAges,
    pushData,
    handleSelected,
  } = useChildrenSelection(props);
  const { formData, roomId, adults } = props;

  const handleAgeChange = (index: number, value: number) => {
    const newAges = [...childAges];
    newAges[index] = Number(value < 12 ? value : 11);
    // console.log({index, value, newAges});
    setChildAges(newAges);
    pushData(nChildren, newAges ?? []);
  };

  const handleSetDefaultValue = (nField?: number) => {
    if (!nField) return "";
    if (formData?.distributions) {
      const distData = formData?.distributions;
      if (distData.length > 0) {
        const findValue = distData.find((dist) => {
          if (dist.id === roomId) return dist;
        });
        if (!findValue?.children_ages) return "";
        return findValue?.children_ages![nField - 1] ?? "";
      }
    }
  };

  if (!childList || !adults || !adults[roomId - 1]) {
    return;
  }

  return (
    <>
      <SelectAtom
        variant="listStyle"
        name="children"
        placeholder={!nChildren ? "0 crianças" : undefined}
        defaultValue={
          nChildren ? (nChildren !== 0 ? `${nChildren}_value` : "") : ""
        }
        options={childList}
        onChangeCallback={handleSelected}
      />
      <GridAtom direction="row" gap={0} style={{ flexFlow: "wrap" }}>
        {!!nChildren && nChildren !== 0 && (
          <LabelAtom style={{ flex: 1, minWidth: "100%" }}>
            Idades das Crianças (0 - 11)
          </LabelAtom>
        )}
        <GridAtom direction="row" gap={1} style={{ flexFlow: "wrap" }}>
          {Array.from({ length: nChildren }, (_, index) => (
            <InputText
              field={{ maxlength: 11, placeholder: "00" }}
              defaultValue={handleSetDefaultValue(index + 1)}
              key={index + 1}
              style={{ flex: 1 }}
              onChangeCallback={(value) =>
                handleAgeChange(index, value as number)
              }
              type="number"
            />
          ))}
        </GridAtom>
      </GridAtom>
    </>
  );
};
