import { useEffect, useState } from "react";
import { DistributionFieldProps } from "../packagesInfo/fields/distribution/type";
import { DistributionsToSeach } from "@/api/packages/filterAndSearch/type";
import { distributionsText } from "@/api/utils";
import { useCourier } from "@/lib/CourierContext";

export const useDistFieldMolecule = ({
  formData,
  onCallBack,
  setUpdatingData,
  anchorEl,
  setAnchorEl,
}: DistributionFieldProps & {
  anchorEl: HTMLElement | null;
  setAnchorEl: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
}) => {
  const { setCourier } = useCourier();
  const [nRoom, setNRoom] = useState(1);
  const [adults, setAdults] = useState<Array<number> | null>(null);
  const [children, setChildren] = useState<Array<number> | null>(null);
  const [prevDistrib, setPrevDistrib] = useState<DistributionsToSeach[] | null>(
    null
  );

  const [childSelector, setChildSelector] = useState<Array<{
    id: number;
    data: Array<DistributionsToSeach>;
  }> | null>(null);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const saveData = () => {
    if (prevDistrib![0].adults! > 0) {
      onCallBack(prevDistrib, nRoom);
      setAnchorEl(null);
      setCourier({
        isOpen: false,
        type: "snackbar",
      });
    } else {
      setCourier({
        isOpen: false,
        type: "snackbar",
      });
      setTimeout(
        () =>
          setCourier({
            isOpen: true,
            type: "snackbar",
            title: "Aviso",
            severity: "warning",
            message: "Pelo monos um adulto deve participar",
          }),
        100
      );
    }
  };

  const updateRoom = (selectData: DistributionsToSeach, id: number) => {
    const newData = {
      ...selectData,
      id: id,
      children_ages: selectData.children_ages ?? [],
    };
    setPrevDistrib((prev) => {
      if (!prev) return [newData];

      const prevIndex = prev.findIndex((d) => d.id === id);
      if (prevIndex === -1) {
        return [...prev, newData];
      }

      const updateDistrib = [
        ...prev.slice(0, prevIndex),
        newData,
        ...prev.slice(prevIndex + 1),
      ];

      return updateDistrib;
    });
  };

  const removeRoom = (id: number) => {
    setPrevDistrib((prev) => {
      if (!prev) return prev;
      const updateDistrib = prev.filter((d) => d.id === id - 1);
      return [...updateDistrib];
    });
  };

  useEffect(() => {
    setUpdatingData(!!anchorEl);
  }, [anchorEl]);

  useEffect(() => {
    if (!formData?.distributions) {
      setChildSelector(null);
      setNRoom(1);
      setAnchorEl(null);
      setAdults(null);
      setChildren(null);
    }
  }, [formData?.distributions]);

  const valueToPrint = formData?.distributions
    ? distributionsText(formData?.distributions.length, adults, children).text
    : "Selecionar";

  return {
    stateData: { nRoom, adults, children, childSelector, valueToPrint },
    setStates: { setNRoom, setAdults, setChildren, setChildSelector },
    useHandles: { updateRoom, removeRoom, saveData, handleOpen },
  };
};
