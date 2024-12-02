import {
  DistributionsToSeach,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { useEffect, useState } from "react";

export const useChildAges = ({
  formData,
  nRoom,
  nChildren,
  onCallBack,
}: {
  formData: FormDataToSeach | null; // Usa los tipos correctos
  nRoom: number;
  nChildren: number;
  onCallBack: (data: DistributionsToSeach) => void; // Usa los tipos correctos
}) => {
  const [childAges, setChildAges] = useState<Array<number>>([]);

  useEffect(() => {
    if (formData?.distributions) {
      const defaultDistribution = formData.distributions.find(
        (dist) => dist.id === nRoom
      );
      if (defaultDistribution?.children_ages) {
        setChildAges(defaultDistribution.children_ages);
      }
    }
  }, [formData, nRoom]);

  useEffect(() => {
    setChildAges((prev) => {
      const newAges = Array(nChildren).fill(0);
      for (let i = 0; i < prev.length && i < nChildren; i++) {
        newAges[i] = prev[i]; // Copiar los valores existentes
      }
      return newAges;
    });
  }, [nChildren]);

  const handleAgeChange = (index: number, value: number) => {
    setChildAges((prev) => {
      const updatedAges = [...prev];
      updatedAges[index] = Number(value);

      onCallBack({
        children_ages: updatedAges,
      });
      return updatedAges;
    });
  };

  return { childAges, handleAgeChange };
};
