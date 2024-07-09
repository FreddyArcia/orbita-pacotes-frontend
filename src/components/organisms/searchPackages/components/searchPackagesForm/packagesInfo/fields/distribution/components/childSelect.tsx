import {
  DistributionsToSeach,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { GridAtom, LabelAtom, SelectAtom } from "@/components/atoms";
import InputText from "@/components/atoms/inputText";
import { useEffect, useMemo, useState } from "react";

export const ChildSelect = ({
  formData,
  nRoom,
  apiData,
  children,
  adults,
  onCallBack,
  setChildren,
}: {
  formData: FormDataToSeach | null;
  nRoom: number;
  apiData: Array<DistributionsToSeach>;
  children: number[] | null;
  adults: number[];
  onCallBack: (
    data: DistributionsToSeach & { children_ages?: Array<number> }
  ) => void;
  setChildren: React.Dispatch<React.SetStateAction<Array<number> | null>>;
}) => {
  const nChildren = useMemo(() => {
    return children ? children![nRoom - 1] : 0;
  }, [children]);
  const [childAges, setChildAges] = useState<Array<number>>([]);

  const childList = useMemo(() => {
    console.log("[handleAdultSelected setChildren]", apiData);
    const formatOption = (n: number) => `${n} criança${n !== 1 ? "s" : ""}`;

    const maxFromData = apiData?.reduce((max, item) => {
      if (item && (item.children as number) > max) {
        return item.children as number;
      }
      return max + 1;
    }, 0);

    const maxChild = maxFromData ?? 4;
    return Array.from({ length: maxChild }, (_, i) => ({
      value: i,
      option: formatOption(i),
    }));
  }, [apiData]);

  const pushData = (nSelected: number, arrayChildAges: Array<number>) => {
    const filteredData = apiData?.find(
      (distribution) => distribution.children === nSelected
    );
    // console.log(filteredData, apiData)
    onCallBack({
      adults: !adults ? 0 : adults[nRoom - 1],
      children: nSelected,
      children_ages: arrayChildAges,
      uuid_id: filteredData?.uuid_id ?? "",
    });
  };

  const handleSelected = (nSelected: number | string) => {
    const value: number =
      nSelected === "" ? 0 : nSelected === "NA" ? 0 : (nSelected as number);
    setChildAges(new Array(value).fill(0));

    const arrayChildAges = new Array(value).fill(0);
    pushData(value, arrayChildAges);

    setChildren((prev) => {
      if (!prev) {
        let newArr = new Array(nRoom).fill(0);
        newArr[nRoom - 1] = value;
        return newArr;
      }

      const updatedChildren = prev.slice(0, nRoom - 1);
      updatedChildren.push(value);

      if (updatedChildren.length === 1 && updatedChildren[0] === 0) {
        return [];
      }

      return updatedChildren;
    });
  };

  const handleAgeChange = (index: number, value: number) => {
    const newAges = [...childAges];
    newAges[index] = Number(value);
    setChildAges(newAges);
    pushData(nChildren, newAges);
  };

  const handleSetDefaultValue = (nField?: number) => {
    if (!nField) return "NA";
    if (formData?.distributions) {
      const distData = formData?.distributions;
      if (distData.length > 0) {
        const findValue = distData.find((dist) => {
          if (dist.id === nRoom) return dist;
        });
        if (!findValue?.children_ages) return "NA";
        return findValue?.children_ages![nField - 1] ?? "NA";
      }
    }
  };
  useEffect(() => {
    if (!adults || !adults[nRoom - 1]) {
      handleSelected(0);
    }
  }, [nChildren, adults]);

  if (!childList || !adults || !adults[nRoom - 1]) {
    return; // <SelectAtom
    //   disabled={true}
    //   options={[{ option: "NA", value: "NA" }]}
    //   placeholder="Selecionar"
    // />
  }

  return (
    <>
      <SelectAtom
        variant="listStyle"
        name="children"
        placeholder="Selecionar"
        defaultValue={
          !!children
            ? !nChildren
              ? "NA"
              : nChildren === 0
              ? "NA"
              : nChildren?.toString()
            : childList[0].value === 0
            ? "NA"
            : childList[0].value?.toString()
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
          {Array.from({ length: nChildren }, (_, index: number) => (
            <InputText
              defaultValue={handleSetDefaultValue(index + 1)}
              key={index + 1}
              style={{ flex: 1 }}
              maxlength={11}
              onChangeCallback={(value) =>
                handleAgeChange(index, value as number)
              }
              type="number"
              placeholder="00"
            />
          ))}
        </GridAtom>
      </GridAtom>
    </>
  );
};
